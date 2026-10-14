import { createFileRoute } from "@tanstack/react-router";
import { EntryScreen } from "@/components/entry-screen";

export const Route = createFileRoute("/login")({
  component: EntryScreen,
});
