// import React, { useState, useEffect } from "react";
// import { Mail, Download as DownloadIcon } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";
// import hero from "../hero.png";
// import CV from "../CV.pdf";

// const Hero = () => {
//     const roles = ["Software Engineer", "Frontend Developer", "Backend Developer"];
//     const [roleIndex, setRoleIndex] = useState(0);

//     useEffect(() => {
//         const interval = setInterval(() => {
//             setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
//         }, 2500);

//         return () => clearInterval(interval);
//     }, []);

//     return (
//         <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
//             <div className="container mx-auto px-4 sm:px-8 lg:px-14 py-22 lg:py-12 lg:-mt-14 relative z-10">
//                 <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">

//                     {/* Image Section */}
//                     <div className="lg:w-2/5 w-full flex justify-center" data-aos="fade-right">
//                         <div className="relative group">
//                             {/* Background Glow */}
//                             <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-red-800 rounded-full filter blur-2xl opacity-40 group-hover:opacity-70 transition duration-500"></div>

//                             {/* Image Container */}
//                             <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
//                                 <img
//                                     src={hero}
//                                     alt="Hero"
//                                     className="w-full h-full object-cover rounded-full relative z-10 transition-transform duration-500 group-hover:scale-105"
//                                 />
//                                 <div className="absolute inset-0 border-2 border-red-500/30 rounded-full scale-110 group-hover:scale-125 transition-transform duration-500"></div>
//                                 <div className="absolute inset-0 border-2 border-red-500/30 rounded-full scale-125 group-hover:scale-150 transition-transform duration-500"></div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Content Section */}
//                     <div className="lg:w-3/5 w-full flex flex-col items-center lg:items-start text-center lg:text-left">
//                         <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-5">
//                             <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
//                             <span className="text-sm font-medium dark:text-red-300 text-gray-700">
//                                 Available for work
//                             </span>
//                         </div>

//                         <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-3 dark:text-white text-gray-900">
//                             Hi, I'm <span className="text-red-600 dark:text-red-300">Thilina</span>
//                         </h1>

//                         {/* Animated Rotating Roles */}
//                         <h2 className="text-xl sm:text-2xl font-mono mb-4 dark:text-red-400 text-red-600 flex items-center justify-center lg:justify-start h-8">
//                             <span className="text-gray-400 mr-1">&lt;</span>
//                             <AnimatePresence mode="wait">
//                                 <motion.span
//                                     key={roles[roleIndex]}
//                                     initial={{ opacity: 0, y: 12 }}
//                                     animate={{ opacity: 1, y: 0 }}
//                                     exit={{ opacity: 0, y: -12 }}
//                                     transition={{ duration: 0.35 }}
//                                     className="inline-block"
//                                 >
//                                     {roles[roleIndex]}
//                                 </motion.span>
//                             </AnimatePresence>
//                             <span className="text-gray-400 ml-1">&gt;</span>
//                         </h2>

//                         <p className="mb-6 leading-relaxed max-w-md lg:max-w-lg dark:text-gray-300 text-gray-700">
//                             Passionate Software Engineer specializing in full-stack development—crafting responsive user interfaces and scalable backend architectures with clean, modern code.
//                         </p>

//                         {/* Stats */}
//                         <div className="flex gap-8 mb-7">
//                             {[
//                                 { number: '1+', label: "Years Experience" },
//                                 { number: '15+', label: "Projects Done" },
//                                 { number: '10+', label: "Happy Clients" },
//                             ].map((stat, index) => (
//                                 <div key={index} className="text-center">
//                                     <div className="text-2xl font-bold dark:text-white text-gray-800">
//                                         {stat.number}
//                                     </div>
//                                     <div className="text-xs dark:text-gray-400 text-gray-600">
//                                         {stat.label}
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>

//                         {/* Action Buttons */}
//                         <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
//                             <a href={CV} download className="w-full sm:w-auto">
//                                 <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full text-white font-semibold bg-gradient-to-r from-red-600 to-red-800 hover:shadow-[0_0_40px_rgba(220,38,38,0.7)] transition-all duration-300 transform hover:scale-105">
//                                     <DownloadIcon size={18} />
//                                     Download CV
//                                 </button>
//                             </a>

