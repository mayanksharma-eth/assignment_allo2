import type { Metadata } from "next";

import { SiteShell } from "@/components/layout/site-shell";
import { getShareholderDataset } from "@/lib/data-source";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in placeholder page for BNC Analytics.",
};

export default async function SignInPage() {
  const dataset = await getShareholderDataset();

  return (
    <SiteShell subtitle="Sign In" dataset={dataset}>
      <section className="rounded-xl border border-gray-200 bg-white p-6 text-gray-700 sm:p-8">
        <h2 className="text-2xl font-semibold text-gray-900">Sign In</h2>
        <p className="mt-2 text-base">
          Sign in flow is not enabled in this public read-only clone.
        </p>
      </section>
    </SiteShell>
  );
}
