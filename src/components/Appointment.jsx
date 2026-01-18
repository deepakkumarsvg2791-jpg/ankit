import { useState } from "react";
import { Link } from "react-router-dom";

export default function Appointment() {
    const [formData, setFormData] = useState({
        fullname: "",
        email: "",
        phone: "",
        subject: "",
        preferredDate: "",
        preferredTime: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccess("");
        setError("");

        try {
            const res = await fetch("http://localhost:5000/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.message);

            setSuccess("Appointment request sent successfully! We'll contact you soon to confirm.");
            setFormData({
                fullname: "",
                email: "",
                phone: "",
                subject: "",
                preferredDate: "",
                preferredTime: "",
                message: "",
            });
        } catch (err) {
            setError(err.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="bg-white text-slate-900">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-[#123a7d] via-[#3d5787] to-[#0e5cd8] py-20 md:py-28 overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                        backgroundSize: '40px 40px'
                    }}></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                    <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                        <span className="text-sm font-semibold text-white">Schedule Your Consultation</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
                        Book An <span className="text-yellow-300">Appointment</span>
                    </h1>
                    <p className="text-lg text-white/90 max-w-2xl mx-auto">
                        Schedule a consultation with our tax experts. Fill out the form below and we'll get back to you to confirm your appointment.
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-20 bg-gradient-to-b from-white to-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-12">
                        
                        {/* Left Side - Information */}
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-3xl font-bold text-[#123a7d] mb-4">
                                    Why Book With Us?
                                </h2>
                                <p className="text-slate-600 leading-relaxed mb-8">
                                    Get expert advice from our experienced tax consultants. We provide personalized solutions tailored to your needs.
                                </p>
                            </div>

                            {/* Benefits */}
                            <div className="space-y-4">
                                <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-[#123a7d] rounded-lg flex items-center justify-center flex-shrink-0">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-[#123a7d] mb-2">Expert Consultation</h3>
                                            <p className="text-slate-600 text-sm">Get advice from certified tax professionals with 10+ years of experience.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-[#123a7d] rounded-lg flex items-center justify-center flex-shrink-0">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-[#123a7d] mb-2">Quick Response</h3>
                                            <p className="text-slate-600 text-sm">We respond to appointment requests within 24 hours.</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-[#123a7d] rounded-lg flex items-center justify-center flex-shrink-0">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-[#123a7d] mb-2">Personalized Service</h3>
                                            <p className="text-slate-600 text-sm">One-on-one consultation tailored to your specific needs.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Info */}
                            <div className="bg-gradient-to-br from-[#123a7d] to-[#3d5787] rounded-xl p-6 text-white">
                                <h3 className="text-xl font-bold mb-4">Contact Information</h3>
                                <ul className="space-y-3">
                                    <li className="flex items-center gap-3">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                        <a href="tel:8051706635" className="hover:text-yellow-300 transition-colors">
                                            +91 8051706635
                                        </a>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                        <a href="mailto:info@ankitsinghco.com" className="hover:text-yellow-300 transition-colors break-all">
                                            info@ankitsinghco.com
                                        </a>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <svg className="w-5 h-5 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <div>
                                            <p>Madhepura (Bihar), India</p>
                                            <p className="text-white/80 text-sm">Near Parwati Science College</p>
                                        </div>
                                    </li>
                    </ul>
                            </div>
                </div>

                        {/* Right Side - Appointment Form */}
                        <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                            <div className="mb-6">
                                <h2 className="text-3xl font-bold text-[#123a7d] mb-2">
                                    Schedule Your Appointment
                    </h2>
                                <p className="text-slate-600">
                                    Fill out the form below and we'll confirm your appointment
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                                    <label className="font-semibold text-slate-700 block mb-2">
                                        Full Name *
                                    </label>
                        <input
                            type="text"
                            name="fullname"
                            value={formData.fullname}
                            onChange={handleChange}
                            required
                                        className="w-full p-4 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#123a7d] transition-colors"
                                        placeholder="Enter your full name"
                        />
                    </div>

                    <div>
                                    <label className="font-semibold text-slate-700 block mb-2">
                                        Email Address *
                                    </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                                        className="w-full p-4 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#123a7d] transition-colors"
                                        placeholder="your.email@example.com"
                        />
                    </div>

                    <div>
                                    <label className="font-semibold text-slate-700 block mb-2">
                                        Phone Number *
                                    </label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                                        required
                                        className="w-full p-4 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#123a7d] transition-colors"
                                        placeholder="+91 1234567890"
                        />
                    </div>

                    <div>
                                    <label className="font-semibold text-slate-700 block mb-2">
                                        Service Required *
                                    </label>
                        <select
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                                        className="w-full p-4 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#123a7d] transition-colors"
                                    >
                                        <option value="">Select a service</option>
                                        <option value="GST">GST Services</option>
                                        <option value="Income Tax">Income Tax Filing</option>
                            <option value="Company Registration">Company Registration</option>
                                        <option value="Audit">Audit Services</option>
                                        <option value="Bookkeeping">Bookkeeping & Accounting</option>
                                        <option value="Consultation">General Tax Consultation</option>
                                        <option value="Other">Other Services</option>
                        </select>
                    </div>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="font-semibold text-slate-700 block mb-2">
                                            Preferred Date
                                        </label>
                                        <input
                                            type="date"
                                            name="preferredDate"
                                            value={formData.preferredDate}
                                            onChange={handleChange}
                                            min={new Date().toISOString().split('T')[0]}
                                            className="w-full p-4 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#123a7d] transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="font-semibold text-slate-700 block mb-2">
                                            Preferred Time
                                        </label>
                                        <select
                                            name="preferredTime"
                                            value={formData.preferredTime}
                                            onChange={handleChange}
                                            className="w-full p-4 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#123a7d] transition-colors"
                                        >
                                            <option value="">Select time</option>
                                            <option value="09:00 AM">09:00 AM</option>
                                            <option value="10:00 AM">10:00 AM</option>
                                            <option value="11:00 AM">11:00 AM</option>
                                            <option value="12:00 PM">12:00 PM</option>
                                            <option value="01:00 PM">01:00 PM</option>
                                            <option value="02:00 PM">02:00 PM</option>
                                            <option value="03:00 PM">03:00 PM</option>
                                            <option value="04:00 PM">04:00 PM</option>
                                            <option value="05:00 PM">05:00 PM</option>
                                        </select>
                                    </div>
                                </div>

                    <div>
                                    <label className="font-semibold text-slate-700 block mb-2">
                                        Additional Message
                                    </label>
                        <textarea
                            name="message"
                            rows="4"
                            value={formData.message}
                            onChange={handleChange}
                                        className="w-full p-4 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#123a7d] transition-colors resize-none"
                                        placeholder="Tell us about your requirements or any specific questions..."
                        ></textarea>
                    </div>

                                {success && (
                                    <div className="bg-green-50 border-2 border-green-200 text-green-700 p-4 rounded-lg">
                                        <div className="flex items-center gap-2">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            {success}
                                        </div>
                                    </div>
                                )}

                                {error && (
                                    <div className="bg-red-50 border-2 border-red-200 text-red-700 p-4 rounded-lg">
                                        <div className="flex items-center gap-2">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                            </svg>
                                            {error}
                                        </div>
                                    </div>
                                )}

                    <button
                        type="submit"
                        disabled={loading}
                                    className="w-full bg-[#123a7d] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#0e5cd8] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Sending...
                                        </span>
                                    ) : (
                                        "Book Appointment"
                                    )}
                    </button>
                </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Additional Info Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 border border-gray-200">
                        <h3 className="text-2xl font-bold text-[#123a7d] mb-4 text-center">
                            What Happens Next?
                        </h3>
                        <div className="grid md:grid-cols-3 gap-6 mt-8">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-[#123a7d] rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-white">1</span>
                                </div>
                                <h4 className="font-bold text-[#123a7d] mb-2">Submit Request</h4>
                                <p className="text-slate-600 text-sm">Fill out the appointment form with your details</p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-[#123a7d] rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-white">2</span>
                                </div>
                                <h4 className="font-bold text-[#123a7d] mb-2">We'll Contact You</h4>
                                <p className="text-slate-600 text-sm">Our team will reach out within 24 hours to confirm</p>
                            </div>
                            <div className="text-center">
                                <div className="w-16 h-16 bg-[#123a7d] rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold text-white">3</span>
                                </div>
                                <h4 className="font-bold text-[#123a7d] mb-2">Meet & Consult</h4>
                                <p className="text-slate-600 text-sm">Attend your scheduled appointment and get expert advice</p>
                            </div>
                        </div>
                    </div>
            </div>
        </section>
        </main>
    );
}
