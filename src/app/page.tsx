import { RegistryView } from "@/components/registry/registry-view";
import { SiteShell } from "@/components/layout/site-shell";
import { FEATURES } from "@/config/features";
import { getShareholderDataset } from "@/lib/data-source";

export default async function HomePage() {
  const dataset = await getShareholderDataset();

  return (
    <SiteShell subtitle="Shareholder Registry" dataset={dataset}>
      <RegistryView
        items={dataset.items}
        enableSearch={FEATURES.enableShareholderSearch}
      />
    </SiteShell>
  );
}
