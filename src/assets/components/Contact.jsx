// import React from 'react';
// import contactImg from "../Contact.png";
// import { Send } from 'lucide-react';

// const Contact = () => {
//     return (
//         <section id='contact' className='py-20 relative overflow-hidden'>
//             <div className='container mx-auto px-6 max-w-6xl relative z-10'>
//                 {/* Heading */}
//                 <div
//                     className='text-center mb-12'
//                     data-aos='fade-up'
//                 >
//                     <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 dark:text-white text-gray-900'>
//                         Get In <span className='text-red-500 dark:text-red-400'>Touch</span>
//                     </h2>
//                 </div>

//                 <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
//                     {/* Left Side: Contact Form */}
//                     <form
//                         onSubmit={(e) => e.preventDefault()}
//                         className='flex flex-col gap-5 dark:bg-zinc-900/30 bg-white/50 p-8 sm:p-10 rounded-3xl border dark:border-zinc-800 border-gray-100 backdrop-blur-sm w-full max-w-xl mx-auto lg:mx-0 order-2 lg:order-1'
//                         data-aos='fade-right'
//                     >
//                         <input
//                             type="text"
//                             placeholder='Name'
//                             required
//                             className='w-full px-5 py-4 rounded-xl border outline-hidden text-base transition-all dark:border-zinc-800 border-gray-200 dark:bg-zinc-900/60 bg-white dark:text-white text-gray-800 focus:border-red-500 dark:focus:border-red-400'
//                         />
//                         <input
//                             type="email"
//                             placeholder='Email'
//                             required
//                             className='w-full px-5 py-4 rounded-xl border outline-hidden text-base transition-all dark:border-zinc-800 border-gray-200 dark:bg-zinc-900/60 bg-white dark:text-white text-gray-800 focus:border-red-500 dark:focus:border-red-400'
//                             data-aos='fade-up'
//                             data-aos-delay='200'
//                         />
//                         <textarea
//                             rows="5"
//                             placeholder='Message'
//                             required
//                             className='w-full px-5 py-4 rounded-xl border outline-hidden text-base transition-all dark:border-zinc-800 border-gray-200 dark:bg-zinc-900/60 bg-white dark:text-white text-gray-800 focus:border-red-500 dark:focus:border-red-400'
//                             data-aos='fade-up'
//                             data-aos-delay='300'
//                         />
//                         <button
//                             type='submit'
//                             className='inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white font-medium text-base bg-red-600 hover:bg-red-700 active:scale-95 transition-all cursor-pointer w-full sm:w-fit'
//                             data-aos='fade-up'
//                             data-aos-delay='300'
//                         >
//                             <Send size={18} />
//                             Send Message
//                         </button>
//                     </form>

//                     {/* Right Side: Contact Image */}
//                     <div
//                         className='flex justify-center w-full relative order-1 lg:order-2'
//                         data-aos='fade-left'
//                     >
//                         <div className='absolute inset-0 flex items-center justify-center pointer-events-none'>
//                             <div className='w-72 h-80 rounded-full bg-red-400/65 dark:bg-red-500/40 blur-3xl scale-110' />
//                         </div>

//                         <img
//                             src={contactImg}
//                             alt="Contact"
//                             className='w-80 sm:w-96 h-auto object-cover rounded-3xl relative z-10'
//                         />
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Contact;


import React, { useState } from 'react';
import contactImg from "../Contact.png";
import { Send } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState(''); // '' | 'sending' | 'success' | 'error'

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json'
                },
                body: JSON.stringify({
                    access_key: '9aa87617-99b9-4b01-984f-503e4d5ffd27',
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    subject: `New Portfolio Message from ${formData.name}`,
                    from_name: 'Thilina Portfolio'
                })
            });

            const result = await response.json();

            if (result.success) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setStatus(''), 5000);
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
        }
    };

    return (
        <section id='contact' className='py-20 relative overflow-hidden'>
            <div className='container mx-auto px-6 max-w-6xl relative z-10'>
                {/* Heading */}
                <div
                    className='text-center mb-12'
                    data-aos='fade-up'
                >
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 dark:text-white text-gray-900'>
                        Get In <span className='text-red-500 dark:text-red-400'>Touch</span>
                    </h2>
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
                    {/* Left Side: Contact Form */}
                    <form
                        onSubmit={handleSubmit}
                        className='flex flex-col gap-5 dark:bg-zinc-900/30 bg-white/50 p-8 sm:p-10 rounded-3xl border dark:border-zinc-800 border-gray-100 backdrop-blur-sm w-full max-w-xl mx-auto lg:mx-0 order-2 lg:order-1'
                        data-aos='fade-right'
                    >
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder='Name'
                            required
                            className='w-full px-5 py-4 rounded-xl border outline-hidden text-base transition-all dark:border-zinc-800 border-gray-200 dark:bg-zinc-900/60 bg-white dark:text-white text-gray-800 focus:border-red-500 dark:focus:border-red-400'
                        />
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder='Email'
                            required
                            className='w-full px-5 py-4 rounded-xl border outline-hidden text-base transition-all dark:border-zinc-800 border-gray-200 dark:bg-zinc-900/60 bg-white dark:text-white text-gray-800 focus:border-red-500 dark:focus:border-red-400'
                            data-aos='fade-up'
                            data-aos-delay='200'
                        />
                        <textarea
                            rows="5"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder='Message'
                            required
                            className='w-full px-5 py-4 rounded-xl border outline-hidden text-base transition-all dark:border-zinc-800 border-gray-200 dark:bg-zinc-900/60 bg-white dark:text-white text-gray-800 focus:border-red-500 dark:focus:border-red-400'
                            data-aos='fade-up'
                            data-aos-delay='300'
                        />
                        <button
                            type='submit'
                            disabled={status === 'sending'}
                            className='inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white font-medium text-base bg-red-600 hover:bg-red-700 active:scale-95 transition-all cursor-pointer w-full sm:w-fit disabled:opacity-60'
                            data-aos='fade-up'
                            data-aos-delay='300'
                        >
                            <Send size={18} />
                            {status === 'sending' ? 'Sending...' : 'Send Message'}
                        </button>

                        {status === 'success' && (
                            <p className='text-sm font-medium text-green-500'>
                                Message sent successfully!
                            </p>
                        )}
                        {status === 'error' && (
                            <p className='text-sm font-medium text-red-500'>
                                Failed to send message. Please try again.
                            </p>
                        )}
                    </form>

                    {/* Right Side: Contact Image */}
                    <div
                        className='flex justify-center w-full relative order-1 lg:order-2'
                        data-aos='fade-left'
                    >
                        <div className='absolute inset-0 flex items-center justify-center pointer-events-none'>
                            <div className='w-72 h-80 rounded-full bg-red-400/65 dark:bg-red-500/40 blur-3xl scale-110' />
                        </div>

                        <img
                            src={contactImg}
                            alt="Contact"
                            className='w-80 sm:w-96 h-auto object-cover rounded-3xl relative z-10'
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;