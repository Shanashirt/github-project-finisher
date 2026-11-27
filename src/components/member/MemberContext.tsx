
import {
  createContext,
  useContext,
  type ReactNode,
} from "react";

import type { Member } from "@/lib/types";
import type { Congregation, Parish, Diocese } from "@/lib/types";

type MemberOrganisation = {
  member: Member;
  congregation: Congregation;
  parish: Parish;
  diocese: Diocese;
};

const MemberContext =
  createContext<MemberOrganisation | null>(null);

export function MemberProvider({
  children,
  organisation,
}: {
  children: ReactNode;
  organisation: MemberOrganisation;
}) {
  return (
    <MemberContext.Provider value={organisation}>
      {children}
    </MemberContext.Provider>
  );
}

export function useMember() {
  const context = useContext(MemberContext);

  if (!context) {
    throw new Error(
      "useMember must be used inside a MemberProvider."
    );
  }

  return context;
}