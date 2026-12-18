import type { ActivityItem } from "@/types";
import { selectService } from "./config";
import { mockDashboardService } from "./mock/dashboard-service";
// No activity endpoint was specified: show an explicit empty state, not invented events.
export const dashboardService = selectService<{ activity(): Promise<ActivityItem[]> }>(
  mockDashboardService,
  {
    async activity() {
      return [];
    },
  },
);
