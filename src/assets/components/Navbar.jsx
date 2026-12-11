// import React, { useState } from "react";
// import {
//     FaHome,
//     FaUser,
//     FaCode,
//     FaCertificate,
//     FaProjectDiagram,
//     FaEnvelope
// } from "react-icons/fa";
// import { motion } from "framer-motion";
// import { Moon, Sun } from "lucide-react";

// const Navbar = ({ darkMode, toggleDarkMode }) => {
//     const [activeTab, setActiveTab] = useState("Home");

//     const navLinks = [
//         { name: "Home", link: "#home", icon: FaHome },
//         { name: "About", link: "#about", icon: FaUser },
//         { name: "Skills", link: "#skills", icon: FaCode },
//         { name: "Certifications", link: "#certifications", icon: FaCertificate },
//         { name: "Projects", link: "#projects", icon: FaProjectDiagram },
//         { name: "Contact", link: "#contact", icon: FaEnvelope },
//     ];

//     return (
//         <div className="fixed z-50 bottom-0 left-0 right-0 flex justify-center">
//             <motion.nav
//                 initial={{ y: 100 }}
//                 animate={{ y: 0 }}
//                 transition={{ duration: 0.5 }}
//                 className="relative w-[95%] max-w-4xl mb-4"
//             >
//                 <div className="relative bg-gradient-to-r from-red-600 to-red-800 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 px-3 py-2">
//                     {/* Dark Mode Toggle Button */}
//                     <div className="absolute -top-5 right-3">
//                         <motion.button
//                             whileHover={{ scale: 1.1 }}
//                             whileTap={{ scale: 0.9 }}
//                             onClick={toggleDarkMode}
//                             className="p-2 rounded-full bg-gray-900 dark:bg-gray-100 transition-colors backdrop-blur-sm"
//                         >
//                             {darkMode ? (
//                                 <Sun className="w-4 lg:w-5 h-4 lg:h-5 text-black" />
//                             ) : (
//                                 <Moon className="w-4 lg:w-5 h-4 lg:h-5 text-white" />
//                             )}
//                         </motion.button>
//                     </div>

//                     {/* Navigation Items */}
//                     <div className="flex items-center justify-around gap-1">
//                         {navLinks.map((item) => {
//                             const Icon = item.icon;
//                             const isActive = activeTab === item.name;

//                             return (
//                                 <motion.a
//                                     key={item.name}
//                                     href={item.link}
//                                     onClick={() => setActiveTab(item.name)}
//                                     whileHover={{ scale: 1.1 }}
//                                     whileTap={{ scale: 0.9 }}
//                                     className="flex flex-col items-center gap-0.5 py-1.5 px-2 relative group flex-1"
//                                 >
//                                     {isActive && (
//                                         <motion.div
//                                             layoutId="activeTab"
//                                             className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-1 bg-white rounded-full"
//                                             transition={{ duration: 0.3 }}
//                                         />
//                                     )}

//                                     <Icon className={`w-5 h-5 transition-all duration-300 ${isActive ? "text-white" : "text-white/70 group-hover:text-white"}`} />

//                                     <span className={`text-[10px] transition-all duration-300 ${isActive ? "text-white" : "text-white/60 group-hover:text-white"}`}>
//                                         {item.name}
//                                     </span>
//                                 </motion.a>
//                             );
//                         })}
//                     </div>
//                 </div>
//             </motion.nav>
//         </div>
//     );
// };

// export default Navbar;

//......................................................

// import React, { useState, useEffect } from "react";
// import {
//     FaHome,
//     FaUser,
//     FaCode,
//     FaCertificate,
//     FaProjectDiagram,
//     FaEnvelope
// } from "react-icons/fa";
// import { motion } from "framer-motion";
// import { Moon, Sun } from "lucide-react";

// const Navbar = ({ darkMode, toggleDarkMode }) => {
//     const [activeTab, setActiveTab] = useState("Home");

//     const navLinks = [
//         { name: "Home", link: "#home", id: "home", icon: FaHome },
//         { name: "About", link: "#about", id: "about", icon: FaUser },
//         { name: "Skills", link: "#skills", id: "skills", icon: FaCode },
//         { name: "Certifications", link: "#certifications", id: "certifications", icon: FaCertificate },
//         { name: "Projects", link: "#projects", id: "projects", icon: FaProjectDiagram },
//         { name: "Contact", link: "#contact", id: "contact", icon: FaEnvelope },
//     ];

//     useEffect(() => {
//         const handleScroll = () => {
//             const scrollPosition = window.scrollY + window.innerHeight / 3;

//             for (let i = navLinks.length - 1; i >= 0; i--) {
//                 const section = document.getElementById(navLinks[i].id);
//                 if (section && section.offsetTop <= scrollPosition) {
//                     setActiveTab(navLinks[i].name);
//                     break;
//                 }
//             }

//             // පිටුවේ අන්තිමටම (bottom) scroll කළ විට Contact select වීමට
//             if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50) {
//                 setActiveTab("Contact");
//             }
//         };

//         window.addEventListener("scroll", handleScroll, { passive: true });
//         handleScroll(); // ආරම්භයේදීම නිවැරදි section එක check කිරීමට

//         return () => window.removeEventListener("scroll", handleScroll);
//     }, []);

