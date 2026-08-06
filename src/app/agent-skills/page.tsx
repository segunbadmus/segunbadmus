import { redirect } from "next/navigation";

/**
 * Redirects the retired Agent Skills route to the Publication page.
 * @returns Never returns because the route redirects.
 */
export default function RetiredAgentSkillsPage(): never {
  redirect("/publication");
}