//                             <a href="#contact" className="w-full sm:w-auto">
//                                 <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full border-2 dark:border-red-500 border-red-600 dark:text-white text-gray-800 hover:text-white dark:hover:text-white font-semibold dark:hover:bg-red-500 hover:bg-red-600 hover:shadow-[0_0_40px_rgba(220,38,38,0.7)] transition-all duration-300 transform hover:scale-105">
//                                     <Mail size={18} />
//                                     Hire Me
//                                 </button>
//                             </a>
//                         </div>
//                     </div>

//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Hero;

import React, { useState, useEffect } from "react";
import { Mail, Download as DownloadIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import hero from "../hero.png";
import CV from "../CV.pdf";

const Hero = () => {
    const roles = ["Software Engineer", "Frontend Developer", "Backend Developer"];
    const [roleIndex, setRoleIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
        }, 2500);

        return () => clearInterval(interval);
    }, []);

    return (
        <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
            <div className="container mx-auto px-4 sm:px-8 lg:px-14 py-22 lg:py-12 lg:-mt-14 relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">

                    {/* Image Section */}
                    <div className="lg:w-2/5 w-full flex justify-center" data-aos="fade-right">
                        <div className="relative group">
                            {/* Background Glow */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-red-800 rounded-full filter blur-2xl opacity-40 group-hover:opacity-70 transition duration-500"></div>

                            {/* Image Container */}
                            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 aspect-square">
                                <img
                                    src={hero}
                                    alt="Hero"
                                    className="w-full h-full aspect-square object-cover object-top rounded-full border-2 border-red-500/40 relative z-10 transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 border-2 border-red-500/30 rounded-full scale-110 group-hover:scale-125 transition-transform duration-500"></div>
                                <div className="absolute inset-0 border-2 border-red-500/30 rounded-full scale-125 group-hover:scale-150 transition-transform duration-500"></div>
                            </div>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="lg:w-3/5 w-full flex flex-col items-center lg:items-start text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-5">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-sm font-medium dark:text-red-300 text-gray-700">
                                Available for work
                            </span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-3 dark:text-white text-gray-900">
                            Hi, I'm <span className="text-red-600 dark:text-red-300">Thilina</span>
                        </h1>

                        {/* Animated Rotating Roles */}
                        <h2 className="text-xl sm:text-2xl font-mono mb-4 dark:text-red-400 text-red-600 flex items-center justify-center lg:justify-start h-8">
                            <span className="text-gray-400 mr-1">&lt;</span>
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={roles[roleIndex]}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -12 }}
                                    transition={{ duration: 0.35 }}
                                    className="inline-block"
                                >
                                    {roles[roleIndex]}
                                </motion.span>
                            </AnimatePresence>
                            <span className="text-gray-400 ml-1">&gt;</span>
                        </h2>

                        <p className="mb-6 leading-relaxed max-w-md lg:max-w-lg dark:text-gray-300 text-gray-700">
                            Passionate Software Engineer specializing in full-stack development—crafting responsive user interfaces and scalable backend architectures with clean, modern code.
                        </p>

                        {/* Stats */}
                        <div className="flex gap-8 mb-7">
                            {[
                                { number: '1+', label: "Years Experience" },
                                { number: '15+', label: "Projects Done" },
                                { number: '10+', label: "Happy Clients" },
                            ].map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-2xl font-bold dark:text-white text-gray-800">
                                        {stat.number}
                                    </div>
                                    <div className="text-xs dark:text-gray-400 text-gray-600">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                            <a href={CV} download className="w-full sm:w-auto">
                                <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full text-white font-semibold bg-gradient-to-r from-red-600 to-red-800 hover:shadow-[0_0_40px_rgba(220,38,38,0.7)] transition-all duration-300 transform hover:scale-105">
                                    <DownloadIcon size={18} />
                                    Download CV
                                </button>
                            </a>

                            <a href="#contact" className="w-full sm:w-auto">
                                <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full border-2 dark:border-red-500 border-red-600 dark:text-white text-gray-800 hover:text-white dark:hover:text-white font-semibold dark:hover:bg-red-500 hover:bg-red-600 hover:shadow-[0_0_40px_rgba(220,38,38,0.7)] transition-all duration-300 transform hover:scale-105">
                                    <Mail size={18} />
                                    Hire Me
                                </button>
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;