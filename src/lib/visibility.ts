import type { ScopeType } from "@/lib/types";
import { getMemberOrganisation } from "@/lib/organisation";
export function canMemberSeeContent(
  memberId: string,
  scopeType: ScopeType,
  scopeId?: string
): boolean {
  const organisation = getMemberOrganisation(memberId);
  if (!organisation) {
    return false;
  }
  if (scopeType === "elcsa") {
    return true;
  }
  if (scopeType === "diocese") {
    return scopeId === organisation.diocese.id;
  }
  if (scopeType === "parish") {
    return scopeId === organisation.parish.id;
  }
  if (scopeType === "congregation") {
    return scopeId === organisation.congregation.id;
  }
  return false;
}