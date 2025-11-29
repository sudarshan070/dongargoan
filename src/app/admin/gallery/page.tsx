"use client";

import { useState, useEffect, useRef } from "react";
import { toast } from "react-hot-toast";
import { Trash2, Upload, Plus, X } from "lucide-react";

interface GalleryItem {
    _id: string;
    title: string;
    images: { url: string; caption: string }[];
}

export default function GalleryPage() {
    const [galleries, setGalleries] = useState<GalleryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState<string | null>(null); // ID of gallery being uploaded to
    const [newGalleryTitle, setNewGalleryTitle] = useState("");
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [selectedGalleryId, setSelectedGalleryId] = useState<string | null>(null);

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

    const handleFileSelect = (galleryId: string) => {
        setSelectedGalleryId(galleryId);
        fileInputRef.current?.click();
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file || !selectedGalleryId) return;

        setUploading(selectedGalleryId);
        const formData = new FormData();
        formData.append("file", file);

        try {
            // 1. Upload Image
            const uploadRes = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });
            const uploadData = await uploadRes.json();

            if (!uploadData.url) throw new Error("Upload failed");

            // 2. Add to Gallery
            const updateRes = await fetch("/api/gallery", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: selectedGalleryId,
                    image: { url: uploadData.url, caption: "" }
                }),
            });

            if (updateRes.ok) {
                toast.success("Image added successfully");
                fetchGalleries();
            } else {
                throw new Error("Failed to update gallery");
            }
        } catch (error) {
            console.error(error);
            toast.error("Failed to add image");
        } finally {
            setUploading(null);
            setSelectedGalleryId(null);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    const handleDeleteImage = async (galleryId: string, imageUrl: string) => {
        if (!confirm("Delete this image?")) return;
        try {
            const res = await fetch("/api/gallery", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: galleryId, imageUrl }),
            });

            if (res.ok) {
                toast.success("Image deleted");
                fetchGalleries();
                // Update local state if viewing gallery
                if (selectedGalleryId === galleryId) {
                    const updatedGalleries = galleries.map(g => {
                        if (g._id === galleryId) {
                            return { ...g, images: g.images.filter(img => img.url !== imageUrl) };
                        }
                        return g;
                    });
                    setGalleries(updatedGalleries);
                }
            } else {
                throw new Error("Failed to delete image");
            }
        } catch (error) {
            toast.error("Failed to delete image");
        }
    };

    const [viewingGallery, setViewingGallery] = useState<GalleryItem | null>(null);

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Photo Gallery Management</h1>

            {/* Hidden File Input */}
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
            />

            {/* Image Management Modal */}
            {viewingGallery && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-4xl rounded-lg bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-xl font-bold">{viewingGallery.title} - Manage Photos</h2>
                            <button
                                onClick={() => setViewingGallery(null)}
                                className="rounded-full p-1 hover:bg-gray-100"
                            >
                                <X className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                            {galleries.find(g => g._id === viewingGallery._id)?.images.map((img, idx) => (
                                <div key={idx} className="relative group aspect-square rounded-lg border overflow-hidden">
                                    <img src={img.url} alt="" className="h-full w-full object-cover" />
                                    <button
                                        onClick={() => handleDeleteImage(viewingGallery._id, img.url)}
                                        className="absolute top-2 right-2 rounded-full bg-white/90 p-1.5 text-red-600 opacity-0 shadow-sm transition-opacity hover:bg-white group-hover:opacity-100"
                                        title="Delete Image"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}

                            {/* Add Photo Button in Modal */}
                            <button
                                onClick={() => handleFileSelect(viewingGallery._id)}
                                className="flex aspect-square flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 hover:border-blue-500 hover:bg-blue-50"
                            >
                                <Plus className="h-8 w-8 text-gray-400" />
                                <span className="mt-2 text-sm text-gray-500">Add Photo</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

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
                    <div key={gallery._id} className="relative flex flex-col rounded-lg border bg-white p-4 shadow-sm">
                        <div className="mb-4 flex items-start justify-between">
                            <h3 className="font-semibold text-gray-800">{gallery.title}</h3>
                            <button
                                onClick={() => handleDeleteGallery(gallery._id)}
                                className="text-red-500 hover:text-red-700"
                            >
                                <Trash2 className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="aspect-video w-full rounded-md bg-gray-100 flex items-center justify-center text-gray-400 overflow-hidden mb-4 relative group">
                            {gallery.images.length > 0 ? (
                                <img src={gallery.images[0].url} alt="" className="h-full w-full object-cover" />
                            ) : (
                                <span className="text-sm">No images</span>
                            )}

                            {/* Overlay with count */}
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-white font-medium">{gallery.images.length} Photos</span>
                            </div>
                        </div>

                        <div className="mt-auto pt-4 border-t flex justify-between items-center">
                            <button
                                onClick={() => setViewingGallery(gallery)}
                                className="text-sm cursor-pointer font-medium text-blue-600 hover:text-blue-700"
                            >
                                View Photos ({gallery.images.length})
                            </button>
                            <button
                                onClick={() => handleFileSelect(gallery._id)}
                                disabled={uploading === gallery._id}
                                className="flex items-center gap-2 cursor-pointer text-sm font-medium text-blue-600 hover:text-blue-700 disabled:opacity-50"
                            >
                                {uploading === gallery._id ? (
                                    "Uploading..."
                                ) : (
                                    <>
                                        <Upload className="h-4 w-4" />
                                        Add Photo
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
