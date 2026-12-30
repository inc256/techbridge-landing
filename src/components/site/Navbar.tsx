import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo-white.png";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/become-tutor", label: "Teach with us" },
] as const;

export function Navbar({ forceSolid = false }: { forceSolid?: boolean }) {
  const [open, setOpen] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const { user, setRole, logout } = useAuth();
  const location = useLocation();
  const solidNavbar = forceSolid || location.pathname !== "/" || !overHero;

  useEffect(() => {
    const updateNavbar = () => {
      if (forceSolid || location.pathname !== "/") {
        setOverHero(false);
        return;
      }

      const hero = document.querySelector('[aria-labelledby="home-hero-title"]');
      if (!hero) {
        setOverHero(false);
        return;
      }

      setOverHero(hero.getBoundingClientRect().bottom > 70);
    };

    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });
    window.addEventListener("resize", updateNavbar);
    return () => {
      window.removeEventListener("scroll", updateNavbar);
      window.removeEventListener("resize", updateNavbar);
    };
  }, [forceSolid, location.pathname]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.innerWidth >= 820) setOpen(false);
    };
    window.addEventListener("resize", closeOnDesktop);
    return () => window.removeEventListener("resize", closeOnDesktop);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[900] border-b transition-colors duration-300 ${
          solidNavbar
            ? "border-[#016B02] shadow-[0_8px_32px_rgba(0,0,0,0.28)]"
            : "border-transparent shadow-none backdrop-blur-none"
        }`}
        style={{ backgroundColor: solidNavbar ? "#004A01" : "transparent" }}
      >
        <div className="mx-auto flex h-[70px] w-full max-w-[1280px] items-center justify-between px-5 md:px-8">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2 text-white transition-opacity hover:opacity-90"
            aria-label="TechBridge Skills Hub home"
            onClick={() => setOpen(false)}
          >
            <img className="h-10 w-10 object-contain" src={logo} alt="" />
          </Link>

          <div className="navbar-desktop hidden items-center gap-8">
            <nav className="flex items-center gap-8" aria-label="Primary navigation">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  activeOptions={{ exact: link.to === "/" }}
                  activeProps={{ className: "!text-white after:!w-full" }}
                  className="relative py-2 text-[0.95rem] font-medium text-white/75 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[#018303] after:transition-[width] after:duration-300 hover:text-white hover:after:w-full"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              {user ? (
                <>
                  <Button variant="ghost" size="sm" className="text-white" onClick={() => setRole(user.role === "student" ? "tutor" : "student")}>
                    Switch role
                  </Button>
                  <Button variant="outline" size="sm" className="border-white/20 text-white" onClick={logout}>
                    Log out
                  </Button>
                </>
              ) : (
                <>
                  <Link
                    to="/tutor-signup"
                    className="inline-flex h-10 items-center justify-center rounded-full border border-[rgba(1,131,3,0.55)] px-5 text-sm font-medium text-white/90 transition-all hover:border-[#018303] hover:bg-[rgba(1,131,3,0.12)]"
                  >
                    For Tutor
                  </Link>
                  <Link
                    to="/student-signup"
                    className="inline-flex h-10 items-center justify-center rounded-full bg-[#018303] px-5 text-sm font-medium text-white shadow-[0_4px_14px_rgba(1,131,3,0.35)] transition-all hover:-translate-y-px hover:bg-[#029a04]"
                  >
                    For Student
                  </Link>
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            className="navbar-mobile-toggle grid h-11 w-11 place-items-center rounded-lg border border-[rgba(1,131,3,0.45)] text-white"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <div
        className={`navbar-mobile-layer fixed inset-0 z-[980] bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <aside
        id="mobile-navigation"
        aria-hidden={!open}
        className={`navbar-mobile-layer fixed right-0 top-0 z-[990] h-dvh w-[min(320px,85vw)] flex-col gap-8 border-l border-[rgba(1,131,3,0.35)] bg-[rgba(16,18,16,0.98)] p-6 backdrop-blur-xl transition-transform duration-400 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Link to="/" onClick={() => setOpen(false)} aria-label="TechBridge Skills Hub home">
            <img className="h-8 w-auto object-contain" src={logo} alt="TechBridge" />
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg border border-[rgba(1,131,3,0.45)] text-white"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-col" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              activeOptions={{ exact: link.to === "/" }}
              activeProps={{ className: "!bg-[rgba(1,131,3,0.08)] !text-[#d4f5d4] before:!opacity-80" }}
              className="relative rounded-md px-4 py-3 text-base text-white/70 transition-colors before:absolute before:left-0 before:top-[22%] before:h-[56%] before:w-[2px] before:rounded-full before:bg-[#018303] before:opacity-0 hover:bg-white/[0.04] hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto grid gap-3 border-t border-[rgba(1,131,3,0.2)] pt-6">
          {user ? (
            <>
              <Button variant="outline" className="border-white/20 text-white" onClick={() => setRole(user.role === "student" ? "tutor" : "student")}>Switch role</Button>
              <Button variant="ghost" className="text-white" onClick={logout}>Log out</Button>
            </>
          ) : (
            <>
              <Link to="/tutor-signup" onClick={() => setOpen(false)} className="flex h-11 items-center justify-center rounded-full border border-[rgba(1,131,3,0.55)] text-sm font-medium text-white">
                For Tutor
              </Link>
              <Link to="/student-signup" onClick={() => setOpen(false)} className="flex h-11 items-center justify-center rounded-full bg-[#018303] text-sm font-medium text-white">
                For Student
              </Link>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
