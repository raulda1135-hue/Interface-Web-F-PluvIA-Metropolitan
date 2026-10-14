import { createFileRoute } from "@tanstack/react-router";
import { AppShell, RequireProfile } from "@/components/shell";
import { ManagedProfile } from "@/components/managed-profile";

export const Route = createFileRoute("/perfil-usuario/$userId")({
  component: Page,
});

function Page() {
  const { userId } = Route.useParams();
  return (
    <RequireProfile admin>
      <AppShell>
        <ManagedProfile userId={userId} />
      </AppShell>
    </RequireProfile>
  );
}
