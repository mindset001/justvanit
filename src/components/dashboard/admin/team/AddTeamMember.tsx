"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CloudDownload, CloudUpload, UserPlus } from "lucide-react";
import { CSV_TEMPLATE, DEFAULT_ROLE, isValidEmail } from "@/lib/adminTeam";
import { SuccessModal } from "../../partner/SuccessModal";
import { CsvUploader, useCsvUploads } from "./CsvUploader";
import { TeamHeader, primaryButton, secondaryButton } from "./TeamHeader";
import { TeamMemberFields } from "./TeamMemberFields";

type Mode = "form" | "csv";
type Modal = "invite" | "csv" | null;

const FORM_SUBTITLE = "Add new team members by entering their names and assigning roles.";
const CSV_SUBTITLE = "Add new team members by uploading a csv file.";

function downloadTemplate() {
  const url = URL.createObjectURL(new Blob([CSV_TEMPLATE], { type: "text/csv" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "team-members-template.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export function AddTeamMember({ initialMode = "form" }: { initialMode?: Mode }) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(DEFAULT_ROLE);
  const [errors, setErrors] = useState<{ name?: string; email?: string; csv?: string }>({});
  const [modal, setModal] = useState<Modal>(null);
  const csv = useCsvUploads();

  // Opened straight from "Import CSV" on the list, the page is framed as team management rather than a single add.
  const fromImport = initialMode === "csv";

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === "csv") {
      if (csv.uploading) return setErrors({ csv: "Please wait for the upload to finish." });
      if (!csv.ready) return setErrors({ csv: "Upload a valid CSV file to continue." });
      setErrors({});
      return setModal("csv");
    }

    const next = {
      name: name.trim() ? undefined : "Enter the team member's name.",
      email: isValidEmail(email) ? undefined : "Enter a valid email address.",
    };
    setErrors(next);
    if (!next.name && !next.email) setModal("invite");
  };

  const backToList = () => router.push("/admin/dashboard/team");

  return (
    <form noValidate onSubmit={submit} className="flex flex-col gap-6">
      <TeamHeader
        backHref="/admin/dashboard/team"
        title={fromImport ? "Team Management" : "Add Team Member"}
        subtitle={fromImport ? CSV_SUBTITLE : FORM_SUBTITLE}
      >
        {mode === "form" ? (
          <button
            type="button"
            onClick={() => {
              setErrors({});
              setMode("csv");
            }}
            className={secondaryButton}
          >
            <CloudUpload className="size-4" />
            Import CSV
          </button>
        ) : (
          <button type="button" onClick={downloadTemplate} className={secondaryButton}>
            <CloudDownload className="size-4" />
            Download CSV Template
          </button>
        )}
        <button type="submit" className={primaryButton}>
          <UserPlus className="size-4" />
          Add
        </button>
      </TeamHeader>

      {mode === "form" ? (
        <TeamMemberFields
          name={name}
          email={email}
          role={role}
          errors={errors}
          onName={setName}
          onEmail={setEmail}
          onRole={setRole}
        />
      ) : (
        <CsvUploader csv={csv} error={csv.ready ? undefined : errors.csv} />
      )}

      {modal === "invite" && (
        <SuccessModal title="Invite Sent" description="An invite has been sent to the team member." onClose={backToList} />
      )}
      {modal === "csv" && (
        <SuccessModal
          title="CSV Uploaded !"
          description="The team member CSV file has been uploaded. The member will be invited and assigned to the role as stated in the CSV."
          onClose={backToList}
        />
      )}
    </form>
  );
}
