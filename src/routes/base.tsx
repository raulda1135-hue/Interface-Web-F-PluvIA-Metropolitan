import { createFileRoute } from "@tanstack/react-router";
import { AppShell, RequireProfile } from "@/components/shell";
import { DatabaseView } from "@/components/modules";

export const Route = createFileRoute("/base")({
  component: Page,
});

function Page() {
  return (
    <RequireProfile>
      <AppShell>
        <DatabaseView />
      </AppShell>
    </RequireProfile>
  );
}
