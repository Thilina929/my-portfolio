// import React from 'react';

// const Skills = () => {
//   const skills = [
//     { name: 'React Js', percentage: 90, color: '#61DAFB' },
//     { name: 'Tailwind CSS', percentage: 98, color: '#06B6D4' },
//     { name: 'Vue Js', percentage: 80, color: '#4FC08D' },
//     { name: 'Javascript', percentage: 75, color: '#F7DF1E' },
//   ];

//   return (
//     <section id='skills' className='min-h-screen flex items-center py-20 px-4 sm:px-6 overflow-hidden relative'>
//       {/* Background Glows */}
//       <div className='absolute inset-0 overflow-hidden pointer-events-none'>
//         <div className='absolute -top-40 -right-40 w-80 h-80 bg-red-500/5 rounded-full blur-3xl'></div>
//         <div className='absolute -bottom-40 left-40 w-80 h-80 bg-red-500/5 rounded-full blur-3xl'></div>
//       </div>

//       <div className='max-w-6xl mx-auto w-full relative z-10'>
//         {/* Section Heading */}
//         <div className='text-center mb-16' data-aos='fade-up'>
//           <div className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-5'>
//             <span className='w-2 h-2 rounded-full bg-red-500 animate-pulse'></span>
//             <span className='text-sm font-medium dark:text-gray-300 text-gray-700'>
//               Expertise
//             </span>
//           </div>
//           <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold dark:text-white text-gray-900'>
//             My <span className='text-red-500 dark:text-red-400'>Skills</span>
//           </h2>
//           <p className='mt-4 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto'>
//             Technologies and tools I use to bring ideas to life with clean, efficient, and scalable code.
//           </p>
//         </div>

//         {/* Circular Progress Bars Grid */}
//         <div className='grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12'>
//           {skills.map((skill, index) => {
//             const radius = 60;
//             const circumference = 2 * Math.PI * radius;
//             const offset = circumference - (skill.percentage / 100) * circumference;
//             const size = 150;

//             return (
//               <div
//                 key={index}
//                 className='flex flex-col items-center'
//                 data-aos='fade-up'
//                 data-aos-delay={index * 100}
//               >
//                 <div
//                   className='relative'
//                   style={{ width: size, height: size }}
//                 >
//                   <svg
//                     className='transform -rotate-90'
//                     width={size}
//                     height={size}
//                   >
//                     {/* Background Circle */}
//                     <circle
//                       cx={size / 2}
//                       cy={size / 2}
//                       r={radius}
//                       fill='none'
//                       stroke='#e5e7eb'
//                       strokeWidth='10'
//                       className='dark:stroke-gray-700'
//                     />

//                     {/* Progress Circle */}
//                     <circle
//                       cx={size / 2}
//                       cy={size / 2}
//                       r={radius}
//                       fill='none'
//                       stroke={skill.color}
//                       strokeWidth='10'
//                       strokeDasharray={circumference}
//                       strokeDashoffset={offset}
//                       strokeLinecap='round'
//                       className='transition-all duration-1000 ease-out'
//                       style={{ transition: 'stroke-dashoffset 1.5s ease-in-out' }}
//                     />
//                   </svg>

//                   {/* Percentage Text inside Circle */}
//                   <div className='absolute inset-0 flex items-center justify-center'>
//                     <span className='text-3xl font-bold dark:text-white text-gray-900'>
//                       {skill.percentage}%
//                     </span>
//                   </div>
//                 </div>

//                 {/* Skill Name */}
//                 <h3 className='mt-4 text-base font-medium text-center dark:text-gray-200 text-gray-900'>
//                   {skill.name}
//                 </h3>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Skills;

