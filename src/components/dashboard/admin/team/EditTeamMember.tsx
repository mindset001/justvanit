"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserCog } from "lucide-react";
import { isValidEmail, type TeamMember } from "@/lib/adminTeam";
import { SuccessModal } from "../../partner/SuccessModal";
import { TeamHeader, primaryButton } from "./TeamHeader";
import { TeamMemberFields } from "./TeamMemberFields";

export function EditTeamMember({ member }: { member: TeamMember }) {
  const router = useRouter();
  const [name, setName] = useState(member.name);
  const [email, setEmail] = useState(member.email);
  const [role, setRole] = useState(member.role);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [saved, setSaved] = useState(false);
  const detailHref = `/admin/dashboard/team/${member.id}`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = {
      name: name.trim() ? undefined : "Enter the team member's name.",
      email: isValidEmail(email) ? undefined : "Enter a valid email address.",
    };
    setErrors(next);
    if (!next.name && !next.email) setSaved(true);
  };

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-6">
      <TeamHeader backHref={detailHref} title="Edit Team Member Information">
        <button type="submit" className={primaryButton}>
          <UserCog className="size-4" />
          Update
        </button>
      </TeamHeader>

      <TeamMemberFields
        name={name}
        email={email}
        role={role}
        errors={errors}
        onName={setName}
        onEmail={setEmail}
        onRole={setRole}
      />

      {saved && (
        <SuccessModal
          title="Team Member Updated"
          description="The team member's details and role have been updated."
          onClose={() => router.push(detailHref)}
        />
      )}
    </form>
  );
}
