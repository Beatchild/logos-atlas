import { redirect } from "next/navigation";

export default function ReadingRoute() {
  redirect("/?mode=full&lens=reading");
}
