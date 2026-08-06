import { redirect } from "next/navigation";

/**
 * Redirects retired Agent Skills detail routes to the Publication page.
 * @returns Never returns because the route redirects.
 */
export default function RetiredAgentSkillDetailPage(): never {
  redirect("/publication");
}
