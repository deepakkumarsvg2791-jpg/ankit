import { Link } from "react-router-dom";
import aboutImage from "../assets/Ankitsinghabout image.png";
import ankitProfileImage from "../assets/ankit singh about image 2.png";
import accurateTaxImage from "../assets/Accurate Tax filing.jpg";
import ourCommitmentImage from "../assets/Our Commitment.jpg";

export default function About() {
    return (
        <main className="bg-white text-slate-900 overflow-hidden">

            {/* ================= HERO ================= */}
            <section className="relative bg-gradient-to-br from-[#123a7d] via-[#3d5787] to-[#0e5cd8] py-20 md:py-28 overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                        backgroundSize: '40px 40px'
                    }}></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* LEFT */}
                        <div className="text-white">
                            <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                                <span className="text-sm font-semibold">About Us</span>
                            </div>
                            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
                                Empowering your financial decisions with{" "}
                                <span className="text-yellow-300">clarity</span> and{" "}
                                <span className="text-yellow-300">confidence</span>
                            </h1>

                            <p className="text-lg text-white/90 mb-8 leading-relaxed">
                                Ankit Singh & Co. blends technical expertise with practical advice — from startup formation to
                                corporate compliance. We make regulation simple so you can focus on growth.
                            </p>

                            <div className="flex gap-4 flex-wrap">
                                <Link
                                    to="/appointment"
                                    className="bg-yellow-400 text-[#123a7d] font-bold px-8 py-4 rounded-lg shadow-lg hover:bg-yellow-300 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                                >
                                    Book an Appointment
                                </Link>
                                <Link
                                    to="/service"
                                    className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-bold px-8 py-4 rounded-lg hover:bg-white/20 transition-all duration-300"
                                >
                                    Explore Services
                                </Link>
                            </div>
                        </div>

                        {/* RIGHT ART */}
                        <div className="hidden md:flex justify-center items-center relative">
                            <div className="absolute inset-0 bg-yellow-300/20 rounded-full blur-3xl transform scale-150"></div>
                            <img 
                                src={aboutImage} 
                                alt="About Ankit Singh & Co." 
                                className="relative z-10 w-full max-w-lg rounded-2xl object-cover shadow-2xl transform hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= FEATURES ================= */}
            <section className="py-20 bg-gradient-to-b from-white to-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-block bg-[#123a7d]/10 px-4 py-2 rounded-full mb-4">
                            <span className="text-[#123a7d] font-semibold text-sm">Our Expertise</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#123a7d] mb-4">
                            What We Excel At
                        </h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            Comprehensive solutions for all your tax and compliance needs
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Accurate Tax Filing",
                                desc: "Timely, precise filings with clear guidance to minimize risk and penalties.",
                                image: accurateTaxImage,
                                icon: "📊",
                            },
                            {
                                title: "GST & Invoicing",
                                desc: "Registration, return filing, notices and software guidance for seamless GST compliance.",
                                image: ourCommitmentImage,
                                icon: "📋",
                            },
                            {
                                title: "MCA & Corporate Support",
                                desc: "Company formation, DIN services, statutory filings and compliance updates.",
                                image: aboutImage,
                                icon: "🏢",
                            },
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:-translate-y-2"
                            >
                                <div className="relative h-56 overflow-hidden">
                                    <img 
                                        src={item.image} 
                                        alt={item.title} 
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#123a7d]/80 to-transparent"></div>
                                    <div className="absolute top-4 right-4 text-4xl">{item.icon}</div>
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <p className="text-slate-600 leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= VALUES ================= */}
            <section className="py-20 bg-gradient-to-br from-[#123a7d] to-[#3d5787] text-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            Our Core Values
                        </h2>
                        <p className="text-white/80 text-lg max-w-2xl mx-auto">
                            The principles that guide everything we do
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                        {[
                            { icon: "✓", title: "Reliable", desc: "Dependable advice and execution." },
                            { icon: "₹", title: "Transparent", desc: "Clear pricing & processes." },
                            { icon: "🔒", title: "Confidential", desc: "Secure handling of data." },
                            { icon: "🤝", title: "Respectful", desc: "Professional communication." },
                            { icon: "★", title: "Trusted", desc: "Proven long-term results." },
                        ].map((v, i) => (
                            <div
                                key={i}
                                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300 hover:-translate-y-2 border border-white/20"
                            >
                                <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-yellow-400 to-yellow-300 text-[#123a7d] flex items-center justify-center text-2xl font-bold shadow-lg">
                                    {v.icon}
                                </div>
                                <strong className="text-lg font-bold block mb-2">
                                    {v.title}
                                </strong>
                                <p className="text-white/80 text-sm">
                                    {v.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ================= TEAM / FOUNDER ================= */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-block bg-[#123a7d]/10 px-4 py-2 rounded-full mb-4">
                            <span className="text-[#123a7d] font-semibold text-sm">Meet Our Founder</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#123a7d] mb-4">
                            Leadership & Vision
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-[300px_1fr] gap-12 items-start">
                        {/* PROFILE */}
                        <aside className="bg-gradient-to-br from-[#123a7d] to-[#3d5787] rounded-2xl p-8 shadow-2xl text-center text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-300/20 rounded-full -mr-16 -mt-16"></div>
                            <div className="absolute bottom-0 left-0 w-24 h-24 bg-yellow-300/20 rounded-full -ml-12 -mb-12"></div>
                            
                            <div className="relative z-10">
                                <div className="relative inline-block mb-6">
                                    <div className="absolute inset-0 bg-yellow-300/30 rounded-full blur-xl"></div>
                                    <img
                                        src={ankitProfileImage}
                                        alt="Ankit Singh"
                                        className="relative w-32 h-32 rounded-full mx-auto border-4 border-yellow-300 object-cover shadow-2xl"
                                    />
                                </div>
                                <h3 className="text-2xl font-bold mb-2">
                                    Ankit Singh
                                </h3>
                                <p className="text-yellow-300 font-semibold mb-4">
                                    Tax Consultant
                                </p>
                                <p className="text-white/90 text-sm mb-4">
                                    10+ Years Experience
                                </p>
                                <div className="border-t border-white/20 pt-4 mt-4">
                                    <p className="text-xs text-white/80 leading-relaxed">
                                        District President (Youth Cell), Madhepura — Human Rights & Social Justice
                                    </p>
                                </div>
                            </div>
                        </aside>

                        {/* MISSION & VISION */}
                        <div className="space-y-6">
                            <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 bg-[#123a7d] rounded-lg flex items-center justify-center text-white text-2xl font-bold">
                                        🎯
                                    </div>
                                    <h3 className="text-2xl font-bold text-[#123a7d]">
                                        Our Mission
                                    </h3>
                                </div>
                                <p className="text-slate-600 leading-relaxed text-lg">
                                    To simplify compliance and provide actionable advice so businesses and individuals can grow confidently and compliantly. We believe in making complex regulations accessible and manageable.
                                </p>
                            </div>

                            <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 bg-[#123a7d] rounded-lg flex items-center justify-center text-white text-2xl font-bold">
                                        ⚙️
                                    </div>
                                    <h3 className="text-2xl font-bold text-[#123a7d]">
                                        How We Work
                                    </h3>
                                </div>
                                <p className="text-slate-600 leading-relaxed text-lg mb-4">
                                    Client-first approach, practical solutions, transparent fees and timely delivery across taxation, registrations and statutory compliance.
                                </p>
                                <ul className="space-y-2 text-slate-600">
                                    <li className="flex items-center gap-2">
                                        <span className="text-yellow-500">✓</span>
                                        <span>Personalized consultation for each client</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="text-yellow-500">✓</span>
                                        <span>Transparent pricing with no hidden costs</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="text-yellow-500">✓</span>
                                        <span>Timely delivery and follow-up support</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= CTA ================= */}
            <section className="py-20 bg-gradient-to-r from-[#123a7d] via-[#3d5787] to-[#123a7d] text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                        backgroundSize: '40px 40px'
                    }}></div>
                </div>
                
                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Ready to Get Started?
                    </h2>
                    <p className="text-xl text-white/90 mb-8 leading-relaxed">
                        Let's work together to simplify your tax and compliance needs. 
                        Book a free consultation today and take the first step towards financial clarity.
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
                            View Our Services
                        </Link>
                    </div>
                </div>
            </section>

        </main>
    );
}
