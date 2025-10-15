/**
 * Master Data: Landing Page Features
 * Features showcased on the landing page
 */

export interface Feature {
  id: string;
  icon: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  color: string;
}

export const LANDING_FEATURES: Feature[] = [
  {
    id: "check-in-out",
    icon: "⏰",
    title: "Check-in/Check-out ง่ายๆ",
    titleEn: "Easy Check-in/Check-out",
    description: "บันทึกเวลาเข้า-ออกงานได้ด้วยคลิกเดียว รองรับการทำงานจากที่ไหนก็ได้",
    descriptionEn: "Record work time with one click. Support work from anywhere.",
    color: "blue",
  },
  {
    id: "leave-management",
    icon: "📅",
    title: "จัดการวันลา",
    titleEn: "Leave Management",
    description: "ขอลาออนไลน์ได้ทุกที่ทุกเวลา ตรวจสอบวันลาคงเหลือได้ทันที",
    descriptionEn: "Request leave online anytime. Check remaining leave balance instantly.",
    color: "green",
  },
  {
    id: "real-time-dashboard",
    icon: "📊",
    title: "Dashboard แบบเรียลไทม์",
    titleEn: "Real-time Dashboard",
    description: "ดูข้อมูลการทำงานแบบเรียลไทม์ สถิติครบถ้วน เข้าใจง่าย",
    descriptionEn: "View work data in real-time. Complete statistics, easy to understand.",
    color: "purple",
  },
  {
    id: "team-management",
    icon: "👥",
    title: "จัดการทีมได้ง่าย",
    titleEn: "Easy Team Management",
    description: "ดูสถานะทีมได้ในมุมมองเดียว อนุมัติการลาได้รวดเร็ว",
    descriptionEn: "View team status in one view. Approve leave requests quickly.",
    color: "indigo",
  },
  {
    id: "mobile-friendly",
    icon: "📱",
    title: "ใช้งานได้ทุกอุปกรณ์",
    titleEn: "Mobile Friendly",
    description: "Responsive Design ใช้งานบนมือถือ แท็บเล็ต คอมพิวเตอร์",
    descriptionEn: "Responsive Design. Works on mobile, tablet, and computer.",
    color: "cyan",
  },
  {
    id: "auto-notifications",
    icon: "🔔",
    title: "แจ้งเตือนอัตโนมัติ",
    titleEn: "Auto Notifications",
    description: "แจ้งเตือนเมื่อถึงเวลาเข้า-ออกงาน แจ้งสถานะการอนุมัติ",
    descriptionEn: "Notify when it's time to check-in/out. Notify approval status.",
    color: "orange",
  },
  {
    id: "detailed-reports",
    icon: "📈",
    title: "รายงานละเอียด",
    titleEn: "Detailed Reports",
    description: "สร้างรายงานได้หลากหลาย ส่งออกเป็น Excel/PDF",
    descriptionEn: "Create various reports. Export as Excel/PDF.",
    color: "pink",
  },
  {
    id: "beautiful-ui",
    icon: "🎨",
    title: "UI/UX ที่สวยงาม",
    titleEn: "Beautiful UI/UX",
    description: "ออกแบบให้ใช้งานง่าย สีสันสดใส เพิ่มความสุขในการทำงาน",
    descriptionEn: "Easy to use design. Bright colors for happy workplace.",
    color: "teal",
  },
];

export const getFeatureById = (id: string): Feature | undefined => {
  return LANDING_FEATURES.find((feature) => feature.id === id);
};

export const getFeaturesByColor = (color: string): Feature[] => {
  return LANDING_FEATURES.filter((feature) => feature.color === color);
};