import React from "react";
import { motion } from "framer-motion";
import {
    FaHtml5, FaCss3Alt, FaJs, FaBootstrap, FaJava, FaPython,
    FaPhp, FaReact, FaVuejs, FaNodeJs, FaLaravel, FaAws,
    FaDocker, FaGitAlt, FaGithub
} from "react-icons/fa";
import { SiTailwindcss, SiFlutter, SiGithubactions } from "react-icons/si";
import { Infinity as CiCdIcon } from "lucide-react";

const Skills = () => {
    const row1 = [
        { name: "JavaScript", icon: FaJs, color: "text-yellow-400" },
        { name: "React.js", icon: FaReact, color: "text-cyan-400" },
        { name: "Vue.js", icon: FaVuejs, color: "text-emerald-500" },
        { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-teal-400" },
        { name: "HTML5", icon: FaHtml5, color: "text-orange-500" },
        { name: "CSS3", icon: FaCss3Alt, color: "text-blue-500" },
        { name: "Bootstrap", icon: FaBootstrap, color: "text-purple-500" },
        { name: "Flutter", icon: SiFlutter, color: "text-sky-400" },
        { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
    ];

    const row2 = [
        { name: "Java", icon: FaJava, color: "text-red-500" },
        { name: "Python", icon: FaPython, color: "text-yellow-300" },
        { name: "PHP", icon: FaPhp, color: "text-indigo-400" },
        { name: "Laravel", icon: FaLaravel, color: "text-red-600" },
        { name: "AWS", icon: FaAws, color: "text-orange-400" },
        { name: "Docker", icon: FaDocker, color: "text-blue-500" },
        { name: "CI/CD", icon: CiCdIcon, color: "text-red-500" },
        { name: "Git", icon: FaGitAlt, color: "text-orange-600" },
        { name: "GitHub", icon: FaGithub, color: "text-gray-800 dark:text-white" },
        { name: "GitHub Actions", icon: SiGithubactions, color: "text-blue-400" },
    ];

    const MarqueeRow = ({ items, direction = "left" }) => (
        <div className="flex overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <motion.div
                initial={{ x: direction === "left" ? "0%" : "-50%" }}
                animate={{ x: direction === "left" ? "-50%" : "0%" }}
                transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
                className="flex gap-4 sm:gap-5 pr-4 sm:pr-5 flex-nowrap"
            >
                {[...items, ...items].map((skill, idx) => {
                    const IconComponent = skill.icon;
                    return (
                        <div
                            key={idx}
                            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full border border-gray-300/80 dark:border-gray-800 bg-white/70 dark:bg-gray-900/60 backdrop-blur-md shadow-md hover:border-red-500 hover:shadow-[0_0_20px_rgba(220,38,38,0.35)] transition-all duration-300 hover:-translate-y-1 cursor-default whitespace-nowrap group"
                        >
                            <IconComponent className={`text-2xl sm:text-3xl transition-transform duration-300 group-hover:scale-125 ${skill.color}`} />
                            <span className="text-sm sm:text-base font-semibold dark:text-gray-200 text-gray-800">
                                {skill.name}
                            </span>
                        </div>
                    );
                })}
            </motion.div>
        </div>
    );

    return (
        <section id="skills" className="min-h-screen flex items-center py-20 relative overflow-hidden">
            <div className="max-w-6xl mx-auto w-full relative z-10">
                <div className="text-center mb-14 px-4" data-aos="fade-up">
                    {/* Expertise Badge */}
                    <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-red-950/50 border border-red-500/30 mb-4">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                        <span className="text-sm sm:text-base font-medium dark:text-gray-200 text-red-700">
                            Expertise
                        </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold dark:text-white text-gray-900">
                        My <span className="text-red-600 dark:text-red-400">Skills</span>
                    </h2>
                    <p className="mt-4 text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                        My technical stack for full-stack development, cloud, and DevOps.
                    </p>
                </div>

                <div className="space-y-4">
                    <MarqueeRow items={row1} direction="left" />
                    <MarqueeRow items={row2} direction="right" />
                </div>
            </div>
        </section>
    );
};

export default Skills;