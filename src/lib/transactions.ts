export type Transaction = {
  jobId: string;
  type: string;
  amount: number;
  status: "Successful" | "Failed";
  date: string;
};

// No backend endpoint exists yet; stays empty until one does.
export const TRANSACTIONS: Transaction[] = [];
