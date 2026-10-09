import { KYC_STATUS_LABEL, type KycStatus } from "@/lib/kyc";

const TONE: Record<KycStatus, string> = {
  pending: "bg-amber-50 text-amber-600",
  resubmitted: "bg-blue-50 text-blue-600",
  declined: "bg-red-50 text-red-500",
  approved: "bg-emerald-50 text-emerald-600",
};

export function KycStatusBadge({ status }: { status: KycStatus }) {
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium ${TONE[status]}`}>
      {KYC_STATUS_LABEL[status]}
    </span>
  );
}
