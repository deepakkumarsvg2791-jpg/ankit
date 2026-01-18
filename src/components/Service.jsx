export default function Service() {
    return (
        <main className="bg-slate-50 text-slate-900">

            {/* ================= HERO ================= */}
            <section className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-10 items-center">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-[#123a7d] mb-4">
                        Our Services
                    </h1>
                    <p className="text-slate-600 leading-relaxed">
                        We offer a wide range of services to cater to your needs. Our team of experts
                        are here to help you with all your requirements.
                    </p>
                </div>

                <div className="flex justify-center">
                    <img
                        src="/service-hero.png"
                        alt="Services"
                        className="w-80 rounded-xl shadow-lg"
                    />
                </div>
            </section>

            {/* ================= PROFILE ================= */}
            <section className="text-center py-14 bg-white">
                <img
                    src="/ankit.jpg"
                    alt="Ankit Singh"
                    className="w-36 h-36 rounded-full mx-auto border-4 border-[#123a7d] shadow-lg"
                />
                <h2 className="mt-4 text-xl font-semibold text-[#123a7d]">
                    Mr. Ankit Singh
                </h2>
                <p className="text-slate-600 max-w-xl mx-auto mt-2">
                    Your trusted tax consultant with over 10 years of experience.
                    Dedicated to providing personalized services to help you achieve your
                    financial goals.
                </p>
                <p className="text-sm text-slate-500 mt-2">
                    District President (Youth Cell) – Human Rights & Social Justice, Madhepura
                </p>
            </section>

            {/* ================= SERVICES ================= */}
            <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-6">
                {[
                    {
                        title: "Tax Planning",
                        desc: "Optimize your tax liabilities with our expert planning services.",
                    },
                    {
                        title: "Bookkeeping",
                        desc: "Maintain accurate and up-to-date financial records with ease.",
                    },
                    {
                        title: "Consulting",
                        desc: "Expert advice on tax strategies and business planning.",
                    },
                ].map((s, i) => (
                    <div
                        key={i}
                        className="bg-white rounded-xl p-6 shadow border hover:-translate-y-2 transition"
                    >
                        <h3 className="text-[#123a7d] font-semibold mb-2">
                            {s.title}
                        </h3>
                        <p className="text-slate-600 text-sm">
                            {s.desc}
                        </p>
                    </div>
                ))}
            </section>

            {/* ================= SIMPLIFY ================= */}
            <section className="max-w-7xl mx-auto px-6 py-14">
                <h2 className="text-center text-2xl font-bold text-[#123a7d] mb-8">
                    Simplify Your Finances
                </h2>

                <div className="grid md:grid-cols-3 gap-6">
                    {[
                        {
                            title: "Easy Online Access",
                            desc: "Access your financial information anytime, anywhere.",
                        },
                        {
                            title: "Secure & Confidential",
                            desc: "Advanced encryption to protect your data.",
                        },
                        {
                            title: "Expert Support",
                            desc: "Dedicated professionals to guide you.",
                        },
                    ].map((b, i) => (
                        <div
                            key={i}
                            className="bg-white rounded-xl p-6 shadow border hover:-translate-y-2 transition"
                        >
                            <h3 className="text-[#123a7d] font-semibold mb-2">
                                {b.title}
                            </h3>
                            <p className="text-slate-600 text-sm">
                                {b.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ================= MISSION ================= */}
            <section className="bg-gradient-to-br from-[#123a7d] to-[#0e5cd8] text-white text-center py-16">
                <h2 className="text-2xl font-bold mb-3">Our Mission</h2>
                <p className="max-w-3xl mx-auto text-white/90">
                    To provide top-notch tax consulting services that empower our clients
                    to make informed financial decisions and achieve their business objectives.
                </p>
            </section>

            {/* ================= SERVICE CATALOG ================= */}
            <section className="max-w-7xl mx-auto px-6 py-16 bg-white">
                <h2 className="text-center text-3xl font-bold text-[#123a7d] mb-10">
                    Service Catalog
                </h2>

                <div className="grid md:grid-cols-3 gap-6">
                    {[
                        {
                            title: "Startup & Registration",
                            items: [
                                "Proprietorship / Partnership",
                                "LLP / Pvt Ltd / OPC / Section 8",
                                "GST / MSME (Udyam)",
                                "IEC / FSSAI / Shop Act",
                            ],
                        },
                        {
                            title: "GST Compliance",
                            items: [
                                "Registration & Amendments",
                                "Monthly / Quarterly Returns",
                                "GSTR-9 Annual Return",
                                "Notice Reply Support",
                            ],
                        },
                        {
                            title: "Income Tax",
                            items: [
                                "ITR-1 to ITR-7 Filing",
                                "Business & Individual Returns",
                                "TDS / TAN Services",
                                "Notice Handling",
                            ],
                        },
                        {
                            title: "MCA Filings",
                            items: [
                                "DIN eKYC",
                                "Director / Office Change",
                                "Annual Compliance",
                                "MOA / AOA Amendment",
                            ],
                        },
                        {
                            title: "Payroll & Statutory",
                            items: [
                                "PF / ESI Returns",
                                "Professional Tax",
                                "Salary Structuring",
                                "Bookkeeping",
                            ],
                        },
                        {
                            title: "Advisory & Other",
                            items: [
                                "Business Planning",
                                "Digital Signatures",
                                "Licensing Support",
                                "Compliance Audit",
                            ],
                        },
                    ].map((c, i) => (
                        <div
                            key={i}
                            className="bg-slate-50 rounded-xl p-6 shadow border hover:-translate-y-2 transition"
                        >
                            <h3 className="text-[#123a7d] font-semibold mb-3">
                                {c.title}
                            </h3>
                            <ul className="text-sm text-slate-600 space-y-2">
                                {c.items.map((it, idx) => (
                                    <li key={idx} className="border-b pb-1 last:border-none">
                                        {it}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a
                        href="/appointment"
                        className="inline-block bg-[#123a7d] text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-[#0e5cd8] transition"
                    >
                        Book a Consultation
                    </a>
                </div>
            </section>

        </main>
    );
}
