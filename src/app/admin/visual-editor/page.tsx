import { redirect } from "next/navigation";

export default function VisualEditorPage() {
  redirect("/admin?tab=visual-editor");
}
