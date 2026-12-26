import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/refund-policy")({
  head: () => ({ meta: [{ title: "Refund Policy — TechBridge Skills Hub" }] }),
  component: RefundPolicyPage,
});

function RefundPolicyPage() {
  return (
    <PolicyPage title="Refund Policy">
      Refund eligibility and timelines are determined by the applicable course purchase terms. Please contact TechBridge support with your registration details for assistance.
    </PolicyPage>
  );
}

function PolicyPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <SiteLayout>
      <main className="min-h-[70svh] bg-[#F8FAFC] px-5 pb-20 pt-32">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-sm md:p-12">
          <h1 className="text-4xl font-bold text-[#1E293B]">{title}</h1>
          <p className="mt-6 leading-8 text-[#64748B]">{children}</p>
        </div>
      </main>
    </SiteLayout>
  );
}
