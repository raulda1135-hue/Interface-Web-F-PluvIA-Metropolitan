import { createFileRoute } from "@tanstack/react-router";
import { AppShell, RequireProfile } from "@/components/shell";
import { DataView } from "@/components/modules";

export const Route = createFileRoute("/dados")({
  component: Page,
});

function Page() {
  return (
    <RequireProfile>
      <AppShell>
        <DataView />
      </AppShell>
    </RequireProfile>
  );
}
