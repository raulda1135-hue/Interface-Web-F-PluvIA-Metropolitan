import { createFileRoute } from "@tanstack/react-router";
import { AppShell, RequireProfile } from "@/components/shell";
import { DbView } from "@/components/db-view";

export const Route = createFileRoute("/admin/db")({
  component: Page,
});

function Page() {
  return (
    <RequireProfile admin>
      <AppShell>
        <DbView />
      </AppShell>
    </RequireProfile>
  );
}
