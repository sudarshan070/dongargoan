"use client";

import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { Trash2, Upload } from "lucide-react";

interface GalleryItem {
    _id: string;
    title: string;
    images: { url: string; caption: string }[];
}

export default function GalleryPage() {
    const [galleries, setGalleries] = useState<GalleryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [newGalleryTitle, setNewGalleryTitle] = useState("");

    useEffect(() => {
        fetchGalleries();
    }, []);

    const fetchGalleries = async () => {
        try {
            const res = await fetch("/api/gallery");
            const data = await res.json();
            setGalleries(data);
        } catch (error) {
            toast.error("Failed to load galleries");
        } finally {
            setLoading(false);
        }
    };

    const handleCreateGallery = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newGalleryTitle) return;

        try {
            const res = await fetch("/api/gallery", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title: newGalleryTitle, images: [] }),
            });

            if (res.ok) {
                toast.success("Gallery created");
                setNewGalleryTitle("");
                fetchGalleries();
            }
        } catch (error) {
            toast.error("Failed to create gallery");
        }
    };

    const handleDeleteGallery = async (id: string) => {
        if (!confirm("Delete this gallery?")) return;
        try {
            const res = await fetch(`/api/gallery?id=${id}`, { method: "DELETE" });
            if (res.ok) {
                toast.success("Gallery deleted");
                fetchGalleries();
            }
        } catch (error) {
            toast.error("Failed to delete");
        }
    };

    // Note: Image upload logic for specific gallery would go here
    // For simplicity, we just show the structure. 
    // Real implementation would need a nested uploader for each gallery.

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Photo Gallery Management</h1>

            {/* Create New Gallery */}
            <div className="rounded-lg border bg-white p-6 shadow-sm">
                <h2 className="mb-4 text-lg font-semibold">Create New Album</h2>
                <form onSubmit={handleCreateGallery} className="flex gap-4">
                    <input
                        type="text"
                        placeholder="Album Title (e.g., Ganpati Festival 2023)"
                        value={newGalleryTitle}
                        onChange={(e) => setNewGalleryTitle(e.target.value)}
                        className="flex-1 rounded-md border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                        required
                    />
                    <button
                        type="submit"
                        className="rounded-md bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
                    >
                        Create
                    </button>
                </form>
            </div>

            {/* Gallery List */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {galleries.map((gallery) => (
                    <div key={gallery._id} className="relative rounded-lg border bg-white p-4 shadow-sm">
                        <div className="mb-4 flex items-start justify-between">
                            <h3 className="font-semibold text-gray-800">{gallery.title}</h3>
                            <button
                                onClick={() => handleDeleteGallery(gallery._id)}
                                className="text-red-500 hover:text-red-700"
                            >
                                <Trash2 className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="aspect-video w-full rounded-md bg-gray-100 flex items-center justify-center text-gray-400">
                            {gallery.images.length > 0 ? (
                                <img src={gallery.images[0].url} alt="" className="h-full w-full object-cover rounded-md" />
                            ) : (
                                <span className="text-sm">No images</span>
                            )}
                        </div>
                        <div className="mt-4 text-sm text-gray-500">
                            {gallery.images.length} photos
                        </div>
                        {/* Add Upload Button here later */}
                    </div>
                ))}
            </div>
        </div>
    );
}
