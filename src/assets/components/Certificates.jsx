// import React from 'react';
// import { motion } from 'framer-motion';
// import certificateImg from '../certificate.png';
// import { Award, Calendar, ExternalLink } from 'lucide-react';

// const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//         opacity: 1,
//         transition: {
//             staggerChildren: 0.1
//         }
//     }
// };

// const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//         opacity: 1,
//         y: 0,
//         transition: {
//             duration: 0.5
//         }
//     }
// };

// const Certificates = () => {
//     const certificates = [
//         {
//             id: 1,
//             title: 'Frontend Development',
//             issuer: 'Meta',
//             date: '2025',
//             credentialUrl: '#'
//         },
//         {
//             id: 2,
//             title: 'Frontend Development',
//             issuer: 'Meta',
//             date: '2025',
//             credentialUrl: '#'
//         },
//         {
//             id: 3,
//             title: 'Frontend Development',
//             issuer: 'Meta',
//             date: '2026',
//             credentialUrl: '#'
//         },
//         {
//             id: 4,
//             title: 'Frontend Development',
//             issuer: 'Meta',
//             date: '2027',
//             credentialUrl: '#'
//         },
//     ];

//     return (
//         <section id='certificates' className='min-h-screen flex items-center relative overflow-hidden py-20'>
//             <div className='container mx-auto px-4 sm:px-8 lg:px-14'>
//                 <div className='flex flex-col lg:flex-row items-center gap-12 lg:gap-16'>

//                     {/* Left Side: Circular Image */}
//                     <div
//                         className='lg:w-2/5 w-full flex justify-center'
//                         data-aos='fade-right'
//                     >
//                         <div className='relative group'>
//                             <div className='absolute inset-0 bg-linear-to-r from-red-600 to-red-800 rounded-full filter blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500'></div>
//                             <div className='relative w-64 h-64 sm:w-80 sm:h-80 lg:w-80 lg:h-80'>
//                                 <img
//                                     src={certificateImg}
//                                     alt="Certificates"
//                                     className='w-full h-full object-cover rounded-full relative z-10 transform group-hover:scale-105 transition-transform duration-500'
//                                 />
//                                 <div className="absolute inset-0 border-2 border-red-500/30 rounded-full scale-110 group-hover:scale-125 transition-transform duration-500"></div>
//                                 <div className="absolute inset-0 border-2 border-red-500/30 rounded-full scale-125 group-hover:scale-150 transition-transform duration-500"></div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Right Side: Certificates List */}
//                     <div className='lg:w-3/5 w-full' data-aos='fade-left'>
//                         <div className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-5'>
//                             <span className='w-2 h-2 rounded-full bg-red-500 animate-pulse'></span>
//                             <span className='text-sm font-medium dark:text-gray-300 text-gray-700'>Certifications</span>
//                         </div>
//                         <h2 className='text-3xl sm:text-4xl lg:text-5xl mb-6 font-bold dark:text-white text-gray-900'>
//                             My <span className='text-red-500 dark:text-red-400'>Certificates</span>
//                         </h2>

//                         <motion.div
//                             variants={containerVariants}
//                             initial='hidden'
//                             whileInView='visible'
//                             viewport={{ once: true, margin: '-100px' }}
//                             className='grid grid-cols-1 border-t border-b border-gray-200/50 dark:border-zinc-800/50 w-full'
//                         >
//                             {certificates.map((cert, index) => (
//                                 <motion.div
//                                     key={cert.id}
//                                     variants={itemVariants}
//                                     className={`p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group relative transition-colors duration-300 hover:bg-red-500/5 dark:hover:bg-red-500/10 ${
//                                         index < certificates.length - 1 ? 'border-b' : ''
//                                     } border-gray-200/50 dark:border-zinc-800/50`}
//                                 >
//                                     <div className='flex items-start gap-3'>
//                                         <div className='p-2 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 group-hover:scale-110 transition-transform duration-300 shrink-0'>
//                                             <Award size={20} />
//                                         </div>
//                                         <div>
//                                             <h3 className='font-bold text-base text-gray-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors'>
//                                                 {cert.title}
//                                             </h3>
//                                             <span className='text-sm font-medium text-gray-600 dark:text-zinc-400 block mt-0.5'>
//                                                 {cert.issuer}
//                                             </span>
//                                         </div>
//                                     </div>

