import { useState } from "react";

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
        <div className="w-full">

            {/* ================= HERO SECTION ================= */}
            <section className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
                            Products & Services <br />
                            Spearheading the <br />
                            Pursuit of Excellence & <br />
                            Authenticity
                        </h1>

                        <p className="mt-6 text-gray-500">
                            Authentic solutions crafted with excellence
                        </p>

                        <button className="mt-6 bg-[#0b3a66] text-white px-6 py-3 rounded-md font-semibold">
                            Contact Us →
                        </button>

                        <div className="flex gap-12 mt-10">
                            <div>
                                <p className="text-2xl font-bold">500+</p>
                                <p className="text-sm text-gray-500">Clients Served</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold">3k</p>
                                <p className="text-sm text-gray-500">Projects Completed</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-center">
                        <img src="/hero.png" alt="hero" className="max-w-sm" />
                    </div>
                </div>
            </section>

            {/* ================= SERVICES STRIP ================= */}
            <section className="bg-[#3d5787] py-6">
                <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-4">
                    {[
                        "ITR",
                        "GST Compliance",
                        "Company Registrations",
                        "Audit & Assurance",
                        "Legal Advisory",
                        "Audit GST Income Tax",
                    ].map((item, i) => (
                        <div key={i} className="bg-white px-6 py-2 rounded font-semibold text-sm">
                            {item}
                        </div>
                    ))}
                </div>
            </section>

            {/* ================= CORE SERVICES ================= */}
            <section className="py-16 bg-white">
                <h2 className="text-4xl font-bold text-center text-[#3d5787] mb-12">
                    Our Core Services
                </h2>

                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Tax Consultation",
                            desc: "Smart Tax Strategies for Individuals & Businesses",
                            btn: "Book Consultation",
                        },
                        {
                            title: "Company Registration",
                            desc: "Start Your Business Legally in 7–10 Days",
                            btn: "Company Registration",
                        },
                        {
                            title: "GST Registration & Filing",
                            desc: "Fast, Hassle-free GST Services",
                            btn: "Get GST",
                        },
                    ].map((c, i) => (
                        <div key={i} className="bg-[#3d5787] text-white rounded-xl p-6">
                            <h3 className="text-xl font-bold mb-4">{c.title}</h3>
                            <div className="bg-white h-40 rounded mb-4"></div>
                            <p className="text-sm mb-6">{c.desc}</p>
                            <button className="bg-[#6f89b9] px-4 py-2 rounded">
                                {c.btn}
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* ================= FAQ SECTION (ACCORDION) ================= */}
            <section className="py-16 bg-white">
                <h2 className="text-4xl font-bold text-center mb-12">
                    Frequently Asked Questions
                </h2>

                <div className="max-w-5xl mx-auto px-6">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border-b border-gray-300 py-5 cursor-pointer"
                            onClick={() => toggleFAQ(index)}
                        >
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-semibold">
                                    {index + 1}. {faq.question}
                                </h3>
                                <span className="text-2xl font-bold">
                                    {openIndex === index ? "−" : "+"}
                                </span>
                            </div>

                            {openIndex === index && (
                                <p className="mt-4 text-gray-600 leading-relaxed">
                                    {faq.answer}
                                </p>
                            )}
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <p className="font-semibold text-lg">
                        Start Your Compliance Journey Today
                    </p>
                    <p className="text-gray-600 mt-2">
                        We help simplify Tax, GST, Audit & Registration processes for you.
                    </p>
                    <button className="mt-6 text-[#0b3a66] font-semibold underline">
                        Get Started →
                    </button>
                </div>
            </section>

        </div>
    );
}
