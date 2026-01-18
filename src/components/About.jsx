export default function About() {
    return (
        <main className="bg-gradient-to-b from-slate-50 to-slate-100 text-slate-900">

            {/* ================= HERO ================= */}
            <section className="max-w-7xl mx-auto px-6 py-14">
                <div className="bg-gradient-to-br from-[#123a7d] to-[#0e5cd8] rounded-xl p-10 shadow-xl grid md:grid-cols-2 gap-10 items-center">

                    {/* LEFT */}
                    <div>
                        <h1 className="text-white text-3xl md:text-4xl font-extrabold mb-4 leading-snug">
                            Empowering your financial decisions with clarity and confidence
                        </h1>

                        <p className="text-white/90 mb-6">
                            Ankit Singh & Co. blends technical expertise with practical advice — from startup formation to
                            corporate compliance. We make regulation simple so you can focus on growth.
                        </p>

                        <div className="flex gap-4 flex-wrap">
                            <a
                                href="/appointment"
                                className="bg-white text-[#123a7d] font-bold px-5 py-2.5 rounded-lg shadow hover:-translate-y-1 transition"
                            >
                                Book an Appointment
                            </a>
                            <a
                                href="/service"
                                className="border border-white/30 text-white px-5 py-2.5 rounded-lg hover:bg-white/10 transition"
                            >
                                Explore Services
                            </a>
                        </div>
                    </div>

                    {/* RIGHT ART */}
                    <div className="hidden md:flex justify-center">
                        <div className="w-72 h-48 rounded-xl bg-white/10 shadow-inner"></div>
                    </div>

                </div>
            </section>

            {/* ================= FEATURES ================= */}
            <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6 mt-8">
                {[
                    {
                        title: "Accurate Tax Filing",
                        desc: "Timely, precise filings with clear guidance to minimize risk and penalties.",
                    },
                    {
                        title: "GST & Invoicing",
                        desc: "Registration, return filing, notices and software guidance for seamless GST compliance.",
                    },
                    {
                        title: "MCA & Corporate Support",
                        desc: "Company formation, DIN services, statutory filings and compliance updates.",
                    },
                ].map((item, i) => (
                    <div
                        key={i}
                        className="bg-white rounded-xl p-6 shadow-md border hover:-translate-y-1 transition"
                    >
                        <h3 className="text-[#123a7d] font-semibold text-lg mb-2">
                            {item.title}
                        </h3>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            {item.desc}
                        </p>
                    </div>
                ))}
            </section>

            {/* ================= VALUES ================= */}
            <section className="max-w-7xl mx-auto px-6 mt-10 grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                {[
                    { icon: "✓", title: "Reliable", desc: "Dependable advice and execution." },
                    { icon: "₹", title: "Transparent", desc: "Clear pricing & processes." },
                    { icon: "🔒", title: "Confidential", desc: "Secure handling of data." },
                    { icon: "🤝", title: "Respectful", desc: "Professional communication." },
                    { icon: "★", title: "Trusted", desc: "Proven long-term results." },
                ].map((v, i) => (
                    <div
                        key={i}
                        className="bg-white rounded-xl p-4 shadow border hover:-translate-y-1 transition"
                    >
                        <div className="w-14 h-14 mx-auto mb-3 rounded-xl bg-gradient-to-br from-[#123a7d] to-[#0e5cd8] text-white flex items-center justify-center text-xl font-bold">
                            {v.icon}
                        </div>
                        <strong className="text-[#123a7d] block mb-1">
                            {v.title}
                        </strong>
                        <p className="text-slate-600 text-xs">
                            {v.desc}
                        </p>
                    </div>
                ))}
            </section>

            {/* ================= TEAM / FOUNDER ================= */}
            <section className="max-w-7xl mx-auto px-6 mt-14 grid md:grid-cols-[260px_1fr] gap-8 items-start">

                {/* PROFILE */}
                <aside className="bg-white rounded-xl p-6 shadow border text-center">
                    <img
                        src="/ankit.jpg"
                        alt="Ankit Singh"
                        className="w-28 h-28 rounded-full mx-auto border-4 border-[#123a7d] -mt-20 bg-slate-100"
                    />
                    <h3 className="mt-4 font-semibold text-[#123a7d]">
                        Ankit Singh
                    </h3>
                    <p className="text-sm text-slate-500 mb-3">
                        Tax Consultant • 6 Years Experience
                    </p>
                    <p className="text-xs text-slate-600">
                        District President (Youth Cell), Madhepura — Human Rights & Social Justice
                    </p>
                </aside>

                {/* MISSION */}
                <div className="space-y-4">
                    <div className="bg-white rounded-xl p-6 shadow border">
                        <h3 className="text-[#123a7d] font-semibold mb-2">
                            Our Mission
                        </h3>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            To simplify compliance and provide actionable advice so businesses and individuals can grow confidently and compliantly.
                        </p>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow border">
                        <h3 className="text-[#123a7d] font-semibold mb-2">
                            How we work
                        </h3>
                        <p className="text-slate-600 text-sm leading-relaxed">
                            Client-first approach, practical solutions, transparent fees and timely delivery across taxation, registrations and statutory compliance.
                        </p>
                    </div>
                </div>

            </section>

            {/* ================= CTA ================= */}
            <p className="text-center mt-14 pb-16 text-slate-600">
                Ready to get started?{" "}
                <a href="/appointment" className="text-[#123a7d] font-bold hover:underline">
                    Book a consultation →
                </a>
            </p>

        </main>
    );
}
