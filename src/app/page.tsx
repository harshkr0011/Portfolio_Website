import Header from '@/components/shared/header';
import Footer from '@/components/shared/footer';
import HeroSection from '@/components/sections/hero';
import AboutSection from '@/components/sections/about';
import ProjectsSection from '@/components/sections/projects';
import ExperienceSection from '@/components/sections/experience';
import AccentureMilestoneSection from '@/components/sections/accenture-milestone';
import Certifications from '@/components/sections/certifications';
import AchievementsSection from '@/components/sections/achievements';
import Education from '@/components/sections/education';
import ActivitySection from '@/components/sections/activity-section';
import ContactSection from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <AccentureMilestoneSection />
        <Certifications />
        <AchievementsSection />
        <Education />
        <ActivitySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
