import {
  dioceses,
  parishes,
  congregations,
  members,
} from "@/lib/data/organisation";
import type {
  Member,
  Congregation,
  Parish,
  Diocese,
} from "@/lib/types";
export function getMemberOrganisation(
  memberId: string
): {
  member: Member;
  congregation: Congregation;
  parish: Parish;
  diocese: Diocese;
} | null {
  const member = members.find((item) => item.id === memberId);
  if (!member) {
    return null;
  }
  const congregation = congregations.find(
    (item) => item.id === member.congregationId
  );
  if (!congregation) {
    return null;
  }
  const parish = parishes.find(
    (item) => item.id === congregation.parishId
  );
  if (!parish) {
    return null;
  }
  const diocese = dioceses.find(
    (item) => item.id === parish.dioceseId
  );
  if (!diocese) {
    return null;
  }
  return {
    member,
    congregation,
    parish,
    diocese,
  };
}