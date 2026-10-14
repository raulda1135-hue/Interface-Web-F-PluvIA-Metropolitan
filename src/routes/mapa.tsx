import { createFileRoute } from "@tanstack/react-router";
import { RequireProfile } from "@/components/shell";
import { MapDashboard } from "@/components/map-dashboard";

export const Route = createFileRoute("/mapa")({
  component: Page,
});

function Page() {
  return (
    <RequireProfile>
      <MapDashboard />
    </RequireProfile>
  );
}
