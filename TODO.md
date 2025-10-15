# Work Pulse - TODO List

## โปรเจค: Work Pulse - ระบบติดตามบันทึกการเข้างานและลาของพนักงาน

---

## 📋 Phase 1: Foundation & Setup (✅ Completed)

### 1.1 Project Setup
- [x] Initial Next.js 15 setup with TypeScript
- [x] Install dependencies (Zustand, Tailwind CSS, Lucide Icons, etc.)
- [x] Setup Supabase configuration
- [x] Create project structure following Clean Architecture

### 1.2 Core Configuration
- [x] Configure Tailwind CSS v4
- [x] Setup theme provider (next-themes)
- [x] Create utility functions (cn, date formatting)
- [x] Setup CREATE_PAGE_PATTERN.md

---

## 🎨 Phase 2: UI/UX Foundation & Landing Page (🚀 In Progress)

### 2.1 Design System & Styling
- [ ] Create `/public/styles/base.css` - Base styles with Work Pulse theme
- [ ] Create `/public/styles/components.css` - Reusable component styles
- [ ] Create `/public/styles/animations.css` - Animation utilities
- [ ] Create `/public/styles/theme.css` - Theme variables (happy, productive colors)
- [ ] Import all styles in `/public/styles/index.css`

**Theme Colors:**
- Primary: Blue (Professional & Trust) - `#3B82F6`
- Secondary: Green (Success & Positive) - `#10B981`
- Accent: Purple (Creative & Modern) - `#8B5CF6`
- Warning: Orange - `#F59E0B`
- Error: Red - `#EF4444`
- Background: Light with subtle gradients

### 2.2 Landing Page (Priority)
- [ ] Create master data for landing page features
- [ ] Create mock data for statistics and testimonials
- [ ] Create `/src/presentation/presenters/landing/LandingPresenter.ts`
- [ ] Create `/src/presentation/presenters/landing/useLandingPresenter.ts`
- [ ] Create `/src/presentation/components/landing/LandingView.tsx`
- [ ] Update `/app/page.tsx` with Landing page implementation
- [ ] Implement Hero section with CTA
- [ ] Implement Features showcase
- [ ] Implement Statistics section
- [ ] Implement How it works section
- [ ] Implement Testimonials/Reviews
- [ ] Implement Pricing/Plans (if applicable)
- [ ] Implement Footer with links

### 2.3 Shared Components
- [ ] Create `MainLayout.tsx` - Main layout wrapper
- [ ] Create `Header.tsx` - Navigation header with theme toggle
- [ ] Create `Footer.tsx` - Footer with company info
- [ ] Create `Sidebar.tsx` - Navigation sidebar for authenticated users
- [ ] Create `Card.tsx` - Reusable card component
- [ ] Create `Button.tsx` - Reusable button component
- [ ] Create `Modal.tsx` - Reusable modal component
- [ ] Create `EmptyState.tsx` - Empty state component
- [ ] Create `LoadingSpinner.tsx` - Loading component
- [ ] Create `ErrorMessage.tsx` - Error display component

---

## 📊 Phase 3: Core Features - Frontend Only (Mock Data)

### 3.1 Authentication & Authorization (Mock)
- [ ] Create mock auth store with Zustand
- [ ] Create `/src/presentation/stores/authStore.ts`
- [ ] Mock user login/logout functionality
- [ ] Mock user roles (employee, manager, admin)
- [ ] Create login page UI
- [ ] Create register page UI (optional)
- [ ] Implement protected route wrapper

### 3.2 Dashboard Page
- [ ] Create master data for dashboard widgets
- [ ] Create mock data for dashboard statistics
- [ ] Create `/app/dashboard/page.tsx`
- [ ] Create `DashboardPresenter.ts`
- [ ] Create `useDashboardPresenter.ts`
- [ ] Create `DashboardView.tsx`
- [ ] Implement Welcome section with user info
- [ ] Implement Quick Actions (Check-in, Check-out, Request Leave)
- [ ] Implement Today's Summary widget
- [ ] Implement Weekly Overview chart
- [ ] Implement Upcoming Leaves widget
- [ ] Implement Recent Activities widget
- [ ] Implement Team Status widget (for managers)

### 3.3 Check-in/Check-out System
- [ ] Create master data for work locations
- [ ] Create mock attendance data
- [ ] Create `/src/presentation/stores/attendanceStore.ts`
- [ ] Create `/app/check-in/page.tsx`
- [ ] Create `CheckInPresenter.ts`
- [ ] Create `useCheckInPresenter.ts`
- [ ] Create `CheckInView.tsx`
- [ ] Implement Check-in button with timestamp
- [ ] Implement Check-out button with duration calculation
- [ ] Implement Location selector (Office, Remote, Field)
- [ ] Implement Notes/Remarks field
- [ ] Implement Today's status display
- [ ] Implement Check-in history (last 7 days)

