import { Link } from "react-router-dom";
import serviceHeroImage from "../assets/Service Hero image.png";
import ankitProfileImage from "../assets/ankit singh about image 2.png";
import incomeTaxImage from "../assets/Income Tax Return.png";
import gstImage from "../assets/GST Return Filing.png";
import msmeImage from "../assets/MSME Registration.png";
import digitalSignatureImage from "../assets/Digital Signature.png";
import shopActImage from "../assets/Shop Act Licence.png";
import auditImage from "../assets/Audit Service.jpg";
import contractorImage from "../assets/Contractor lic.jpg";
import trademarkImage from "../assets/Trademark Filing.png";

export default function Service() {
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

                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
                    <div className="text-white">
                        <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                            <span className="text-sm font-semibold">Comprehensive Services</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
                            Our <span className="text-yellow-300">Services</span>
                        </h1>
                        <p className="text-lg text-white/90 mb-8 leading-relaxed">
                            We offer a comprehensive range of tax, accounting, and compliance services to cater to all your business needs. Our team of experts is here to help you achieve your financial goals.
                        </p>
                        <Link
                            to="/appointment"
                            className="inline-block bg-yellow-400 text-[#123a7d] px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
                        >
                            Book Consultation →
                        </Link>
                    </div>

                    <div className="flex justify-center items-center relative">
                        <div className="absolute inset-0 bg-yellow-300/20 rounded-full blur-3xl transform scale-150"></div>
                        <img
                            src={serviceHeroImage}
                            alt="Services"
                            className="relative z-10 w-full max-w-md rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </div>
            </section>

            {/* ================= PROFILE ================= */}
            <section className="py-16 bg-gradient-to-b from-white to-slate-50">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <div className="relative inline-block mb-6">
                        <div className="absolute inset-0 bg-[#123a7d]/20 rounded-full blur-xl"></div>
                        <img
                            src={ankitProfileImage}
                            alt="Ankit Singh"
                            className="relative w-32 h-32 rounded-full mx-auto border-4 border-[#123a7d] shadow-2xl object-cover"
                        />
                    </div>
                    <h2 className="text-3xl font-bold text-[#123a7d] mb-3">
                        Mr. Ankit Singh
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-2">
                        Your trusted tax consultant with over 10 years of experience.
                        Dedicated to providing personalized services to help you achieve your financial goals.
                    </p>
                    <p className="text-sm text-slate-500">
                        District President (Youth Cell) – Human Rights & Social Justice, Madhepura
                    </p>
                </div>
            </section>

            {/* ================= MAIN SERVICES ================= */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-block bg-[#123a7d]/10 px-4 py-2 rounded-full mb-4">
                            <span className="text-[#123a7d] font-semibold text-sm">Our Expertise</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#123a7d] mb-4">
                            Comprehensive Services
                        </h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            From tax filing to company registration, we cover all your business needs
                        </p>
                    </div>

                    {/* Accountant Training & Bookkeeping */}
                    <div className="mb-16">
                        <h3 className="text-3xl font-bold text-[#123a7d] mb-8 text-center">Accountant Training & Bookkeeping</h3>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg border border-blue-100">
                                <h4 className="text-2xl font-bold text-[#123a7d] mb-4">ACCOUNTANT TRAINING</h4>
                                <p className="text-slate-700 mb-4">Here are some important points about Accounting Training:</p>
                                <ul className="space-y-3 text-slate-700">
                                    <li className="flex items-start gap-3">
                                        <span className="text-yellow-500 font-bold mt-1">1.</span>
                                        <div>
                                            <strong>Basic Knowledge:</strong> Understanding fundamental accounting concepts such as debit, credit, ledger, and balance sheet.
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-yellow-500 font-bold mt-1">2.</span>
                                        <div>
                                            <strong>Practical Skills:</strong> Developing skills through real-life examples and case studies.
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-yellow-500 font-bold mt-1">3.</span>
                                        <div>
                                            <strong>Software Training:</strong> Providing training on accounting software such as QuickBooks or Tally.
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-yellow-500 font-bold mt-1">4.</span>
                                        <div>
                                            <strong>Certifications:</strong> Assisting in the preparation for certifications like CPA, CMA, etc.
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-yellow-500 font-bold mt-1">5.</span>
                                        <div>
                                            <strong>Career Growth:</strong> Offering new opportunities and networking prospects in the field of accounting.
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 shadow-lg border border-green-100">
                                <h4 className="text-2xl font-bold text-[#123a7d] mb-4">BOOK KEEPING, ACCOUNTING</h4>
                                <div className="mb-4">
                                    <strong className="text-[#123a7d]">Definition:</strong>
                                    <p className="text-slate-700 mt-2">Bookkeeping refers to the process of recording financial transactions. It involves tracking daily transactions such as sales, purchases, receipts, and payments.</p>
                                    <p className="text-slate-700 mt-3"><strong>Activities:</strong> Recording daily transactions. Maintaining ledgers. Preparing data for financial statements.</p>
                                    <p className="text-slate-700 mt-3">Accounting is more comprehensive and goes beyond bookkeeping to include the analysis.</p>
                                    <p className="text-slate-700 mt-3"><strong>Activities:</strong> Preparing financial statements (such as balance sheets, income statements). Tax planning and compliance. Budgeting and forecasting. Financial analysis and providing advice.</p>
                                </div>
                                <div>
                                    <strong className="text-[#123a7d]">Main Differences:</strong>
                                    <ul className="mt-2 space-y-2 text-slate-700">
                                        <li><strong>1. Focus:</strong> Bookkeeping focuses on recording transactions, while accounting focuses on analyzing and reporting financial data.</li>
                                        <li><strong>2. Complexity:</strong> Bookkeeping is simpler, whereas accounting is more complex and strategic.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Balance Sheet, Audit, ITR */}
                    <div className="mb-16">
                        <h3 className="text-3xl font-bold text-[#123a7d] mb-8 text-center">Financial Statements & Tax Services</h3>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 shadow-lg border border-blue-100">
                                <h4 className="text-xl font-bold text-[#123a7d] mb-4">BALANCE SHEET</h4>
                                <p className="text-slate-700 mb-4">A balance sheet is a financial statement that shows the financial position of a business at a specific point in time. It provides a summary of the business's assets, liabilities, and equity. It helps in understanding the financial health and solvency of a company.</p>
                                <div>
                                    <strong className="text-[#123a7d]">Components of a Balance Sheet:</strong>
                                    <ol className="mt-2 space-y-2 text-sm text-slate-700">
                                        <li><strong>1. Assets:</strong> These are the resources owned by the business. Assets are classified into two types:</li>
                                        <li className="ml-4"><strong>2. Current Assets:</strong> These are assets that can be converted into cash within one year, such as cash, accounts receivable, inventory, etc.</li>
                                        <li className="ml-4"><strong>3. Non-current Assets:</strong> These are long-term assets that will be used for more than one year, such as property, machinery, equipment, etc.</li>
                                    </ol>
                                </div>
                            </div>
                            <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 shadow-lg border border-purple-100">
                                <h4 className="text-xl font-bold text-[#123a7d] mb-4">AUDIT (INCOME TAX, GST)</h4>
                                <p className="text-slate-700">An audit of income tax and GST (Goods and Services Tax) involves a systematic review of financial records, transactions, and compliance with relevant tax laws. It ensures that the business is correctly reporting income, expenses, and tax liabilities. For income tax, the audit verifies accurate reporting of taxable income, deductions, and credits. For GST, it examines the proper collection, payment, and filing of taxes related to goods and services. The audit helps identify discrepancies, minimize tax risks, and ensure adherence to legal requirements.</p>
                            </div>
                            <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 shadow-lg border border-green-100">
                                <h4 className="text-xl font-bold text-[#123a7d] mb-4">INCOME TAX RETURN</h4>
                                <p className="text-slate-700">An Income Tax Return (ITR) is a formal document filed with the tax authorities by individuals or businesses to report their income, expenses, and tax liabilities for a specific financial year. It includes details of earnings, deductions, and taxes paid or owed. Filing an accurate ITR is required by law and helps determine whether additional taxes are due or if a refund is owed. It also serves as a record for financial transparency and compliance with tax regulations. Timely filing can prevent penalties and legal issues.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= GST & Company Registration ================= */}
            <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h3 className="text-3xl font-bold text-[#123a7d] mb-8">Registration Services</h3>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 shadow-lg border border-green-100">
                            <h4 className="text-2xl font-bold text-[#123a7d] mb-4">GST REGISTRATION & FILLING</h4>
                            <p className="text-slate-700 mb-4">GST Registration is mandatory for businesses with a turnover above the prescribed threshold, or for those engaged in inter-state supply of goods and services. Once registered, businesses must obtain a GSTIN (Goods and Services Tax Identification Number).</p>
                            <p className="text-slate-700">GST Filing involves submitting periodic returns to the government, including details of sales, purchases, input tax credits, and output tax liabilities. Businesses are required to file GST returns monthly or quarterly.</p>
                        </div>
                        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg border border-blue-100">
                            <h4 className="text-2xl font-bold text-[#123a7d] mb-4">PVT LTD COMPANY REGISTRATION</h4>
                            <p className="text-slate-700 mb-4">There are several important steps for Pvt Ltd company registration:</p>
                            <ol className="space-y-3 text-slate-700">
                                <li><strong>Name Reservation:</strong> The first step is to choose a unique name for the company. This is done through name reservation on the Ministry of Corporate Affairs (MCA) website.</li>
                                <li><strong>Digital Signature:</strong> It is necessary for the directors to obtain a Digital Signature Certificate (DSC) as the registration process is done online.</li>
                                <li><strong>Director Identification Number (DIN):</strong> A Director Identification Number (DIN) must be obtained for each director, which verifies their identity.</li>
                                <li><strong>Incorporation Documents:</strong> The Memorandum of Association (MOA) and Articles of Association (AOA) must be prepared for the company's incorporation. These documents outline the company's objectives and internal rules.</li>
                                <li><strong>Registration Application:</strong> Along with all the required documents, the Form SPICe (Simplified Proforma for Incorporating Company electronically) is submitted for registration.</li>
                            </ol>
                            <p className="text-slate-700 mt-4">(Simplified Proforma for Incorporating Company Electronically) bhar kar MCA ke portal par submit kiya jata hai. Registration ke baad, company ko Certificate of Incorporation prapt hota hai, jo uske legally functioning hone ka praman hota hai.</p>
                        </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-gradient-to-br from-pink-50 to-white rounded-2xl p-8 shadow-lg border border-pink-100">
                            <h4 className="text-2xl font-bold text-[#123a7d] mb-4">TDS RETURN</h4>
                            <p className="text-slate-700">TDS (Tax Deducted at Source) return is a document in which an employer or deductor provides information to the government about the TDS deducted from the employee or payee. This return is filed every quarter and includes details of the TDS amount, the deductee's information, and relevant challan numbers. Filing the TDS return is essential because it ensures tax compliance and allows the government to track tax revenue. If the TDS return is not filed on time, penalties may be imposed.</p>
                        </div>
                        <div className="bg-gradient-to-br from-yellow-50 to-white rounded-2xl p-8 shadow-lg border border-yellow-100">
                            <h4 className="text-2xl font-bold text-[#123a7d] mb-4">PROJECT REPORT</h4>
                            <p className="text-slate-700">A project report is a detailed document that outlines the objectives, scope, methodology, and expected outcomes of a specific project. It also includes details about the project's management, timeline, budget, and required resources. The project report helps stakeholders understand the viability and sustainability of the project, and it can also facilitate securing funding or approval. This report often includes a SWOT analysis (Strengths, Weaknesses, Opportunities, Threats).</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= Trust/NGO & Contractor License ================= */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h3 className="text-3xl font-bold text-[#123a7d] mb-8">Specialized Registration Services</h3>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 shadow-lg border border-green-100">
                            <h4 className="text-2xl font-bold text-[#123a7d] mb-4">TRUST / NGO REGISTRATION</h4>
                            <p className="text-slate-700 mb-4">To register an NGO (Non-Governmental Organization) in India, you need to follow specific steps. You have the option to register the NGO as a Trust, Society, or Section 8 Company. Here are some basic steps for Trust registration:</p>
                            <div>
                                <strong className="text-[#123a7d]">Trust Registration:</strong>
                                <ul className="mt-2 space-y-2 text-slate-700">
                                    <li><strong>Prepare the Trust Deed:</strong> The Trust Deed should include the name of the trust, its objectives, and details of the trustees.</li>
                                    <li><strong>Apply for Registration:</strong> You need to register the Trust Deed at the local sub-registrar's office. For this, you will require documents like identity proof and address proof.</li>
                                </ul>
                            </div>
                        </div>
                        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg border border-blue-100">
                            <h4 className="text-2xl font-bold text-[#123a7d] mb-4">CONTRACTOR LICENSE</h4>
                            <p className="text-slate-700 mb-4">A contractor license is an official authorization granted by a government authority, allowing an individual or business to perform contracting work, such as construction, remodeling, or other specialized services. It ensures that the contractor has the necessary skills, knowledge, and experience to carry out projects in compliance with legal and safety standards. To obtain a contractor license, applicants usually need to meet specific qualifications, including passing exams, providing proof of experience, and showing proof of insurance and bonding. Having a valid contractor license helps protect consumers by ensuring that the contractor adheres to industry standards and regulations.</p>
                            <div className="mt-4">
                                <strong className="text-[#123a7d]">To obtain a contractor license, you need to follow specific steps:</strong>
                                <div className="mt-3">
                                    <strong className="text-slate-700">Eligibility Criteria:</strong>
                                    <ul className="mt-2 space-y-1 text-slate-700">
                                        <li>• You must meet minimum educational qualifications and required work experience.</li>
                                        <li>• You should not have any previous legal issues, such as fraud or defaults.</li>
                                    </ul>
                                </div>
                                <div className="mt-3">
                                    <strong className="text-slate-700">Required Documents:</strong>
                                    <ul className="mt-2 space-y-1 text-slate-700">
                                        <li>• <strong>Identity Proof:</strong> Aadhaar card, PAN card, or any other government-issued ID.</li>
                                        <li>• <strong>Address Proof:</strong> Utility bill, passport, or rental agreement.</li>
                                        <li>• <strong>Education and Experience Certificates:</strong> Documents showing your educational qualifications and relevant work experience.</li>
                                        <li>• <strong>Bank Statement:</strong> To prove your financial stability.</li>
                                        <li>• <strong>Insurance Certificates:</strong> Documents related to liability insurance.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= DSC & University Services ================= */}
            <section className="py-20 bg-gradient-to-b from-white to-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h3 className="text-3xl font-bold text-[#123a7d] mb-8">Additional Services</h3>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 shadow-lg border border-green-100">
                            <h4 className="text-2xl font-bold text-[#123a7d] mb-4">DSC (DIGITAL SIGNATURE)</h4>
                            <p className="text-slate-700 mb-4">To obtain a Digital Signature Certificate (DSC), you need to follow specific steps. Here is the process and the required documents:</p>
                            <div className="space-y-4 text-slate-700">
                                <div>
                                    <strong className="text-[#123a7d]">Types of DSC:</strong>
                                    <ul className="mt-2 space-y-1">
                                        <li>• <strong>Class 1:</strong> For individual users, providing basic authentication.</li>
                                        <li>• <strong>Class 2:</strong> For individuals and organizations, offering a higher security level.</li>
                                        <li>• <strong>Class 3:</strong> For large organizations and government entities, providing the highest level of security.</li>
                                    </ul>
                                </div>
                                <div>
                                    <strong className="text-[#123a7d]">Eligibility Criteria:</strong>
                                    <p className="mt-2">You need to provide valid identity and address proof to apply for a DSC.</p>
                                </div>
                                <div>
                                    <strong className="text-[#123a7d]">Required Documents:</strong>
                                    <ul className="mt-2 space-y-1">
                                        <li>• <strong>Identity Proof:</strong> Aadhaar card, passport, voter ID, or PAN card.</li>
                                        <li>• <strong>Address Proof:</strong> Utility bill, bank statement, rental agreement, or passport.</li>
                                        <li>• <strong>Photograph:</strong> A recent passport-sized photograph.</li>
                                        <li>• <strong>Application Form:</strong> You must fill out the prescribed application form for DSC.</li>
                                    </ul>
                                </div>
                                <div>
                                    <strong className="text-[#123a7d]">Application Process:</strong>
                                    <ul className="mt-2 space-y-1">
                                        <li>• <strong>Choose a Certifying Authority (CA):</strong> In India, several certifying authorities are available, such as e-Mudhra, Sify, or NSDL. You can choose any authorized CA.</li>
                                        <li>• <strong>Online Application:</strong> Visit the CA's website and fill out the online application.</li>
                                        <li>• <strong>Payment of Fees:</strong> You will need to pay the application fee, which varies depending on the CA.</li>
                                        <li>• <strong>Verification Process:</strong> Your documents and application need to be verified. In some cases, in-person verification may be required.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gradient-to-br from-yellow-50 to-white rounded-2xl p-8 shadow-lg border border-yellow-100">
                            <h4 className="text-2xl font-bold text-[#123a7d] mb-4">UNIVERSITY, COLLEGE, RELATED ALL TYPE SERVICES</h4>
                            <p className="text-slate-700 mb-4">You can receive various services related to universities or colleges, such as admission processes, course selection, career counseling, scholarships, and placement services. Here are some common services and their steps:</p>
                            <div className="space-y-4 text-slate-700">
                                <div>
                                    <strong className="text-[#123a7d]">Admission Services:</strong>
                                    <ul className="mt-2 space-y-1">
                                        <li>• <strong>Application Process:</strong> You need to fill out online application forms on the official websites of universities and colleges for admission.</li>
                                        <li>• <strong>Entrance Exams:</strong> Many universities conduct entrance exams like JEE, NEET, CAT, etc. Coaching institutes are also available for preparing for these exams.</li>
                                        <li>• <strong>Document Verification:</strong> Required documents such as mark sheets, identity proof, and recommendation letters are verified during the admission process.</li>
                                    </ul>
                                </div>
                                <div>
                                    <strong className="text-[#123a7d]">Course Selection and Counseling:</strong>
                                    <ul className="mt-2 space-y-1">
                                        <li>• <strong>Career Counseling:</strong> Counseling services can help you choose suitable courses or career options.</li>
                                        <li>• <strong>Academic Guidance:</strong> Seeking guidance from professors or academic advisors helps you understand your course structure and subjects.</li>
                                    </ul>
                                </div>
                                <div>
                                    <strong className="text-[#123a7d]">Scholarship Services:</strong>
                                    <ul className="mt-2 space-y-1">
                                        <li>• <strong>Scholarship Application:</strong> You need to apply for merit-based or need-based scholarships. Universities list available scholarships on their websites.</li>
                                        <li>• <strong>Financial Aid:</strong> Some universities offer financial aid programs that help with tuition fees.</li>
                                    </ul>
                                </div>
                                <div>
                                    <strong className="text-[#123a7d]">Placement Services:</strong>
                                    <ul className="mt-2 space-y-1">
                                        <li>• <strong>Career Fairs:</strong> Colleges organize regular placement drives and career fairs, where companies directly hire students.</li>
                                        <li>• <strong>Resume Building and Interview Preparation:</strong> Placement cells organize resume writing workshops and mock interviews to help students prepare for job placements.</li>
                                    </ul>
                                </div>
                                <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                                    <p className="text-sm"><strong>Additional Tips:</strong> Each university and college may have different services, so it's important to check their official website for specific details.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ================= SERVICE CATALOG ================= */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-block bg-[#123a7d]/10 px-4 py-2 rounded-full mb-4">
                            <span className="text-[#123a7d] font-semibold text-sm">Complete Service List</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#123a7d] mb-4">
                            Service Catalog
                        </h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            Comprehensive solutions for all your business and compliance needs
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Startup & Registration",
                                items: [
                                    "Proprietorship / Partnership",
                                    "LLP / Pvt Ltd / OPC / Section 8",
                                    "GST / MSME (Udyam)",
                                    "IEC / FSSAI / Shop Act",
                                ],
                                image: msmeImage,
                                icon: "🏢",
                            },
                            {
                                title: "GST Compliance",
                                items: [
                                    "Registration & Amendments",
                                    "Monthly / Quarterly Returns",
                                    "GSTR-9 Annual Return",
                                    "Notice Reply Support",
                                ],
                                image: gstImage,
                                icon: "📋",
                            },
                            {
                                title: "Income Tax",
                                items: [
                                    "ITR-1 to ITR-7 Filing",
                                    "Business & Individual Returns",
                                    "TDS / TAN Services",
                                    "Notice Handling",
                                ],
                                image: incomeTaxImage,
                                icon: "📊",
                            },
                            {
                                title: "MCA Filings",
                                items: [
                                    "DIN eKYC",
                                    "Director / Office Change",
                                    "Annual Compliance",
                                    "MOA / AOA Amendment",
                                ],
                                image: digitalSignatureImage,
                                icon: "📝",
                            },
                            {
                                title: "Payroll & Statutory",
                                items: [
                                    "PF / ESI Returns",
                                    "Professional Tax",
                                    "Salary Structuring",
                                    "Bookkeeping",
                                ],
                                image: shopActImage,
                                icon: "💰",
                            },
                            {
                                title: "Advisory & Other",
                                items: [
                                    "Business Planning",
                                    "Digital Signatures",
                                    "Licensing Support",
                                    "Compliance Audit",
                                ],
                                image: auditImage,
                                icon: "🎯",
                            },
                        ].map((c, i) => (
                            <div
                                key={i}
                                className="group bg-gradient-to-br from-white to-slate-50 rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
                            >
                                <div className="relative h-40 rounded-xl mb-4 overflow-hidden">
                                    <img 
                                        src={c.image} 
                                        alt={c.title} 
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 right-3 text-3xl bg-white/90 rounded-full w-12 h-12 flex items-center justify-center">
                                        {c.icon}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-[#123a7d] mb-4">
                                    {c.title}
                                </h3>
                                <ul className="text-sm text-slate-600 space-y-2">
                                    {c.items.map((it, idx) => (
                                        <li key={idx} className="flex items-start gap-2">
                                            <span className="text-yellow-500 mt-1">✓</span>
                                            <span>{it}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-16">
                        <Link
                            to="/appointment"
                            className="inline-block bg-[#123a7d] text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:bg-[#0e5cd8] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            Book a Consultation →
                        </Link>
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
                        Contact us today to discuss your requirements and get expert guidance on all your tax, accounting, and compliance needs.
                    </p>
                    <Link
                        to="/appointment"
                        className="inline-block bg-yellow-400 text-[#123a7d] px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
                    >
                        Book Free Consultation →
                    </Link>
                </div>
            </section>

        </main>
    );
}
