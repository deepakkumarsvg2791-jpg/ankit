import { useState } from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/heroimage.png";
import taxImage from "../assets/Income Tax Return.png";
import companyImage from "../assets/MSME Registration.png";
import gstImage from "../assets/GST Return Filing.png";

export default function Home() {

    // ================= FAQ DATA =================
    const faqs = [
        {
            question: "How long does GST registration take?",
            answer:
                "GST registration generally takes 7–10 working days, subject to document verification and approval by the GST department.",
        },
        {
            question: "Do you offer company registration packages?",
            answer:
                "Yes, we provide complete company registration packages including Private Limited, LLP, OPC, and Partnership firms with end-to-end support.",
        },
        {
            question: "Can you help with contractor license?",
            answer:
                "Yes, we assist with Labour Contractor License, PWD Contractor License, Electrical Contractor License, including renewal and compliance.",
        },
        {
            question: "Do you handle audits?",
            answer:
                "We handle Internal Audit, Statutory Audit, GST Audit, Tax Audit, and compliance review audits with professional documentation support.",
        },
    ];

    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="w-full overflow-hidden">

            {/* ================= HERO SECTION ================= */}
            <section className="relative bg-gradient-to-br from-[#123a7d] via-[#3d5787] to-[#0b3a66] py-20 md:py-28 overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                        backgroundSize: '40px 40px'
                    }}></div>
                </div>
                
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
                    <div className="text-white">
                        <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                            <span className="text-sm font-semibold">Trusted Tax Consultants Since 2015</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
                            Products & Services <br />
                            <span className="text-yellow-300">Spearheading</span> the <br />
                            Pursuit of Excellence & <br />
                            Authenticity
                        </h1>

                        <p className="text-lg text-white/90 mb-8 leading-relaxed">
                            Authentic solutions crafted with excellence. We simplify your tax, GST, and compliance needs with professional expertise.
                        </p>

                        <div className="flex flex-wrap gap-4 mb-10">
                            <Link 
                                to="/appointment"
                                className="bg-yellow-400 text-[#123a7d] px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
                            >
                                Book Appointment →
                            </Link>
                            <Link 
                                to="/service"
                                className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all duration-300"
                            >
                                Our Services
                            </Link>
                        </div>

                        <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20">
                            <div>
                                <p className="text-4xl font-bold text-yellow-300">500+</p>
                                <p className="text-sm text-white/80 mt-2">Happy Clients</p>
                            </div>
                            <div>
                                <p className="text-4xl font-bold text-yellow-300">3k+</p>
                                <p className="text-sm text-white/80 mt-2">Projects Done</p>
                            </div>
                            <div>
                                <p className="text-4xl font-bold text-yellow-300">10+</p>
                                <p className="text-sm text-white/80 mt-2">Years Experience</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-center items-center relative">
                        <div className="absolute inset-0 bg-yellow-300/20 rounded-full blur-3xl transform scale-150"></div>
                        <img 
                            src={heroImage} 
                            alt="hero" 
                            className="relative z-10 w-full max-w-md transform hover:scale-105 transition-transform duration-500 drop-shadow-2xl" 
                        />
                    </div>
                </div>
            </section>

            {/* ================= SERVICES STRIP ================= */}
            <section className="bg-gradient-to-r from-[#3d5787] to-[#123a7d] py-8 shadow-lg">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-4">
                        {[
                            "ITR Filing",
                            "GST Compliance",
                            "Company Registration",
                            "Audit & Assurance",
                            "Legal Advisory",
                            "Tax Planning",
                        ].map((item, i) => (
                            <div 
                                key={i} 
                                className="bg-white/95 backdrop-blur-sm px-6 py-3 rounded-full font-semibold text-sm text-[#123a7d] shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= CORE SERVICES ================= */}
            <section className="py-20 bg-gradient-to-b from-white to-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-block bg-[#123a7d]/10 px-4 py-2 rounded-full mb-4">
                            <span className="text-[#123a7d] font-semibold text-sm">What We Offer</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#123a7d] mb-4">
                            Our Core Services
                        </h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            Comprehensive tax and compliance solutions tailored to your business needs
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Tax Consultation",
                                desc: "Smart Tax Strategies for Individuals & Businesses",
                                btn: "Book Consultation",
                                image: taxImage,
                                icon: "📊",
                            },
                            {
                                title: "Company Registration",
                                desc: "Start Your Business Legally in 7–10 Days",
                                btn: "Get Started",
                                image: companyImage,
                                icon: "🏢",
                            },
                            {
                                title: "GST Registration & Filing",
                                desc: "Fast, Hassle-free GST Services",
                                btn: "Learn More",
                                image: gstImage,
                                icon: "📋",
                            },
                        ].map((c, i) => (
                            <div 
                                key={i} 
                                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:-translate-y-2"
                            >
                                <div className="relative h-56 overflow-hidden">
                                    <img 
                                        src={c.image} 
                                        alt={c.title} 
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#123a7d]/80 to-transparent"></div>
                                    <div className="absolute top-4 right-4 text-4xl">{c.icon}</div>
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <h3 className="text-2xl font-bold text-white">{c.title}</h3>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <p className="text-gray-600 mb-6 leading-relaxed">{c.desc}</p>
                                    <Link
                                        to="/appointment"
                                        className="inline-block bg-[#123a7d] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#0e5cd8] transition-all duration-300 w-full text-center"
                                    >
                                        {c.btn}
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= WHY CHOOSE US ================= */}
            <section className="py-20 bg-gradient-to-br from-[#123a7d] to-[#3d5787] text-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            Why Choose Us?
                        </h2>
                        <p className="text-white/80 text-lg max-w-2xl mx-auto">
                            Experience, expertise, and commitment to your success
                        </p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            { icon: "✓", title: "Expert Team", desc: "10+ years of combined experience" },
                            { icon: "⚡", title: "Fast Service", desc: "Quick turnaround times" },
                            { icon: "🔒", title: "Secure & Confidential", desc: "Your data is safe with us" },
                            { icon: "💰", title: "Affordable Pricing", desc: "Transparent and competitive rates" },
                        ].map((item, i) => (
                            <div 
                                key={i}
                                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300 hover:-translate-y-2 border border-white/20"
                            >
                                <div className="text-4xl mb-4">{item.icon}</div>
                                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                <p className="text-white/80 text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= FAQ SECTION (ACCORDION) ================= */}
            <section className="py-20 bg-white">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-block bg-[#123a7d]/10 px-4 py-2 rounded-full mb-4">
                            <span className="text-[#123a7d] font-semibold text-sm">Got Questions?</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#123a7d] mb-4">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-gray-600 text-lg">
                            Find answers to common questions about our services
                        </p>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-white border-2 border-gray-200 rounded-xl p-6 cursor-pointer hover:border-[#123a7d] hover:shadow-lg transition-all duration-300"
                                onClick={() => toggleFAQ(index)}
                            >
                                <div className="flex justify-between items-center">
                                    <h3 className="text-lg font-semibold text-[#123a7d] pr-4">
                                        {faq.question}
                                    </h3>
                                    <div className="flex-shrink-0 w-8 h-8 bg-[#123a7d]/10 rounded-full flex items-center justify-center">
                                        <span className="text-[#123a7d] text-xl font-bold">
                                            {openIndex === index ? "−" : "+"}
                                        </span>
                                    </div>
                                </div>

                                {openIndex === index && (
                                    <div className="mt-4 pt-4 border-t border-gray-200">
                                        <p className="text-gray-600 leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= CTA SECTION ================= */}
            <section className="py-20 bg-gradient-to-r from-[#123a7d] via-[#3d5787] to-[#123a7d] text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                        backgroundSize: '40px 40px'
                    }}></div>
                </div>
                
                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Start Your Compliance Journey Today
                    </h2>
                    <p className="text-xl text-white/90 mb-8 leading-relaxed">
                        We help simplify Tax, GST, Audit & Registration processes for you. 
                        Get expert guidance and support every step of the way.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            to="/appointment"
                            className="bg-yellow-400 text-[#123a7d] px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
                        >
                            Book Free Consultation →
                        </Link>
                        <Link
                            to="/service"
                            className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all duration-300"
                        >
                            View All Services
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    );
}