### 3.4 Leave Management
- [ ] Create master data for leave types
- [ ] Create mock leave data
- [ ] Create `/src/presentation/stores/leaveStore.ts`
- [ ] Create `/app/leave/page.tsx`
- [ ] Create `LeavePresenter.ts`
- [ ] Create `useLeavePresenter.ts`
- [ ] Create `LeaveView.tsx`
- [ ] Implement Leave balance display
- [ ] Implement Request leave form
- [ ] Implement Leave calendar view
- [ ] Implement Leave history table
- [ ] Implement Leave status tracking
- [ ] Implement Leave cancellation (for pending leaves)

### 3.5 Attendance History
- [ ] Create mock attendance history data
- [ ] Create `/app/attendance/page.tsx`
- [ ] Create `AttendancePresenter.ts`
- [ ] Create `useAttendancePresenter.ts`
- [ ] Create `AttendanceView.tsx`
- [ ] Implement Calendar view (monthly)
- [ ] Implement List view with filters
- [ ] Implement Date range picker
- [ ] Implement Statistics summary
- [ ] Implement Export functionality (UI only)
- [ ] Implement Search and filters

### 3.6 Calendar View
- [ ] Create `/app/calendar/page.tsx`
- [ ] Create `CalendarPresenter.ts`
- [ ] Create `useCalendarPresenter.ts`
- [ ] Create `CalendarView.tsx`
- [ ] Implement Monthly calendar view
- [ ] Implement Event markers (Work days, Leaves, Holidays)
- [ ] Implement Day details modal
- [ ] Implement Month/Year navigation
- [ ] Implement Legend for event types
- [ ] Implement Quick actions from calendar

---

## 👥 Phase 4: Team & Manager Features (Mock Data)

### 4.1 Team Overview (Manager Role)
- [ ] Create mock team data
- [ ] Create `/app/team/page.tsx`
- [ ] Create `TeamPresenter.ts`
- [ ] Create `useTeamPresenter.ts`
- [ ] Create `TeamView.tsx`
- [ ] Implement Team members list
- [ ] Implement Who's in/out today
- [ ] Implement Team attendance statistics
- [ ] Implement Team leave calendar
- [ ] Implement Team member details modal

### 4.2 Leave Approval (Manager Role)
- [ ] Create mock leave approval data
- [ ] Create `/app/approvals/page.tsx`
- [ ] Create `ApprovalsPresenter.ts`
- [ ] Create `useApprovalsPresenter.ts`
- [ ] Create `ApprovalsView.tsx`
- [ ] Implement Pending approvals list
- [ ] Implement Approve/Reject actions
- [ ] Implement Leave details modal
- [ ] Implement Approval history
- [ ] Implement Bulk actions

---

## 📈 Phase 5: Reports & Analytics (Mock Data)

### 5.1 Reports Page
- [ ] Create mock reports data
- [ ] Create `/app/reports/page.tsx`
- [ ] Create `ReportsPresenter.ts`
- [ ] Create `useReportsPresenter.ts`
- [ ] Create `ReportsView.tsx`
- [ ] Implement Personal attendance report
- [ ] Implement Leave utilization report
- [ ] Implement Overtime report
- [ ] Implement Late arrival report
- [ ] Implement Team reports (for managers)
- [ ] Implement Export functionality (UI only)

---

## 👤 Phase 6: Profile & Settings

### 6.1 Profile Page
- [ ] Create mock profile data
- [ ] Create `/app/profile/page.tsx`
- [ ] Create `ProfilePresenter.ts`
- [ ] Create `useProfilePresenter.ts`
- [ ] Create `ProfileView.tsx`
- [ ] Implement Personal information display
- [ ] Implement Edit profile form
- [ ] Implement Avatar upload (mock)
- [ ] Implement Work information
- [ ] Implement Leave balance overview
- [ ] Implement Attendance statistics

### 6.2 Settings Page
- [ ] Create mock settings data
- [ ] Create `/app/settings/page.tsx`
- [ ] Create `SettingsPresenter.ts`
- [ ] Create `useSettingsPresenter.ts`
- [ ] Create `SettingsView.tsx`
- [ ] Implement Notification preferences
- [ ] Implement Theme selection (Light/Dark)
- [ ] Implement Language selection (TH/EN)
- [ ] Implement Time zone settings
- [ ] Implement Password change (mock)

---

## 🔔 Phase 7: Notifications System

