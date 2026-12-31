import { createFileRoute } from "@tanstack/react-router";
import { EntreApp } from "@/components/entre/entre-app";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <EntreApp />;
}
