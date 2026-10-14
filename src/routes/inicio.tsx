import { createFileRoute } from "@tanstack/react-router";
import { AppShell, RequireProfile } from "@/components/shell";
import { HomeView } from "@/components/modules";

export const Route = createFileRoute("/inicio")({
  component: Page,
});

function Page() {
  return (
    <RequireProfile>
      <AppShell>
        <HomeView />
      </AppShell>
    </RequireProfile>
  );
}
