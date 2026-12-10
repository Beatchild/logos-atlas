import { redirect } from "next/navigation";

export default function SimpleModeRoute() {
  redirect("/?mode=simple");
}
