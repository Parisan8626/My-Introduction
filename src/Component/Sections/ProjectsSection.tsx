import ScrollAnimation from '../ui/ScrollAnimation';
import Image from 'next/image';
import { FaGithub } from 'react-icons/fa';  

const projects = [
  { id: 1, title: 'WeatherApp', desc: 'This weather app is built with the external Axios library', image: '/IMG_20260219_002614_287.jpg', href: 'https://github.com/Parisan8626/WeatherApp' },
  { id: 2, title: 'batobox', desc: 'The Batobox site is a sample of the task, which we designed with React and Tilwind CSS with our teammates.', image: '/Screenshot from 2026-02-19 00-34-04.png', href: 'https://github.com/Moabbasi378/shop-front' },
  { id: 3, title: 'Pixend', desc: 'The Pixend project which it did with Next. JS, tailwindcss script type, and open-source libraries such as Formik/Yup and Axios were built.', image: '/Screenshot from 2026-02-19 00-38-52.png', href: 'https://github.com/Moabbasi378/pixend-frontend' },
];

export default function ProjectsSection() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <ScrollAnimation delay={0}>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            My Projects
          </h2>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ScrollAnimation key={project.id} delay={0.2 + index * 0.1}>
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition group">
                
                
                <div className="h-48 bg-gray-200 relative overflow-hidden">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover group-hover:scale-105 transition duration-300" 
                  />
                </div>
                
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-black mb-4">{project.desc}</p>
                  
                  
                  <a 
                    href={project.href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-gray-700 hover:text-black transition"
                  >
                    <FaGithub className="text-2xl text-center" />
                    <span className="text-sm font-medium">View Code in GitHub</span>
                  </a>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
}