//                                     <div className='flex items-center justify-between sm:flex-col sm:items-end gap-1.5 shrink-0 max-sm:pt-2 max-sm:border-t max-sm:border-gray-100/50 max-sm:dark:border-zinc-800/30'>
//                                         <div className='flex items-center gap-1.5 text-xs font-mono text-gray-500 dark:text-zinc-400'>
//                                             <Calendar size={13} />
//                                             <span>{cert.date}</span>
//                                         </div>
//                                         <a
//                                             href={cert.credentialUrl}
//                                             target='_blank'
//                                             rel='noopener noreferrer'
//                                             className='inline-flex items-center gap-1 text-xs font-semibold text-green-600 dark:text-green-400 hover:underline'
//                                         >
//                                             Verify <ExternalLink size={11} />
//                                         </a>
//                                     </div>
//                                 </motion.div>
//                             ))}
//                         </motion.div>
//                     </div>

//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Certificates;
//..................................


import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import certificateImg from '../certificate.png';
import { Award, Calendar, ExternalLink, ChevronUp, ChevronDown } from 'lucide-react';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5
        }
    }
};

const Certificates = () => {
    const listRef = useRef(null);

    const certificates = [
        {
            id: 1,
            title: 'Enterprise Software Application Development by Java',
            issuer: 'IDET (Pvt.) Ltd. (5-Month Diplomatic Course)',
            date: '2024',
            credentialUrl: '/certificates/idet-java.jpg'
        },
        {
            id: 2,
            title: 'Python for Beginners',
            issuer: 'University of Moratuwa (CODL) • Code: FLBoHvb27z',
            date: '2024',
            credentialUrl: '/certificates/uom-python.pdf'
        },
        {
            id: 3,
            title: 'Getting Started with Docker',
            issuer: 'Simplilearn SkillUP • Code: 10584686',
            date: '2026',
            credentialUrl: '/certificates/simplilearn-docker.pdf'
        },
        {
            id: 4,
            title: 'Machine Learning Using Python',
            issuer: 'Simplilearn SkillUP • Code: 10584807',
            date: '2026',
            credentialUrl: '/certificates/simplilearn-ml.pdf'
        },
        {
            id: 5,
            title: 'Introduction to Data Analytics',
            issuer: 'Simplilearn SkillUP • Code: 10571189',
            date: '2026',
            credentialUrl: '/certificates/simplilearn-data.pdf'
        },
        {
            id: 6,
            title: 'JavaScript for Beginners',
            issuer: 'Simplilearn SkillUP • Code: 10567137',
            date: '2026',
            credentialUrl: '/certificates/simplilearn-js.pdf'
        },
        {
            id: 7,
            title: 'Power BI for Beginners',
            issuer: 'Simplilearn & Microsoft • Code: 10567020',
            date: '2026',
            credentialUrl: '/certificates/simplilearn-powerbi.jpg'
        },
        {
            id: 8,
            title: 'Introduction to Artificial Intelligence',
            issuer: 'Simplilearn SkillUP • Code: 10563374',
            date: '2026',
            credentialUrl: '/certificates/simplilearn-ai.pdf'
        },
        {
            id: 9,
            title: 'ReactJS for Beginners',
            issuer: 'Simplilearn SkillUP • Code: 10561562',
            date: '2026',
            credentialUrl: '/certificates/simplilearn-react.pdf'
        },
    ];

    const handleScroll = (direction) => {
        if (listRef.current) {
            const scrollAmount = 180;
            listRef.current.scrollBy({
                top: direction === 'up' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const openCertificateWindow = (url) => {
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
        // <section id='certificates' className='min-h-screen flex items-center relative overflow-hidden py-20'>
        <section id='certifications' className='min-h-screen flex items-center relative overflow-hidden py-20'>
            <div className='container mx-auto px-4 sm:px-8 lg:px-14'>
                <div className='flex flex-col lg:flex-row items-center gap-12 lg:gap-16'>
                    
                    {/* Left Side: Circular Image (Exact Original Design) */}
                    <div
                        className='lg:w-2/5 w-full flex justify-center'
                        data-aos='fade-right'
                    >
                        <div className='relative group'>
                            <div className='absolute inset-0 bg-linear-to-r from-red-600 to-red-800 rounded-full filter blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500'></div>
                            <div className='relative w-64 h-64 sm:w-80 sm:h-80 lg:w-80 lg:h-80'>
                                <img
                                    src={certificateImg}
                                    alt="Certificates"
                                    className='w-full h-full object-cover rounded-full relative z-10 transform group-hover:scale-105 transition-transform duration-500'
                                />
                                <div className="absolute inset-0 border-2 border-red-500/30 rounded-full scale-110 group-hover:scale-125 transition-transform duration-500"></div>
                                <div className="absolute inset-0 border-2 border-red-500/30 rounded-full scale-125 group-hover:scale-150 transition-transform duration-500"></div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Certificates List with Circular Up/Down Buttons */}
                    <div className='lg:w-3/5 w-full' data-aos='fade-left'>
                        <div className='flex flex-wrap items-end justify-between gap-4 mb-6'>
                            <div>
                                <div className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 mb-5'>
                                    <span className='w-2 h-2 rounded-full bg-red-500 animate-pulse'></span>
                                    <span className='text-sm font-medium dark:text-gray-300 text-gray-700'>Certifications</span>
                                </div>
                                <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold dark:text-white text-gray-900'>
                                    My <span className='text-red-500 dark:text-red-400'>Certificates</span>
                                </h2>
                            </div>

                            {/* Circular Up & Down Scroll Buttons */}
                            <div className='flex items-center gap-3'>
                                <button
                                    onClick={() => handleScroll('up')}
                                    aria-label='Scroll Up'
                                    className='w-11 h-11 rounded-full border-2 border-gray-400/70 dark:border-white/80 flex items-center justify-center text-gray-800 dark:text-white bg-transparent hover:bg-white/10 hover:border-red-500 hover:text-red-500 dark:hover:text-red-400 transition-all duration-300 active:scale-95 cursor-pointer'
                                >
                                    <ChevronUp size={22} strokeWidth={2.2} />
                                </button>
                                <button
                                    onClick={() => handleScroll('down')}
                                    aria-label='Scroll Down'
                                    className='w-11 h-11 rounded-full border-2 border-gray-400/70 dark:border-white/80 flex items-center justify-center text-gray-800 dark:text-white bg-transparent hover:bg-white/10 hover:border-red-500 hover:text-red-500 dark:hover:text-red-400 transition-all duration-300 active:scale-95 cursor-pointer'
                                >
                                    <ChevronDown size={22} strokeWidth={2.2} />
                                </button>
                            </div>
                        </div>

                        <motion.div
                            ref={listRef}
                            variants={containerVariants}
                            initial='hidden'
                            whileInView='visible'
                            viewport={{ once: true, margin: '-100px' }}
                            className='grid grid-cols-1 border-t border-b border-gray-200/50 dark:border-zinc-800/50 w-full max-h-[340px] overflow-y-auto scroll-smooth [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-red-500/30 [&::-webkit-scrollbar-thumb]:rounded-full'
                        >
                            {certificates.map((cert, index) => (
                                <motion.div
                                    key={cert.id}
                                    variants={itemVariants}
                                    onClick={() => openCertificateWindow(cert.credentialUrl)}
                                    className={`p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group relative transition-colors duration-300 cursor-pointer hover:bg-red-500/5 dark:hover:bg-red-500/10 ${
                                        index < certificates.length - 1 ? 'border-b' : ''
                                    } border-gray-200/50 dark:border-zinc-800/50`}
                                >
                                    <div className='flex items-start gap-3'>
                                        <div className='p-2 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400 group-hover:scale-110 transition-transform duration-300 shrink-0'>
                                            <Award size={20} />
                                        </div>
                                        <div>
                                            <h3 className='font-bold text-base text-gray-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors'>
                                                {cert.title}
                                            </h3>
                                            <span className='text-sm font-medium text-gray-600 dark:text-zinc-400 block mt-0.5'>
                                                {cert.issuer}
                                            </span>
                                        </div>
                                    </div>

                                    <div className='flex items-center justify-between sm:flex-col sm:items-end gap-1.5 shrink-0 max-sm:pt-2 max-sm:border-t max-sm:border-gray-100/50 max-sm:dark:border-zinc-800/30'>
                                        <div className='flex items-center gap-1.5 text-xs font-mono text-gray-500 dark:text-zinc-400'>
                                            <Calendar size={13} />
                                            <span>{cert.date}</span>
                                        </div>
                                        <a
                                            href={cert.credentialUrl}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            onClick={(e) => e.stopPropagation()}
                                            className='inline-flex items-center gap-1 text-xs font-semibold text-green-600 dark:text-green-400 hover:underline'
                                        >
                                            Verify <ExternalLink size={11} />
                                        </a>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Certificates;