### 7.1 Notifications
- [ ] Create mock notifications data
- [ ] Create `/src/presentation/stores/notificationStore.ts`
- [ ] Create notifications component in header
- [ ] Create `/app/notifications/page.tsx`
- [ ] Create `NotificationsPresenter.ts`
- [ ] Create `useNotificationsPresenter.ts`
- [ ] Create `NotificationsView.tsx`
- [ ] Implement Notifications list
- [ ] Implement Mark as read/unread
- [ ] Implement Filter by type
- [ ] Implement Clear all notifications
- [ ] Implement Real-time notifications (mock with setTimeout)

---

## 🗄️ Phase 8: Master Data & Mock Data Structure

### 8.1 Master Data Files (Create in `/src/data/master/`)
- [ ] `leave-types.ts` - Leave types (Annual, Sick, Personal, etc.)
- [ ] `work-locations.ts` - Work locations (Office, Remote, Field)
- [ ] `departments.ts` - Company departments
- [ ] `positions.ts` - Job positions
- [ ] `holidays.ts` - Public holidays
- [ ] `work-shifts.ts` - Work shift templates

### 8.2 Mock Data Files (Create in `/src/data/mock/`)
- [ ] `users.ts` - Mock users/employees
- [ ] `attendance.ts` - Mock attendance records
- [ ] `leaves.ts` - Mock leave requests
- [ ] `notifications.ts` - Mock notifications
- [ ] `teams.ts` - Mock team structures
- [ ] `statistics.ts` - Mock statistics data

---

## 🎯 Phase 9: Polish & Optimization

### 9.1 UI/UX Polish
- [ ] Add loading skeletons for all pages
- [ ] Add smooth transitions and animations
- [ ] Add empty states for all lists
- [ ] Add error boundaries
- [ ] Implement responsive design for mobile
- [ ] Add keyboard shortcuts
- [ ] Add tooltips for better UX

### 9.2 Accessibility
- [ ] Add ARIA labels
- [ ] Ensure keyboard navigation
- [ ] Check color contrast
- [ ] Add focus indicators
- [ ] Test with screen readers

### 9.3 Performance
- [ ] Optimize images
- [ ] Lazy load components
- [ ] Implement virtual scrolling for long lists
- [ ] Optimize bundle size
- [ ] Add loading indicators

---

## 📱 Phase 10: Mobile Experience

### 10.1 Mobile Optimization
- [ ] Optimize navigation for mobile
- [ ] Create mobile-friendly check-in flow
- [ ] Optimize calendar for touch devices
- [ ] Create mobile-friendly tables
- [ ] Add pull-to-refresh functionality
- [ ] Add bottom navigation for mobile

---

## 🔄 Phase 11: Database Integration (Future)

> **Note:** This phase will be implemented after all UI/UX is complete
> See `TODO_DATABASE.md` for detailed database implementation plan

- [ ] Design Supabase database schema
- [ ] Create migrations
- [ ] Implement repository pattern
- [ ] Replace mock data with real API calls
- [ ] Implement authentication with Supabase Auth
- [ ] Implement RLS policies

---

## 📝 Notes

### Development Principles
1. **Mobile-First Design** - All pages should be responsive
2. **Happy & Positive UI** - Use bright colors, smooth animations, encouraging messages
3. **Performance** - Fast loading, smooth transitions
4. **Accessibility** - WCAG 2.1 AA compliance
5. **Clean Architecture** - Follow the established patterns
6. **Type Safety** - Full TypeScript coverage

### Design Guidelines
- Use emoji icons for friendly appearance 😊
- Add micro-interactions for better feedback
- Use gradients and shadows for depth
- Implement smooth transitions (150-300ms)
- Show encouraging messages ("Great work!", "You're doing amazing!")
- Use rounded corners for softer appearance
- Implement skeleton loading for better perceived performance

### Color Palette
```css
--primary: #3B82F6 (Blue)
--secondary: #10B981 (Green)
--accent: #8B5CF6 (Purple)
--warning: #F59E0B (Orange)
--error: #EF4444 (Red)
--success: #10B981 (Green)
--info: #3B82F6 (Blue)
```

---

## 🚀 Current Priority

**Phase 2.2: Landing Page** - Create a beautiful, engaging landing page with:
- Hero section with animated gradient background
- Feature showcase with icons and descriptions
- Statistics section (e.g., "10,000+ Happy Employees")
- How it works section (3-4 simple steps)
- Call-to-action sections
- Footer with links

**Next Steps:**
1. ✅ Create TODO.md (Current file)
2. ✅ Create TODO_FEATURES.md for detailed feature breakdown
3. 🚀 Create Landing page with all components
4. 🚀 Create master data and mock data for landing page
5. Continue with Dashboard implementation

---

**Created:** October 15, 2025  
**Last Updated:** October 15, 2025  
**Version:** 1.0.0
