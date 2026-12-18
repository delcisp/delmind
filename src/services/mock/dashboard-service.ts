import { mockActivity } from "@/data/mock-data";
export const mockDashboardService = {
  async activity() {
    return mockActivity.map((item) => ({ ...item }));
  },
};
