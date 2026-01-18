import { useEffect, useState } from "react";

const GalleryPage = () => {
    const [images, setImages] = useState([]);
    const [category, setCategory] = useState("all");

    useEffect(() => {
        fetch("http://localhost:5000/api/gallery")
            .then(res => res.json())
            .then(setImages);
    }, []);

    const categories = ["all", ...new Set(images.map(i => i.category))];
    const filtered =
        category === "all"
            ? images
            : images.filter(i => i.category === category);

    return (
        <div className="max-w-7xl mx-auto px-5 py-10">
            <h1 className="text-3xl font-bold mb-6">Gallery</h1>

            {/* Filters */}
            <div className="flex gap-3 mb-6 flex-wrap">
                {categories.map(c => (
                    <button
                        key={c}
                        onClick={() => setCategory(c)}
                        className={`px-4 py-2 rounded-full border text-sm
              ${category === c ? "bg-blue-700 text-white" : "bg-blue-50"}`}
                    >
                        {c}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filtered.map(img => (
                    <div key={img._id} className="shadow rounded-xl overflow-hidden">
                        <img
                            src={img.imageUrl}
                            alt={img.title}
                            className="h-56 w-full object-cover"
                        />
                        <div className="p-3">
                            <h3 className="font-semibold">{img.title}</h3>
                            <p className="text-sm text-gray-500 capitalize">
                                {img.category}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default GalleryPage;
