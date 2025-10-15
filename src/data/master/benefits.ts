/**
 * Master Data: Benefits
 * Benefits of using Work Pulse
 */

export interface Benefit {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  icon: string;
}

export const BENEFITS: Benefit[] = [
  {
    id: "save-time",
    title: "ประหยัดเวลาในการบริหารจัดการ",
    titleEn: "Save time in management",
    description: "ลดเวลาการบันทึกข้อมูลด้วยมือ ระบบทำงานอัตโนมัติ",
    descriptionEn: "Reduce manual data entry time. Automated system.",
    icon: "⏱️",
  },
  {
    id: "reduce-errors",
    title: "ลดข้อผิดพลาดจากการบันทึกด้วยมือ",
    titleEn: "Reduce manual errors",
    description: "ระบบบันทึกอัตโนมัติ ลดความผิดพลาดในการคำนวณ",
    descriptionEn: "Automated recording. Reduce calculation errors.",
    icon: "✅",
  },
  {
    id: "transparency",
    title: "เพิ่มความโปร่งใสในองค์กร",
    titleEn: "Increase transparency",
    description: "ทุกคนเข้าถึงข้อมูลได้ ลดข้อสงสัยและความขัดแย้ง",
    descriptionEn: "Everyone can access data. Reduce doubts and conflicts.",
    icon: "🔍",
  },
  {
    id: "efficiency",
    title: "ปรับปรุงประสิทธิภาพการทำงาน",
    titleEn: "Improve work efficiency",
    description: "วิเคราะห์ข้อมูลได้ง่าย ช่วยตัดสินใจได้ดีขึ้น",
    descriptionEn: "Easy data analysis. Better decision making.",
    icon: "📊",
  },
  {
    id: "employee-happiness",
    title: "พนักงานมีความสุขมากขึ้น",
    titleEn: "Happier employees",
    description: "UI/UX ที่ดี ใช้งานง่าย สร้างประสบการณ์ที่ดี",
    descriptionEn: "Good UI/UX. Easy to use. Great experience.",
    icon: "😊",
  },
];

export const getBenefitById = (id: string): Benefit | undefined => {
  return BENEFITS.find((benefit) => benefit.id === id);
};
