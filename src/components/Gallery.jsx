import React, { useState } from "react";

// Import WhatsApp images (Awards & Events)
import whatsappImg1 from "../assets/WhatsApp Image 2025-12-31 at 01.55.47 (1).jpeg";
import whatsappImg2 from "../assets/WhatsApp Image 2025-12-31 at 01.55.47 (2).jpeg";
import whatsappImg3 from "../assets/WhatsApp Image 2025-12-31 at 01.55.47 (3).jpeg";
import whatsappImg4 from "../assets/WhatsApp Image 2025-12-31 at 01.55.47.jpeg";
import whatsappImg5 from "../assets/WhatsApp Image 2025-12-31 at 01.55.48 (1).jpeg";
import whatsappImg6 from "../assets/WhatsApp Image 2025-12-31 at 01.55.48 (2).jpeg";
import whatsappImg7 from "../assets/WhatsApp Image 2025-12-31 at 01.55.48 (3).jpeg";
import whatsappImg8 from "../assets/WhatsApp Image 2025-12-31 at 01.55.48.jpeg";
import whatsappImg9 from "../assets/WhatsApp Image 2025-12-31 at 01.55.49 (1).jpeg";
import whatsappImg10 from "../assets/WhatsApp Image 2025-12-31 at 01.55.49 (2).jpeg";
import whatsappImg11 from "../assets/WhatsApp Image 2025-12-31 at 01.55.49 (3).jpeg";
import whatsappImg12 from "../assets/WhatsApp Image 2025-12-31 at 01.55.49 (4).jpeg";
import whatsappImg13 from "../assets/WhatsApp Image 2025-12-31 at 01.55.49 (5).jpeg";
import whatsappImg14 from "../assets/WhatsApp Image 2025-12-31 at 01.55.49.jpeg";
import whatsappImg15 from "../assets/WhatsApp Image 2025-12-31 at 01.55.50 (1).jpeg";
import whatsappImg16 from "../assets/WhatsApp Image 2025-12-31 at 01.55.50.jpeg";
import whatsappImg17 from "../assets/WhatsApp Image 2025-12-31 at 01.55.51 (1).jpeg";
import whatsappImg18 from "../assets/WhatsApp Image 2025-12-31 at 01.55.51.jpeg";
import whatsappImg19 from "../assets/WhatsApp Image 2025-12-31 at 01.56.27.jpeg";
import whatsappImg20 from "../assets/WhatsApp Image 2025-12-31 at 01.57.35 (1).jpeg";
import whatsappImg21 from "../assets/WhatsApp Image 2025-12-31 at 01.57.35.jpeg";

function Gallery() {
    const [selectedCategory, setSelectedCategory] = useState("all");

    const galleryItems = [
        {
            id: 1,
            title: "Award Ceremony 2024",
            category: "awards",
            image: whatsappImg1,
        },
        {
            id: 2,
            title: "Buxar Icon Award 2024",
            category: "awards",
            image: whatsappImg2,
        },
        {
            id: 3,
            title: "Award Presentation",
            category: "awards",
            image: whatsappImg3,
        },
        {
            id: 4,
            title: "Guest of Honour Award",
            category: "awards",
            image: whatsappImg4,
        },
        {
            id: 5,
            title: "Humanitarian Excellence Award",
            category: "awards",
            image: whatsappImg5,
        },
        {
            id: 6,
            title: "Award Ceremony Event",
            category: "awards",
            image: whatsappImg6,
        },
        {
            id: 7,
            title: "Sitamarhi Award 2024",
            category: "awards",
            image: whatsappImg7,
        },
        {
            id: 8,
            title: "Award Recognition",
            category: "awards",
            image: whatsappImg8,
        },
        {
            id: 9,
            title: "Icon Award Ceremony",
            category: "awards",
            image: whatsappImg9,
        },
        {
            id: 10,
            title: "Award Presentation Event",
            category: "awards",
            image: whatsappImg10,
        },
        {
            id: 11,
            title: "Human Rights Award",
            category: "awards",
            image: whatsappImg11,
        },
        {
            id: 12,
            title: "Award Ceremony 2025",
            category: "awards",
            image: whatsappImg12,
        },
        {
            id: 13,
            title: "Achievement Award",
            category: "awards",
            image: whatsappImg13,
        },
        {
            id: 14,
            title: "Award Event",
            category: "awards",
            image: whatsappImg14,
        },
        {
            id: 15,
            title: "Award Ceremony",
            category: "awards",
            image: whatsappImg15,
        },
        {
            id: 16,
            title: "Recognition Award",
            category: "awards",
            image: whatsappImg16,
        },
        {
            id: 17,
            title: "Award Presentation Ceremony",
            category: "awards",
            image: whatsappImg17,
        },
        {
            id: 18,
            title: "Event Participation",
            category: "events",
            image: whatsappImg18,
        },
        {
            id: 19,
            title: "School Event",
            category: "events",
            image: whatsappImg19,
        },
        {
            id: 20,
            title: "Community Event",
            category: "events",
            image: whatsappImg20,
        },
        {
            id: 21,
            title: "Public Event",
            category: "events",
            image: whatsappImg21,
        },
    ];

    const categories = ["all", "awards", "events"];

    const filteredItems =
        selectedCategory === "all"
            ? galleryItems
            : galleryItems.filter((item) => item.category === selectedCategory);

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12">
            <div className="max-w-7xl mx-auto px-6">
                <h1 className="text-4xl font-bold text-center text-[#123a7d] mb-4">
                    Our Gallery
                </h1>
                <p className="text-center text-slate-600 mb-10">
                    Explore our awards and events
                </p>

                {/* Category Filters */}
                <div className="flex flex-wrap justify-center gap-3 mb-10">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-6 py-2 rounded-full font-semibold text-sm transition-all ${
                                selectedCategory === cat
                                    ? "bg-[#123a7d] text-white shadow-lg"
                                    : "bg-white text-[#123a7d] border-2 border-[#123a7d] hover:bg-[#123a7d] hover:text-white"
                            }`}
                        >
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </button>
                    ))}
                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredItems.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                        >
                            <div className="h-64 overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {filteredItems.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-slate-600">No images found in this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Gallery;
