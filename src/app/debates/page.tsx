import { redirect } from "next/navigation";

export default function DebatesRoute() {
  redirect("/?mode=full&lens=debates");
}
