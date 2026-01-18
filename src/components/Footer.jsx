import React from "react";

const Footer = () => {
    return (
        <footer className="bg-[#3d5a8a] text-white">
            {/* Top Footer */}
            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

                {/* Left Section */}
                <div>
                    <div className="flex items-center gap-3 mb-4">
                        <img
                            src="/logo.png"
                            alt="Ankit Singh & Co"
                            className="w-14 h-14 rounded-full bg-white p-1"
                        />
                    </div>
                    <h2 className="text-xl font-bold">ANKIT SINGH & CO.</h2>
                    <p className="mt-2 text-sm text-gray-200">Tax Consultant</p>
                </div>

                {/* Services */}
                <div>
                    <h3 className="font-semibold mb-4">Services</h3>
                    <ul className="space-y-2 text-sm text-gray-200">
                        <li>GST Filing</li>
                        <li>ITR Filing</li>
                        <li>Company Registration</li>
                        <li>Audit</li>
                        <li>Licensing</li>
                        <li>Compliance</li>
                    </ul>
                </div>

                {/* About */}
                <div>
                    <h3 className="font-semibold mb-4">About</h3>
                    <ul className="space-y-2 text-sm text-gray-200">
                        <li>About Us</li>
                        <li>Contact</li>
                        <li>Privacy Policy</li>
                        <li>Terms</li>
                    </ul>
                </div>
            </div>

            {/* Divider */}
            <div className="border-t border-white/20"></div>

            {/* Bottom Footer */}
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between text-sm text-gray-200">
                <p>
                    © 2025 Ankit Singh & Co. All Rights Reserved. Designed & Developed by
                    <span className="font-semibold"> Techsunware Pvt. Ltd.</span>
                </p>

                <div className="flex gap-4 mt-3 md:mt-0">
                    <a href="#" className="hover:text-white">F</a>
                    <a href="#" className="hover:text-white">in</a>
                    <a href="#" className="hover:text-white">Y</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
