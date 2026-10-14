import { createFileRoute } from "@tanstack/react-router";
import { AppShell, RequireProfile } from "@/components/shell";
import { UsersView } from "@/components/users-view";

export const Route = createFileRoute("/usuarios")({
  component: Page,
});

function Page() {
  return (
    <RequireProfile admin>
      <AppShell>
        <UsersView />
      </AppShell>
    </RequireProfile>
  );
}
