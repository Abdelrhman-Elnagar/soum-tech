/** What the dashboard header shows on every user-portal page. */
export type DashboardUserSummary = {
  name: string;
  avatarUrl: string | null;
  /** رصيد المحفظة */
  walletBalance: number;
};
