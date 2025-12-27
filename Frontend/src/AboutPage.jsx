import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronRight, BadgeCheck, Users, Target, Rocket } from "lucide-react";
import aboutHeroImg from "../images/about_hero.png";

function AboutPage() {
    // Ensure we start at the top when navigating to this page
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const fadeIn = {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8 }
    };

    const sections = [
        {
            title: "Vision",
            desc: "To become India’s most trusted EV bus manufacturing partner, enabling every mobility startup to scale from prototype to production with confidence.",
            icon: <Target className="w-12 h-12 text-primary" />,
            bgColor: "bg-blue-50"
        },
        {
            title: "Our Mission",
            desc: "To empower mobility startups, fleet operators and OEMs with end-to-end EV manufacturing support—transforming ideas into production-ready electric vehicles with speed, precision, Quality and trust.",
            icon: <Rocket className="w-12 h-12 text-primary" />,
            bgColor: "bg-green-50"
        }
    ];

    return (
        <div className="pt-20">
            {/* Page Hero */}
            <section className="relative h-[65vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={aboutHeroImg}
                        alt="About Vehixz"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            e.target.src = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=2070";
                        }}
                    />
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />
                </div>

                <div className="relative z-10 text-center px-6">
                    <motion.span
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-block px-4 py-1 rounded-full bg-primary/20 text-primary border border-primary/30 text-sm font-bold uppercase tracking-widest mb-6"
                    >
                        Learn Our Story
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold text-white mb-6"
                    >
                        About <span className="text-primary">Vehixz</span>
                    </motion.h1>
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "120px" }}
                        className="h-1.5 bg-primary mx-auto rounded-full"
                    />
                </div>
            </section>

            {/* Main Content: Who We Are */}
            <section className="py-24 bg-white relative overflow-hidden">
                {/* Subtle Background Pattern */}
                <div className="absolute top-0 right-0 w-1/3 h-1/3 opacity-[0.03] pointer-events-none">
                    <Users className="w-full h-full text-secondary" />
                </div>

                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <motion.div {...fadeIn}>
                            <h2 className="text-4xl font-bold text-secondary mb-8 relative inline-block">
                                Empowering the Future of Mobility
                                <div className="absolute -bottom-3 left-0 w-24 h-1.5 bg-primary rounded-full" />
                            </h2>
                            <p className="text-xl text-gray-800 leading-relaxed mb-8 font-semibold">
                                Vehixz Innovation LLP is an emerging leader in the electric mobility manufacturing ecosystem.
                            </p>
                            <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                                <p>
                                    We specialize in EV bus development, prototype-to-production solutions, and full-scale contract manufacturing.
                                    With over 13+ years of industry experience behind our leadership, Vehixz brings deep technical expertise,
                                    strong engineering capability, and a proven track record in building reliable, future-ready mobility solutions.
                                </p>
                                <p>
                                    We support OEMs, startups, and fleet operators by providing end-to-end EV manufacturing services—from concept design, body building, and integration to production, testing, and delivery.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            {...fadeIn}
                            transition={{ delay: 0.2 }}
                            className="relative"
                        >
                            <div className="bg-gradient-to-br from-secondary to-dark p-12 rounded-[2.5rem] shadow-2xl relative z-10 border border-white/10">
                                <div className="absolute top-0 right-0 p-10 opacity-10">
                                    <BadgeCheck className="w-40 h-40 text-primary" />
                                </div>
                                <div className="relative z-20">
                                    <div className="bg-white/10 w-20 h-20 flex items-center justify-center rounded-2xl backdrop-blur-md border border-white/20 mb-8">
                                        <BadgeCheck className="w-12 h-12 text-primary" />
                                    </div>
                                    <h3 className="text-3xl font-bold text-white mb-6">Built for Scaling</h3>
                                    <p className="text-gray-300 text-lg leading-relaxed">
                                        Our advanced facility is built to meet the growing demand in the EV ecosystem, enabling companies to scale quickly without heavy investments in plant and machinery.
                                    </p>
                                    <div className="mt-10 pt-10 border-t border-white/10 grid grid-cols-2 gap-8">
                                        <div>
                                            <div className="text-4xl font-bold text-primary mb-1">13+</div>
                                            <div className="text-sm text-gray-400 uppercase tracking-wider">Years Experience</div>
                                        </div>
                                        <div>
                                            <div className="text-4xl font-bold text-primary mb-1">100%</div>
                                            <div className="text-sm text-gray-400 uppercase tracking-wider">EV Focus</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Decorative element */}
                            <div className="absolute -bottom-6 -right-6 w-full h-full bg-primary/20 rounded-[2.5rem] -z-0 translate-x-4 translate-y-4" />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission Grid */}
            <section className="py-24 bg-gray-50 relative">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-center mb-20"
                    >
                        <h2 className="text-4xl font-bold text-secondary mb-4">Core Philosophy</h2>
                        <div className="w-20 h-1.5 bg-primary mx-auto rounded-full" />
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                        {sections.map((section, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: index * 0.2 }}
                                whileHover={{ y: -10 }}
                                className="bg-white p-12 rounded-[2rem] shadow-xl hover:shadow-2xl transition-all border border-gray-100 flex flex-col h-full group"
                            >
                                <div className={`w-20 h-20 ${section.bgColor} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                                    {section.icon}
                                </div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-6">{section.title}</h3>
                                <p className="text-gray-600 text-xl leading-relaxed font-medium">
                                    {section.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-32 bg-primary text-white text-center relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
                </div>

                <div className="container mx-auto px-6 relative z-10 max-w-4xl">
                    <motion.h2 {...fadeIn} className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                        From Prototype to Production, <br /><span className="text-secondary">Vehixz is Your Partner</span>
                    </motion.h2>
                    <motion.p {...fadeIn} transition={{ delay: 0.2 }} className="text-xl md:text-2xl mb-12 opacity-90 leading-relaxed">
                        From school buses to luxury coaches—from prototype to mass production—Vehixz is your manufacturing partner for the future of mobility.
                    </motion.p>
                    <motion.div {...fadeIn} transition={{ delay: 0.4 }}>
                        <a
                            href="/#contact"
                            className="inline-flex items-center px-12 py-6 bg-secondary text-white text-xl font-bold rounded-full shadow-2xl hover:bg-white hover:text-primary transition-all transform hover:scale-105 active:scale-95 group"
                        >
                            Start Your Journey <ChevronRight className="ml-3 w-7 h-7 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}

export default AboutPage;
