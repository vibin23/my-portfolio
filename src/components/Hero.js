import HeroImg from '../assets/hero.png';
import { AiOutlineGithub, AiOutlineInstagram, AiOutlineLinkedin } from "react-icons/ai";

export default function Hero() {
    const config = {
        subtitle: 'I’m a Full-stack Developer and Designer. An entry-level engineering position that can provide an opportunity to learn new technology where I get a chance to improve my knowledge which will help for my personal and organizational growth.',
        social: {
            github: 'https://twitter.com/jvlcode',
            instagram: 'https://www.instagram.com/vv_i_b_i_n?igsh=MWdvYmpwYzZhY2Zzag==',
            linkedin: 'https://www.linkedin.com/in/vibin-v-a19a28290?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app'
        }
    };

    return (
        <section className="flex flex-col md:flex-row px-5 py-24 md:py-32 justify-center items-center 
            bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 
            animate-gradient-xy text-center md:text-left overflow-hidden">
            
            {/* Left content */}
            <div className="md:w-1/2 flex flex-col items-center md:items-start 
                animate-fadeInUp">
                <h1 className="text-white text-5xl md:text-6xl font-extrabold">
                    Hi, <br /> I’m <span className="text-black drop-shadow-lg">Vibin</span>
                </h1>
                <p className="text-sm md:text-base text-white mt-4 max-w-lg">
                    {config.subtitle}
                </p>

                {/* Social icons */}
                <div className="flex gap-6 py-8 animate-fadeInUp delay-200">
                    <a href={config.social.github} target="_blank" rel="noreferrer" 
                       className="hover:scale-125 transition-transform">
                        <AiOutlineGithub size={40} className="text-white hover:text-black" />
                    </a>
                    <a href={config.social.instagram} target="_blank" rel="noreferrer" 
                       className="hover:scale-125 transition-transform">
                        <AiOutlineInstagram size={40} className="text-white hover:text-black" />
                    </a>
                    <a href={config.social.linkedin} target="_blank" rel="noreferrer" 
                       className="hover:scale-125 transition-transform">
                        <AiOutlineLinkedin size={40} className="text-white hover:text-black" />
                    </a>
                </div>
            </div>

            {/* Right image */}
            <img 
                className="md:w-1/3 w-2/3 mt-10 md:mt-0 drop-shadow-2xl animate-zoomIn"
                src={HeroImg} 
                alt="Hero"
            />
        </section>
    );
}
