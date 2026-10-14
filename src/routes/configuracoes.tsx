import { createFileRoute } from "@tanstack/react-router";
import { AppShell, RequireProfile } from "@/components/shell";
import { SettingsView } from "@/components/modules";

export const Route = createFileRoute("/configuracoes")({
  component: Page,
});

function Page() {
  return (
    <RequireProfile>
      <AppShell>
        <SettingsView />
      </AppShell>
    </RequireProfile>
  );
}
