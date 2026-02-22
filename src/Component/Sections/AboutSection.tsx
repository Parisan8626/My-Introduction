import Image from 'next/image';
import ScrollAnimation from '../ui/ScrollAnimation';
import { FaCode, FaProjectDiagram } from 'react-icons/fa';

export default function AboutSection() {
  const skills = [
    { 
      id: 1, 
      title: 'Languages', 
      desc: 'HTML, CSS, JavaScript, React, TypeScript, Next.js, ...',
      icon: FaCode
    },
    { 
      id: 2, 
      title: 'Project', 
      desc: 'Built more than 5 Projects',
      icon: FaProjectDiagram
    },
  ];

  return (
    <section>
      <div className="container mx-auto max-w-4xl">
        
        <ScrollAnimation delay={0}>
          <h4 className="text-xl md:text-2xl font-bold text-left mb-8">
            About Me
          </h4>
          <h1 className="text-3xl md:text-5xl font-bold text-left pb-5 border-b-2 border-black w-fit">
            Building Meaningful<br/>Digital Experiences
          </h1>
        </ScrollAnimation>

        <ScrollAnimation delay={0.3}>
          <div className="mt-10 flex flex-col md:flex-row justify-start items-start gap-6">
            <div className="relative w-64 h-64 md:w-80 md:h-80 overflow-hidden border-4 rounded-2xl hidden sm:block flex-shrink-0 mx-auto md:mx-0">
              <Image
                src="/cc100c39b06cc6b0d10b6901323d0ead.jpg"
                alt="Parisan"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="text-black leading-relaxed m-9">
              <p className="mb-6">I am a front-end programmer with one year of experience. I started programming at the age of 16 with Python in 2023 and then I became interested in the field of front-end and started an internship at the incubator of Qazvin Azad University. I am very interested in learning and experiencing new things in this field and I enjoy working with a skilled developer group. My development approach combines clean code practices with pixel-perfect responsive design.</p>
              
            
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                {skills.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <ScrollAnimation key={skill.id} delay={0.4 + index * 0.1}>
                      <div className="bg-white rounded-xl shadow-lg p-5 hover:shadow-xl transition border border-black">
                        <div className="flex items-center gap-3 mb-2">
                          <Icon className="text-2xl text-black" />
                          <h3 className="text-lg font-semibold">{skill.title}</h3>
                        </div>
                        <p className="text-black text-sm">{skill.desc}</p>
                      </div>
                    </ScrollAnimation>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollAnimation>
        
      </div>
    </section>
  );
}