//     return (
//         <div className="fixed z-50 bottom-0 left-0 right-0 flex justify-center">
//             <motion.nav
//                 initial={{ y: 100 }}
//                 animate={{ y: 0 }}
//                 transition={{ duration: 0.5 }}
//                 className="relative w-[95%] max-w-4xl mb-4"
//             >
//                 <div className="relative bg-gradient-to-r from-red-600 to-red-800 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 px-3 py-2">
//                     {/* Dark Mode Toggle Button */}
//                     <div className="absolute -top-5 right-3">
//                         <motion.button
//                             whileHover={{ scale: 1.1 }}
//                             whileTap={{ scale: 0.9 }}
//                             onClick={toggleDarkMode}
//                             className="p-2 rounded-full bg-gray-900 dark:bg-gray-100 transition-colors backdrop-blur-sm"
//                         >
//                             {darkMode ? (
//                                 <Sun className="w-4 lg:w-5 h-4 lg:h-5 text-black" />
//                             ) : (
//                                 <Moon className="w-4 lg:w-5 h-4 lg:h-5 text-white" />
//                             )}
//                         </motion.button>
//                     </div>

//                     {/* Navigation Items */}
//                     <div className="flex items-center justify-around gap-1">
//                         {navLinks.map((item) => {
//                             const Icon = item.icon;
//                             const isActive = activeTab === item.name;

//                             return (
//                                 <motion.a
//                                     key={item.name}
//                                     href={item.link}
//                                     onClick={() => setActiveTab(item.name)}
//                                     whileHover={{ scale: 1.1 }}
//                                     whileTap={{ scale: 0.9 }}
//                                     className="flex flex-col items-center gap-0.5 py-1.5 px-2 relative group flex-1"
//                                 >
//                                     {isActive && (
//                                         <motion.div
//                                             layoutId="activeTab"
//                                             className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-1 bg-white rounded-full"
//                                             transition={{ duration: 0.3 }}
//                                         />
//                                     )}

//                                     <Icon className={`w-5 h-5 transition-all duration-300 ${isActive ? "text-white" : "text-white/70 group-hover:text-white"}`} />

//                                     <span className={`text-[10px] transition-all duration-300 ${isActive ? "text-white" : "text-white/60 group-hover:text-white"}`}>
//                                         {item.name}
//                                     </span>
//                                 </motion.a>
//                             );
//                         })}
//                     </div>
//                 </div>
//             </motion.nav>
//         </div>
//     );
// };

// export default Navbar;

//.........................................................

import React, { useState, useEffect } from "react";
import {
    FaHome,
    FaUser,
    FaCode,
    FaCertificate,
    FaProjectDiagram,
    FaEnvelope
} from "react-icons/fa";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

const Navbar = ({ darkMode, toggleDarkMode }) => {
    const [activeTab, setActiveTab] = useState("Home");

    const navLinks = [
        { name: "Home", link: "#home", icon: FaHome },
        { name: "About", link: "#about", icon: FaUser },
        { name: "Skills", link: "#skills", icon: FaCode },
        { name: "Certifications", link: "#certifications", icon: FaCertificate },
        { name: "Projects", link: "#projects", icon: FaProjectDiagram },
        { name: "Contact", link: "#contact", icon: FaEnvelope },
    ];

    useEffect(() => {
        const handleScroll = () => {
            const sections = document.querySelectorAll("#main-sections > section");
            const viewportCenter = window.innerHeight / 2;

            sections.forEach((section, index) => {
                if (navLinks[index]) {
                    const rect = section.getBoundingClientRect();
                    if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
                        setActiveTab(navLinks[index].name);
                    }
                }
            });

            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50) {
                setActiveTab("Contact");
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="fixed z-50 bottom-0 left-0 right-0 flex justify-center">
            <motion.nav
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative w-[95%] max-w-4xl mb-4"
            >
                <div className="relative bg-gradient-to-r from-red-600 to-red-800 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 px-3 py-2">
                    {/* Dark Mode Toggle Button */}
                    <div className="absolute -top-5 right-3">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={toggleDarkMode}
                            className="p-2 rounded-full bg-gray-900 dark:bg-gray-100 transition-colors backdrop-blur-sm"
                        >
                            {darkMode ? (
                                <Sun className="w-4 lg:w-5 h-4 lg:h-5 text-black" />
                            ) : (
                                <Moon className="w-4 lg:w-5 h-4 lg:h-5 text-white" />
                            )}
                        </motion.button>
                    </div>

                    {/* Navigation Items */}
                    <div className="flex items-center justify-around gap-1">
                        {navLinks.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeTab === item.name;

                            return (
                                <motion.a
                                    key={item.name}
                                    href={item.link}
                                    onClick={() => setActiveTab(item.name)}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="flex flex-col items-center gap-0.5 py-1.5 px-2 relative group flex-1"
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-1 bg-white rounded-full"
                                            transition={{ duration: 0.3 }}
                                        />
                                    )}

                                    <Icon className={`w-5 h-5 transition-all duration-300 ${isActive ? "text-white" : "text-white/70 group-hover:text-white"}`} />

                                    <span className={`text-[10px] transition-all duration-300 ${isActive ? "text-white" : "text-white/60 group-hover:text-white"}`}>
                                        {item.name}
                                    </span>
                                </motion.a>
                            );
                        })}
                    </div>
                </div>
            </motion.nav>
        </div>
    );
};

export default Navbar;