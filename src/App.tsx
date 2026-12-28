import { useEffect, useState } from 'react';
import { COURSES, Course } from './data/courses';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CourseCatalog } from './components/CourseCatalog';
import { CurriculumSection } from './components/CurriculumSection';
import { LeadershipSection } from './components/LeadershipSection';
import { OutcomesSection } from './components/OutcomesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CourseDetailModal } from './components/CourseDetailModal';
import { EnrollmentDrawer, SavedSubmission } from './components/EnrollmentDrawer';

const SAVED_KEY = 'skillniva_saved_courses_v1';
const SUBMISSIONS_KEY = 'skillniva_submissions_v1';

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [enrollCourseId, setEnrollCourseId] = useState<string | null>(null);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [submissions, setSubmissions] = useState<SavedSubmission[]>(() => {
    try {
      const raw = localStorage.getItem(SUBMISSIONS_KEY);
      return raw ? (JSON.parse(raw) as SavedSubmission[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions));
    } catch {
      // Ignore storage quota errors
    }
  }, [submissions]);

  const handleToggleSave = (courseId: string) => {
    setSavedIds((prev) =>
      prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId]
    );
  };

  const handleOpenEnrollFor = (course?: Course) => {
    setSelectedCourse(null);
    setEnrollCourseId(course?.id ?? COURSES[0].id);
    setDrawerOpen(true);
  };

  const handleAddSubmission = (entry: SavedSubmission) => {
    setSubmissions((prev) => [entry, ...prev]);
  };

  const handleInquirySubmitted = (entry: {
    id: string;
    name: string;
    email: string;
    courseTitle: string;
    message: string;
    submittedAt: string;
  }) => {
    handleAddSubmission({
      id: entry.id,
      type: 'inquiry',
      name: entry.name,
      email: entry.email,
      courseTitle: entry.courseTitle,
      detail: entry.message,
      submittedAt: entry.submittedAt
    });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#001834] text-[#EAF8F9] flex flex-col">
      <Navbar onOpenEnroll={() => handleOpenEnrollFor()} />

      <main className="flex-1">
        <Hero onOpenInquiry={scrollToContact} />

        <CourseCatalog
          courses={COURSES}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onSelectCourse={(course) => setSelectedCourse(course)}
          onEnrollCourse={(course) => handleOpenEnrollFor(course)}
        />

        <CurriculumSection
          courses={COURSES}
          onSelectCourse={(course) => setSelectedCourse(course)}
        />

        <LeadershipSection />

        <OutcomesSection />

        <ContactSection
          courses={COURSES}
          onInquirySubmitted={handleInquirySubmitted}
        />
      </main>

      <Footer
        courses={COURSES}
        onSelectCourse={(course) => setSelectedCourse(course)}
        onOpenEnroll={() => handleOpenEnrollFor()}
      />

      <CourseDetailModal
        course={selectedCourse}
        isSaved={selectedCourse ? savedIds.includes(selectedCourse.id) : false}
        onToggleSave={handleToggleSave}
        onClose={() => setSelectedCourse(null)}
        onEnroll={(course) => handleOpenEnrollFor(course)}
      />

      <EnrollmentDrawer
        open={drawerOpen}
        initialCourseId={enrollCourseId}
        courses={COURSES}
        savedIds={savedIds}
        submissions={submissions}
        onClose={() => setDrawerOpen(false)}
        onToggleSave={handleToggleSave}
        onInspectCourse={(course) => setSelectedCourse(course)}
        onSubmitEnrollment={handleAddSubmission}
      />
    </div>
  );
}
