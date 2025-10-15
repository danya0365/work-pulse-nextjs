/**
 * Mock Data: Landing Page Statistics
 * Statistics displayed on the landing page
 */

export interface LandingStatistic {
  id: string;
  value: string;
  label: string;
  labelEn: string;
  icon: string;
  color: string;
}

export const MOCK_LANDING_STATISTICS: LandingStatistic[] = [
  {
    id: "users",
    value: "10,000+",
    label: "พนักงานที่ใช้งาน",
    labelEn: "Active Users",
    icon: "👥",
    color: "blue",
  },
  {
    id: "companies",
    value: "500+",
    label: "บริษัทที่ไว้วางใจ",
    labelEn: "Trusted Companies",
    icon: "🏢",
    color: "green",
  },
  {
    id: "uptime",
    value: "99.9%",
    label: "Uptime",
    labelEn: "Uptime",
    icon: "⚡",
    color: "yellow",
  },
  {
    id: "rating",
    value: "4.9/5",
    label: "Rating จากผู้ใช้",
    labelEn: "User Rating",
    icon: "⭐",
    color: "orange",
  },
];

export const getStatisticById = (id: string): LandingStatistic | undefined => {
  return MOCK_LANDING_STATISTICS.find((stat) => stat.id === id);
};
