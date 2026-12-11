// import React from 'react';
// import { FaFacebook, FaGithub, FaHeart, FaLinkedin } from 'react-icons/fa';

// const Footer = () => {
//     const currentYear = new Date().getFullYear();

//     return (
//         <footer className='border-t border-red-500/20 bg-linear-to-br from-red-100 to-white dark:from-red-950 dark:to-black py-8 text-gray-800 dark:text-gray-200'>
//             <div className='container mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4'>
//                 {/* Left Side: Title */}
//                 <div className='text-center sm:text-left'>
//                     <h3 className='text-xl text-red-600 dark:text-red-400 font-bold'>
//                         Portfolio
//                     </h3>
//                     <p className='text-xs text-gray-600 dark:text-gray-400'>
//                         Software Engineering
//                     </p>
//                 </div>

//                 {/* Middle: Social Icons */}
//                 <div className='flex gap-5'>
//                     <a
//                         href="#"
//                         aria-label="GitHub"
//                         className='hover:text-red-500 transition-colors'
//                     >
//                         <FaGithub size={20} />
//                     </a>
//                     <a
//                         href="#"
//                         aria-label="LinkedIn"
//                         className='hover:text-red-500 transition-colors'
//                     >
//                         <FaLinkedin size={20} />
//                     </a>
//                     <a
//                         href="#"
//                         aria-label="Facebook"
//                         className='hover:text-red-500 transition-colors'
//                     >
//                         <FaFacebook size={20} />
//                     </a>
//                 </div>

//                 {/* Right Side: Copyright */}
//                 <p className='text-xs flex items-center gap-1 text-gray-600 dark:text-gray-400'>
//                     © {currentYear} Made with <FaHeart className='text-red-500' /> by{' '}
//                     <span className='font-semibold text-red-600 dark:text-red-400'>
//                         Thilina Mahesh
//                     </span>
//                 </p>
//             </div>

//             {/* Bottom Floating Navbar එකට යටින් ඉඩ තැබීමට */}
//             <div className='h-24'></div>
//         </footer>
//     );
// };

// export default Footer;

import React from 'react';
import { FaGithub, FaHeart, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const socialLinks = {
        github: "https://github.com/Thilina929",
        linkedin: "https://www.linkedin.com/in/thilina-mahesh-a4b730265",
        whatsapp: "https://wa.me/94766474615"
    };

    return (
        <footer className='border-t border-red-500/20 bg-linear-to-br from-red-100 to-white dark:from-red-950 dark:to-black py-8 text-gray-800 dark:text-gray-200'>
            <div className='container mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4'>
                {/* Left Side: Title */}
                <div className='text-center sm:text-left'>
                    <h3 className='text-xl text-red-600 dark:text-red-400 font-bold'>
                        Portfolio
                    </h3>
                    <p className='text-xs text-gray-600 dark:text-gray-400'>
                        Software Engineering
                    </p>
                </div>

                {/* Middle: Social Icons */}
                <div className='flex gap-5'>
                    <a
                        href={socialLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        //className='hover:text-red-500 transition-colors'
                        className='hover:text-[#181717] dark:hover:text-white active:text-[#181717] dark:active:text-white hover:scale-110 active:scale-95 transition-all'
                    >
                        <FaGithub size={26} />
                    </a>
                    <a
                        href={socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        //className='hover:text-red-500 transition-colors'
                        className='hover:text-[#0A66C2] active:text-[#0A66C2] hover:scale-110 active:scale-95 transition-all'
                    >
                        <FaLinkedin size={26} />
                    </a>
                    <a
                        href={socialLinks.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp"
                        //className='hover:text-red-500 transition-colors'
                        className='hover:text-[#25D366] active:text-[#25D366] hover:scale-110 active:scale-95 transition-all'
                    >
                        <FaWhatsapp size={26} />
                    </a>
                </div>

                {/* Right Side: Copyright */}
                <p className='text-xs flex items-center gap-1 text-gray-600 dark:text-gray-400'>
                    © {currentYear} Made with <FaHeart className='text-red-500' /> by{' '}
                    <span className='font-semibold text-red-600 dark:text-red-400'>
                        Thilina Mahesh
                    </span>
                </p>
            </div>

            {/* Bottom Floating Navbar එකට යටින් ඉඩ තැබීමට */}
            <div className='h-24'></div>
        </footer>
    );
};

export default Footer;