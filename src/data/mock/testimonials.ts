/**
 * Mock Data: Customer Testimonials
 * Customer reviews and testimonials
 */

export interface Testimonial {
  id: string;
  name: string;
  position: string;
  positionEn: string;
  company: string;
  avatar: string;
  rating: number;
  review: string;
  reviewEn: string;
  date: string;
}

export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "คุณสมชาย ใจดี",
    position: "ผู้จัดการฝ่าย HR",
    positionEn: "HR Manager",
    company: "บริษัท ABC จำกัด",
    avatar: "👨‍💼",
    rating: 5,
    review:
      "ใช้งานง่ายมาก ช่วยประหยัดเวลาในการจัดการข้อมูลพนักงานได้เยอะเลย ระบบรายงานก็ครบถ้วน แนะนำเลยครับ",
    reviewEn:
      "Very easy to use. Saves a lot of time managing employee data. Complete reporting system. Highly recommended.",
    date: "2025-09-15",
  },
  {
    id: "testimonial-2",
    name: "คุณมะลิ สวยงาม",
    position: "CEO",
    positionEn: "CEO",
    company: "บริษัท XYZ จำกัด",
    avatar: "👩‍💼",
    rating: 5,
    review:
      "ระบบสวยงาม ใช้งานง่าย พนักงานชอบมาก ตอนนี้ทีมมีความสุขในการทำงานมากขึ้น การจัดการก็ง่ายขึ้นด้วย",
    reviewEn:
      "Beautiful system. Easy to use. Employees love it. The team is happier at work now. Management is easier too.",
    date: "2025-09-20",
  },
  {
    id: "testimonial-3",
    name: "คุณโจ้ รักงาน",
    position: "ผู้จัดการทั่วไป",
    positionEn: "General Manager",
    company: "บริษัท DEF จำกัด",
    avatar: "👨‍💻",
    rating: 5,
    review:
      "ตอนแรกกังวลว่าพนักงานจะปรับตัวไม่ได้ แต่พอลองใช้แล้วทุกคนชอบมาก UI สวย ใช้งานง่าย มีปัญหาแอดมินก็ช่วยเร็วมาก",
    reviewEn:
      "At first I was worried employees wouldn't adapt. But after trying it, everyone loves it. Beautiful UI, easy to use. Admin support is very fast.",
    date: "2025-10-01",
  },
  {
    id: "testimonial-4",
    name: "คุณนิด น้อยใจ",
    position: "พนักงาน",
    positionEn: "Employee",
    company: "บริษัท GHI จำกัด",
    avatar: "👩‍🔧",
    rating: 5,
    review:
      "ในฐานะพนักงาน ชอบมากครับ ขอลาง่าย เช็ควันลาคงเหลือได้ทันที ไม่ต้องถามฝ่าย HR ทุกที แอพมือถือก็ใช้งานได้ดี",
    reviewEn:
      "As an employee, I love it. Easy to request leave. Check remaining leave instantly. No need to ask HR every time. Mobile app works great.",
    date: "2025-10-05",
  },
];

export const getTestimonialById = (id: string): Testimonial | undefined => {
  return MOCK_TESTIMONIALS.find((testimonial) => testimonial.id === id);
};

export const getTestimonialsByRating = (rating: number): Testimonial[] => {
  return MOCK_TESTIMONIALS.filter((testimonial) => testimonial.rating === rating);
};

export const getAverageRating = (): number => {
  const total = MOCK_TESTIMONIALS.reduce((sum, testimonial) => sum + testimonial.rating, 0);
  return total / MOCK_TESTIMONIALS.length;
};
