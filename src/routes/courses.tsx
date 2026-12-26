// src/routes/courses.tsx
import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal } from "@/components/site/Reveal";
import { ContactCTA } from "@/components/site/sections";
import { Search, Loader2, BookOpen, AlertCircle } from "lucide-react";
import hero1 from "@/assets/optimized/hero-1.webp";
import hero2 from "@/assets/optimized/hero-2.webp";
import hero3 from "@/assets/optimized/hero-3.webp";
import hero4 from "@/assets/optimized/hero-4.webp";
import { fetchCourseCategories, fetchCourses } from "@/lib/api/queries";

const STUDENT_PORTAL = "https://student.techbridge.namielusgroup.com";
const fallbackImages = [hero1, hero2, hero3, hero4];

// Route definition
export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses — TechBridge Skills Hub" },
      {
        name: "description",
        content:
          "Explore programs in software engineering, data science, AI, design, cloud and cybersecurity.",
      },
    ],
  }),
  component: CoursesPage,
});

function CoursesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ["landing-courses"],
    queryFn: async ({ signal }) => {
      const [courseResponse, categoryResponse] = await Promise.all([
        fetchCourses(signal),
        fetchCourseCategories(signal),
      ]);
      return {
        courses: courseResponse.results ?? [],
        categories: categoryResponse.results ?? [],
      };
    },
  });
  const categories = useMemo(() => data?.categories ?? [], [data?.categories]);
  const categoriesById = useMemo(
    () => new Map(categories.map((item) => [item.id, item])),
    [categories],
  );
  const mainCategories = useMemo(
    () => categories.filter((item) => !item.parent_id).sort((a, b) => a.name.localeCompare(b.name)),
    [categories],
  );
  const subcategories = useMemo(
    () =>
      categories
        .filter((item) => item.parent_id === category)
        .sort((a, b) => a.name.localeCompare(b.name)),
    [categories, category],
  );
  const courses = useMemo(() => data?.courses ?? [], [data?.courses]);

  const filtered = useMemo(() => {
    return courses.filter((course) => {
      const courseCategory = categoriesById.get(course.category_id ?? "");
      const mainCategoryId = courseCategory?.parent_id ?? courseCategory?.id;
      const catMatch = !category || mainCategoryId === category;
      const subcategoryMatch = !subcategory || course.category_id === subcategory;
      const searchLower = search.trim().toLowerCase();
      const mainCategory = categoriesById.get(mainCategoryId ?? "");
      const text =
        `${course.title} ${course.summary} ${course.description} ${course.level} ${mainCategory?.name ?? ""} ${courseCategory?.name ?? "Other"}`.toLowerCase();
      return catMatch && subcategoryMatch && text.includes(searchLower);
    });
  }, [courses, categoriesById, search, category, subcategory]);

  return (
    <SiteLayout solidNav>
      <section className="bg-[#F8FAFC] pb-20 pt-28 md:pb-24 md:pt-36">
        <div className="container-x">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6B3F]">
              TechBridge Courses
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] text-[#1E293B] md:text-5xl">
              Find a program for your next step.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#64748B] md:text-lg">
              Browse practical courses taught by instructors with industry experience.
            </p>
          </div>

          <div className="rounded-[24px] border border-gray-100 bg-white p-4 shadow-[0_10px_30px_rgba(0,0,0,0.05)] md:p-6">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses..."
                className="h-12 w-full rounded-xl border border-gray-200 bg-[#F8FAFC] pl-11 pr-4 text-[#1E293B] placeholder:text-[#64748B] transition-colors focus:border-[#2F7F43] focus:outline-none focus:ring-4 focus:ring-green-700/10"
              />
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2" aria-label="Filter by category">
              <label className="text-xs font-semibold text-[#64748B]">
                Main category
                <select
                  value={category}
                  onChange={(event) => {
                    setCategory(event.target.value);
                    setSubcategory("");
                  }}
                  className="mt-1.5 h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm text-[#1E293B] focus:border-green-600 focus:outline-none focus:ring-4 focus:ring-green-700/10"
                >
                  <option value="">All categories</option>
                  {mainCategories.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-semibold text-[#64748B]">
                Subcategory
                <select
                  value={subcategory}
                  onChange={(event) => setSubcategory(event.target.value)}
                  disabled={!category}
                  className="mt-1.5 h-11 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm text-[#1E293B] disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400 focus:border-green-600 focus:outline-none focus:ring-4 focus:ring-green-700/10"
                >
                  <option value="">All subcategories</option>
                  {subcategories.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {isPending && (
              <div className="col-span-full flex items-center justify-center gap-3 py-16 text-[#64748B]">
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                Loading published courses…
              </div>
            )}

            {error && (
              <div className="col-span-full rounded-[24px] border border-red-100 bg-white py-12 text-center">
                <AlertCircle className="mx-auto mb-4 h-10 w-10 text-red-500" aria-hidden="true" />
                <h2 className="mb-2 text-xl font-semibold text-[#1E293B]">
                  Courses couldn’t be loaded
                </h2>
                <p className="text-[#64748B]">
                  {error instanceof Error ? error.message : "The course service is unavailable."}
                </p>
                <button
                  type="button"
                  onClick={() => void refetch()}
                  className="mt-4 text-sm font-semibold text-[#2F7F43] hover:underline"
                >
                  Try again
                </button>
              </div>
            )}

            {filtered.map((course, i) => {
              const isFree = course.price === 0;
              const courseCategory = categoriesById.get(course.category_id ?? "");
              const mainCategory = courseCategory?.parent_id
                ? categoriesById.get(courseCategory.parent_id)
                : courseCategory;
              const courseImage = course.thumbnail_url || fallbackImages[i % fallbackImages.length];
              const courseDescription = course.summary || course.description;
              const duration = course.timeframe_days
                ? `${course.timeframe_days} days`
                : course.level;

              return (
                <Reveal key={course.id} delay={i * 0.05}>
                  <a
                    href={`${STUDENT_PORTAL}/student/course/${encodeURIComponent(course.slug)}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 hover:border-green-500/30 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-700/20"
                    aria-label={`View ${course.title} in the Student portal`}
                  >
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={courseImage}
                        alt={course.title}
                        width={800}
                        height={500}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-1.5 text-xs font-semibold text-[#1E293B] shadow-sm backdrop-blur-sm">
                        {courseCategory?.name ?? "Other"}
                      </span>
                      {mainCategory && mainCategory.id !== courseCategory?.id && (
                        <span className="absolute left-4 top-12 rounded-full bg-white/90 px-3 py-1 text-[10px] font-medium text-[#64748B] shadow-sm backdrop-blur-sm">
                          {mainCategory.name}
                        </span>
                      )}
                      <span
                        className={`absolute bottom-4 right-4 rounded-xl px-4 py-2 text-sm font-bold text-white shadow-lg ${
                          isFree
                            ? "bg-[#3B82F6] shadow-blue-500/40"
                            : "bg-[#4CAF50] shadow-green-500/40"
                        }`}
                      >
                        {isFree
                          ? "Free"
                          : `${course.currency || "UGX"} ${course.price.toLocaleString()}`}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="mb-3 line-clamp-2 text-xl font-semibold leading-snug text-[#1E293B]">
                        {course.title}
                      </h2>
                      <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-[#64748B]">
                        {courseDescription}
                      </p>
                      <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-5 text-sm font-medium text-[#64748B]">
                        <span className="flex items-center gap-2">
                          <BookOpen size={18} className="text-[#4CAF50]" />
                          {duration}
                        </span>
                        <span className="font-semibold text-[#2F7F43]">View course →</span>
                      </div>
                    </div>
                  </a>
                </Reveal>
              );
            })}

            {!isPending && !error && filtered.length === 0 && (
              <div className="col-span-full rounded-[24px] bg-white py-16 text-center">
                <Search className="mx-auto mb-4 h-12 w-12 text-[#64748B] opacity-50" />
                <h2 className="mb-2 text-xl font-semibold text-[#1E293B]">
                  {courses.length === 0 ? "No published courses yet" : "No courses found"}
                </h2>
                <p className="text-[#64748B]">
                  {courses.length === 0
                    ? "New courses will appear here when they are published."
                    : search
                      ? `No courses match "${search}".`
                      : "No courses available in this category."}
                </p>
                {courses.length > 0 && (search || category || subcategory) && (
                  <button
                    onClick={() => {
                      setSearch("");
                      setCategory("");
                      setSubcategory("");
                    }}
                    className="mt-4 text-sm font-semibold text-[#2F7F43] hover:underline"
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      <ContactCTA />
    </SiteLayout>
  );
}
