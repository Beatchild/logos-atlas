import { redirect } from "next/navigation";

export default function ArtifactsRoute() {
  redirect("/?mode=full&lens=artifacts");
}
