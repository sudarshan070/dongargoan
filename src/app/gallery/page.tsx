"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface GalleryItem {
    _id: string;
    title: string;
    images: { url: string; caption: string }[];
}

export default function GalleryPage() {
    const [galleries, setGalleries] = useState<GalleryItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/gallery")
            .then((res) => res.json())
            .then((data) => setGalleries(data))
            .catch((err) => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <main className="min-h-screen flex flex-col bg-gray-50">
            <Header />

            <div className="container mx-auto px-4 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-gray-900">फोटो गॅलरी</h1>
                    <div className="mt-2 h-1 w-20 bg-orange-500 mx-auto rounded-full"></div>
                </div>

                {loading ? (
                    <div className="text-center">Loading...</div>
                ) : (
                    <div className="space-y-12">
                        {galleries.map((gallery) => (
                            <div key={gallery._id}>
                                <h2 className="text-xl font-bold text-gray-800 mb-6 border-l-4 border-orange-500 pl-4">
                                    {gallery.title}
                                </h2>
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {gallery.images.map((img, idx) => (
                                        <div key={idx} className="group relative aspect-square overflow-hidden rounded-lg bg-gray-200 cursor-pointer">
                                            <img
                                                src={img.url}
                                                alt={img.caption || gallery.title}
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                        {galleries.length === 0 && (
                            <div className="text-center text-gray-500">
                                सध्या कोणतेही फोटो उपलब्ध नाहीत.
                            </div>
                        )}
                    </div>
                )}
            </div>

            <Footer />
        </main>
    );
}
