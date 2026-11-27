import type { ScopeType } from "@/lib/types";
import { canMemberSeeContent } from "@/lib/visibility";
type ScopedContent = {
  scopeType: ScopeType;
  scopeId?: string;
};
export function filterContentForMember<T extends ScopedContent>(
  memberId: string,
  content: T[]
): T[] {
  return content.filter((item) =>
    canMemberSeeContent(
      memberId,
      item.scopeType,
      item.scopeId
    )
  );
}