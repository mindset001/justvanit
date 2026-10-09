import { TEAM_STATUS_LABEL, type TeamStatus } from "@/lib/adminTeam";

const TONE: Record<TeamStatus, string> = {
  active: "bg-emerald-50 text-emerald-600",
  inactive: "bg-amber-50 text-amber-500",
  deactivated: "bg-red-50 text-red-600",
};

export function TeamStatusBadge({ status }: { status: TeamStatus }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium ${TONE[status]}`}>
      {TEAM_STATUS_LABEL[status]}
    </span>
  );
}
