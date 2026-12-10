import { redirect } from "next/navigation";

export default function StudioRoute() {
  redirect("/?mode=full&lens=studio");
}
