import { createFileRoute } from "@tanstack/react-router";
import { AppShell, RequireProfile } from "@/components/shell";
import { ForecastView } from "@/components/modules";

export const Route = createFileRoute("/previsoes")({
  component: Page,
});

function Page() {
  return (
    <RequireProfile>
      <AppShell>
        <ForecastView />
      </AppShell>
    </RequireProfile>
  );
}
