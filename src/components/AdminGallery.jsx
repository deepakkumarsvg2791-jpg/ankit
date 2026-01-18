import { useEffect, useState } from "react";

const AdminGallery = () => {
    const [gallery, setGallery] = useState([]);
    const [form, setForm] = useState({
        title: "",
        category: "",
        imageUrl: ""
    });

    const loadData = () =>
        fetch("http://localhost:5000/api/gallery")
            .then(res => res.json())
            .then(setGallery);

    useEffect(loadData, []);

    const submit = async () => {
        await fetch("http://localhost:5000/api/gallery", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });
        setForm({ title: "", category: "", imageUrl: "" });
        loadData();
    };

    const remove = async id => {
        await fetch(`http://localhost:5000/api/gallery/${id}`, {
            method: "DELETE",
        });
        loadData();
    };

    return (
        <div className="max-w-5xl mx-auto px-5 py-10">
            <h1 className="text-2xl font-bold mb-6">Admin – Gallery</h1>

            {/* Form */}
            <div className="bg-white shadow p-4 rounded-xl mb-6 grid gap-3">
                <input
                    placeholder="Title"
                    className="border p-2 rounded"
                    value={form.title}
                    onChange={e => setForm({ ...form, title: e.target.value })}
                />
                <input
                    placeholder="Category"
                    className="border p-2 rounded"
                    value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })}
                />
                <input
                    placeholder="Image URL"
                    className="border p-2 rounded"
                    value={form.imageUrl}
                    onChange={e => setForm({ ...form, imageUrl: e.target.value })}
                />
                <button
                    onClick={submit}
                    className="bg-blue-700 text-white py-2 rounded"
                >
                    Add Image
                </button>
            </div>

            {/* List */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {gallery.map(i => (
                    <div key={i._id} className="border rounded-xl overflow-hidden">
                        <img src={i.imageUrl} className="h-40 w-full object-cover" />
                        <div className="p-2 text-sm">
                            <p>{i.title}</p>
                            <button
                                onClick={() => remove(i._id)}
                                className="text-red-600 text-xs mt-1"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminGallery;
