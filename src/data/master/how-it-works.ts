/**
 * Master Data: How It Works Steps
 * Steps to get started with Work Pulse
 */

export interface HowItWorksStep {
  id: string;
  step: number;
  icon: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  color: string;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    id: "register",
    step: 1,
    icon: "📝",
    title: "ลงทะเบียน",
    titleEn: "Register",
    description: "สร้างบัญชีภายใน 2 นาที เริ่มต้นใช้งานฟรี",
    descriptionEn: "Create account in 2 minutes. Start for free.",
    color: "blue",
  },
  {
    id: "check-in",
    step: 2,
    icon: "✅",
    title: "Check-in",
    titleEn: "Check-in",
    description: "เข้าระบบและเริ่มบันทึกเวลา ระบบจะติดตามอัตโนมัติ",
    descriptionEn: "Login and start tracking time. System tracks automatically.",
    color: "green",
  },
  {
    id: "view-reports",
    step: 3,
    icon: "📊",
    title: "ดูรายงาน",
    titleEn: "View Reports",
    description: "ดูสถิติและรายงานได้ทันที วิเคราะห์ข้อมูลได้ง่าย",
    descriptionEn: "View statistics and reports instantly. Easy data analysis.",
    color: "purple",
  },
];

export const getStepById = (id: string): HowItWorksStep | undefined => {
  return HOW_IT_WORKS_STEPS.find((step) => step.id === id);
};

export const getStepByNumber = (step: number): HowItWorksStep | undefined => {
  return HOW_IT_WORKS_STEPS.find((s) => s.step === step);
};
