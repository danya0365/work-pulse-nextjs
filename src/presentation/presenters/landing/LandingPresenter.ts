import { LANDING_FEATURES, Feature } from "@/src/data/master/features";
import { BENEFITS, Benefit } from "@/src/data/master/benefits";
import { HOW_IT_WORKS_STEPS, HowItWorksStep } from "@/src/data/master/how-it-works";
import {
  MOCK_LANDING_STATISTICS,
  LandingStatistic,
} from "@/src/data/mock/statistics";
import { MOCK_TESTIMONIALS, Testimonial } from "@/src/data/mock/testimonials";

/**
 * View Model for Landing Page
 */
export interface LandingViewModel {
  features: Feature[];
  benefits: Benefit[];
  howItWorksSteps: HowItWorksStep[];
  statistics: LandingStatistic[];
  testimonials: Testimonial[];
  heroData: {
    title: string;
    titleEn: string;
    subtitle: string;
    subtitleEn: string;
    primaryCTA: string;
    primaryCTAEn: string;
    secondaryCTA: string;
    secondaryCTAEn: string;
  };
  ctaData: {
    title: string;
    titleEn: string;
    subtitle: string;
    subtitleEn: string;
    buttonText: string;
    buttonTextEn: string;
    note: string;
    noteEn: string;
  };
}

/**
 * Landing Page Presenter
 * Handles business logic for the landing page
 */
export class LandingPresenter {
  /**
   * Get view model for landing page
   */
  async getViewModel(): Promise<LandingViewModel> {
    try {
      // In a real app, this would fetch from API
      // For now, we use master data and mock data
      const viewModel: LandingViewModel = {
        features: LANDING_FEATURES,
        benefits: BENEFITS,
        howItWorksSteps: HOW_IT_WORKS_STEPS,
        statistics: MOCK_LANDING_STATISTICS,
        testimonials: MOCK_TESTIMONIALS,
        heroData: {
          title: "ทำงานให้มีความสุข ติดตามได้ง่าย",
          titleEn: "Work Happily, Track Easily",
          subtitle:
            "ระบบบันทึกการเข้างานและการลาที่ทันสมัย ใช้งานง่าย ช่วยให้คุณและทีมมีความสุขในการทำงานมากขึ้น",
          subtitleEn:
            "Modern attendance and leave tracking system. Easy to use. Make you and your team happier at work.",
          primaryCTA: "เริ่มใช้งานฟรี",
          primaryCTAEn: "Start Free",
          secondaryCTA: "ดูวิธีใช้งาน",
          secondaryCTAEn: "Watch Demo",
        },
        ctaData: {
          title: "พร้อมที่จะเริ่มต้นแล้วหรือยัง?",
          titleEn: "Ready to Get Started?",
          subtitle: "เข้าร่วมกับพนักงานหลายพันคนที่ใช้ Work Pulse",
          subtitleEn: "Join thousands of employees using Work Pulse",
          buttonText: "เริ่มใช้งานฟรีวันนี้",
          buttonTextEn: "Start Free Today",
          note: "ไม่ต้องใช้บัตรเครดิต • ทดลองใช้ฟรี 30 วัน",
          noteEn: "No credit card required • 30 days free trial",
        },
      };

      return viewModel;
    } catch (error) {
      console.error("Error in LandingPresenter.getViewModel:", error);
      throw error;
    }
  }

  /**
   * Generate metadata for SEO
   */
  async generateMetadata() {
    return {
      title: "Work Pulse - ระบบบันทึกการเข้างานและลาของพนักงาน",
      description:
        "ระบบบันทึกการเข้างานและการลาที่ทันสมัย ใช้งานง่าย ช่วยให้คุณและทีมมีความสุขในการทำงานมากขึ้น เริ่มใช้งานฟรี",
      keywords:
        "ระบบบันทึกการเข้างาน, ระบบลา, attendance system, leave management, HR system, work tracking",
      openGraph: {
        title: "Work Pulse - ระบบบันทึกการเข้างานและลาของพนักงาน",
        description:
          "ระบบบันทึกการเข้างานและการลาที่ทันสมัย ใช้งานง่าย เริ่มใช้งานฟรี",
        type: "website",
      },
    };
  }

  /**
   * Get features by category
   */
  async getFeaturesByCategory(category: string): Promise<Feature[]> {
    return LANDING_FEATURES.filter((feature) => feature.color === category);
  }

  /**
   * Get testimonials by rating
   */
  async getTestimonialsByRating(rating: number): Promise<Testimonial[]> {
    return MOCK_TESTIMONIALS.filter((testimonial) => testimonial.rating >= rating);
  }

  /**
   * Get statistics
   */
  async getStatistics(): Promise<LandingStatistic[]> {
    return MOCK_LANDING_STATISTICS;
  }
}

/**
 * Factory for creating LandingPresenter instances
 */
export class LandingPresenterFactory {
  /**
   * Create server-side presenter instance
   */
  static async createServer(): Promise<LandingPresenter> {
    return new LandingPresenter();
  }

  /**
   * Create client-side presenter instance
   */
  static createClient(): LandingPresenter {
    return new LandingPresenter();
  }
}
