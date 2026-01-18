import { useState } from "react";

export default function Appointment() {
    const [formData, setFormData] = useState({
        fullname: "",
        email: "",
        phone: "",
        subject: "",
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

            setSuccess("Message sent successfully!");
            setFormData({
                fullname: "",
                email: "",
                phone: "",
                subject: "",
                message: "",
            });
        } catch (err) {
            setError(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="bg-slate-50 py-16">
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">

                {/* LEFT INFO */}
                <div className="bg-white p-8 rounded-xl shadow border">
                    <h1 className="text-2xl font-bold text-[#123a7d] mb-3">
                        Book An Appointment
                    </h1>
                    <p className="text-slate-600 mb-6">
                        Schedule a consultation with our experts and we’ll get back to you shortly.
                    </p>

                    <ul className="space-y-3 text-slate-600">
                        <li><strong>Phone:</strong> +91 8051106635</li>
                        <li><strong>Email:</strong> info@ankitsinghco.com</li>
                        <li><strong>Address:</strong> Near Parwati Science College, Madhepura</li>
                    </ul>
                </div>

                {/* FORM */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-white p-8 rounded-xl shadow border space-y-5"
                >
                    <h2 className="text-xl font-semibold text-[#123a7d]">
                        Send Us A Message
                    </h2>

                    <div>
                        <label className="font-medium">Full Name *</label>
                        <input
                            type="text"
                            name="fullname"
                            value={formData.fullname}
                            onChange={handleChange}
                            required
                            className="w-full mt-1 p-3 border rounded focus:outline-none focus:ring-2 focus:ring-[#123a7d]/30"
                        />
                    </div>

                    <div>
                        <label className="font-medium">Email *</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full mt-1 p-3 border rounded focus:outline-none focus:ring-2 focus:ring-[#123a7d]/30"
                        />
                    </div>

                    <div>
                        <label className="font-medium">Phone</label>
                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full mt-1 p-3 border rounded"
                        />
                    </div>

                    <div>
                        <label className="font-medium">Subject *</label>
                        <select
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                            className="w-full mt-1 p-3 border rounded"
                        >
                            <option value="">Select</option>
                            <option value="GST">GST</option>
                            <option value="Income Tax">Income Tax</option>
                            <option value="Company Registration">Company Registration</option>
                            <option value="Audit">Audit</option>
                        </select>
                    </div>

                    <div>
                        <label className="font-medium">Message *</label>
                        <textarea
                            name="message"
                            rows="4"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            className="w-full mt-1 p-3 border rounded"
                        ></textarea>
                    </div>

                    {success && <p className="text-green-600">{success}</p>}
                    {error && <p className="text-red-600">{error}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-[#123a7d] text-white px-6 py-3 rounded font-semibold hover:bg-[#0e5cd8] transition"
                    >
                        {loading ? "Sending..." : "Send Message"}
                    </button>
                </form>
            </div>
        </section>
    );
}
