'use client';

import AnimatedElement from '@/Component/AnimatedElement';
import HomeSection from '@/Component/Sections/HomeSection';
import AboutSection from '@/Component/Sections/AboutSection';
import ProjectsSection from '@/Component/Sections/ProjectsSection';
import ContactsSection from '@/Component/Sections/ContactsSection';

export default function Home() {

  return (
    <main>
     <div className="flex justify-center px-4 pt-8">
  <AnimatedElement delay={0}>
    <header className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-md border border-gray-100">
      <ul className="flex gap-4 sm:gap-8 text-sm font-medium">
        <li className="hover:bg-black hover:text-white rounded-full px-4 py-2 cursor-pointer">Home</li>
        <li className="hover:bg-black hover:text-white rounded-full px-4 py-2 cursor-pointer">About</li>
        <li className="hover:bg-black hover:text-white rounded-full px-4 py-2 cursor-pointer">Project</li>
        <li className="hover:bg-black hover:text-white rounded-full px-4 py-2 cursor-pointer">Contact</li>
      </ul>
    </header>
  </AnimatedElement>
</div>

      <HomeSection  />
      <AboutSection />
      <ProjectsSection />
      <ContactsSection />
    </main>
  );
}