import { createFileRoute } from "@tanstack/react-router";
import { AppShell, RequireProfile } from "@/components/shell";
import { ModeloView } from "@/components/modelo-view";

export const Route = createFileRoute("/modelo")({
  component: Page,
});

function Page() {
  return (
    <RequireProfile>
      <AppShell>
        <ModeloView />
      </AppShell>
    </RequireProfile>
  );
}
