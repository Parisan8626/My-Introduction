import { useState } from 'react';
import Image from 'next/image'
import SplashScreen from '@/Component/SplashScreen';
import AnimatedElement from '@/Component/AnimatedElement';
import {FaMapMarkerAlt , FaGithub , FaLinkedin ,FaInstagram} from 'react-icons/fa'

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <main className="container mx-auto px-4 py-8">
     
     

     
      <div className="m-20 flex flex-col md:flex-row items-center justify-between mt-16 gap-8">
      
        <AnimatedElement delay={0.3}>
          <div className="text-left max-w-lg">
            <h1 className="text-6xl font-bold mb-2">Hi, I'm Parisan</h1>
            <h2 className="text-4xl text-emerald-950 mb-4">Front-end Developer</h2>
            <h3 className="text-lg text-black leading-relaxed">
              I am a creative front-end web developer and 
              I am very interested in unique styles and designs. 
              My main focus is on speed and quality.
            </h3>
            <h4 className=' mt-5 md:flex-row items-center inline-flex gap-3'><FaMapMarkerAlt/>Iran / Qazvin</h4>
           <div className=' flex flex-row gap-4 mt-5 p-4 border-t-1 border-b-black'>Follow me :  <a href="https://github.com/Parisan8626"> <FaGithub className='mt-1'/></a>
             <a href=""><FaLinkedin className='mt-1'/> </a>
             <a href=""> <FaInstagram className='mt-1'/></a> </div>
          
          </div>
        </AnimatedElement>

        
        <AnimatedElement delay={0.6}>
          <div className="m-20 relative w-64 h-64 md:w-80 md:h-80  overflow-hidden border-4 rounded-2xl hidden sm:block">
            <Image
              src="/aa9c5859cd731d9ec37c15cf365841e0.jpg" 
              alt="Parisan"
              fill
              className="object-cover"
              priority
            />
          </div>
        </AnimatedElement>
      </div>
    </main>
  );
}