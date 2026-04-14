import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="container mx-auto px-6 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                <div className="space-y-12">
                     <h2 className="text-5xl md:text-8xl font-display font-medium text-white tracking-tighter italic">
                        Let's build <br /> together.
                     </h2>
                     <div className="space-y-6">
                         <div className="group cursor-pointer">
                            <p className="text-[10px] text-zinc-600 uppercase tracking-widest mb-1">Email</p>
                            <a href="mailto:Riyakavathe@gmail.com" className="text-2xl md:text-4xl font-light text-zinc-300 hover:text-white transition-colors">
                                Riyakavathe@gmail.com
                            </a>
                         </div>
                         <div className="group cursor-pointer">
                            <p className="text-[10px] text-zinc-600 uppercase tracking-widest mb-1">Social</p>
                            <div className="flex gap-8 pt-2">
                                {['Github', 'Linkedin', 'Twitter'].map(link => (
                                    <a key={link} href="#" className="text-sm font-medium text-zinc-500 hover:text-white transition-colors">{link}</a>
                                ))}
                            </div>
                         </div>
                     </div>
                </div>

                <div className="space-y-12 bg-zinc-950 p-10 md:p-16 rounded-[48px] border border-zinc-900">
                    <form className="space-y-10">
                        <div className="space-y-2">
                            <input
                                type="text"
                                placeholder="Name"
                                className="w-full bg-transparent border-b border-zinc-800 py-4 text-white outline-none focus:border-white transition-all text-lg font-light"
                            />
                        </div>
                        <div className="space-y-2">
                            <input
                                type="email"
                                placeholder="Email"
                                className="w-full bg-transparent border-b border-zinc-800 py-4 text-white outline-none focus:border-white transition-all text-lg font-light"
                            />
                        </div>
                        <div className="space-y-2">
                            <textarea
                                placeholder="Message"
                                rows="4"
                                className="w-full bg-transparent border-b border-zinc-800 py-4 text-white outline-none focus:border-white transition-all text-lg font-light resize-none"
                            />
                        </div>
                        <button className="flex items-center gap-3 text-white font-bold group">
                            <span className="text-xl">SEND MESSAGE</span>
                            <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center group-hover:bg-zinc-200 transition-colors">
                                <ArrowUpRight size={20} />
                            </div>
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
