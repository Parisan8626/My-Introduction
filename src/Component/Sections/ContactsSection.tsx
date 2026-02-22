import ScrollAnimation from '../ui/ScrollAnimation';
import { FaInstagram, FaTelegram, FaGithub, FaLinkedin } from 'react-icons/fa';

export default function ContactSection() {
  return (
    <section className="py-20 px-4 bg-black text-white">
      <div className="container mx-auto max-w-4xl text-center">
        <ScrollAnimation delay={0}>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Contact Me
          </h2>
        </ScrollAnimation>
        <ScrollAnimation delay={0.4}>
          <div className="flex justify-center gap-6">
            <a href="https://instagram.com/Parisan_SZ" target="_blank" 
               className="bg-pink-600 p-4 rounded-full hover:bg-pink-700 transition">
              <FaInstagram className="text-2xl" />
            </a>
            <a href="https://t.me/P_SAN_143" target="_blank"
               className="bg-blue-500 p-4 rounded-full hover:bg-blue-600 transition">
              <FaTelegram className="text-2xl" />
            </a>
            <a href="https://github.com/Parisan8626" target="_blank"
               className="bg-gray-700 p-4 rounded-full hover:bg-gray-800 transition">
              <FaGithub className="text-2xl" />
            </a>
           
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
}