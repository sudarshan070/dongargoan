"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ChevronRight } from "lucide-react";

interface Scheme {
    _id: string;
    title: string;
    slug: string;
    content: string;
}

export default function YojanaPage() {
    const [schemes, setSchemes] = useState<Scheme[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);

    useEffect(() => {
        fetch("/api/schemes")
            .then((res) => res.json())
            .then((data) => {
                setSchemes(data);
                if (data.length > 0) setSelectedScheme(data[0]);
            })
            .catch((err) => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <main className="min-h-screen flex flex-col bg-gray-50">
            <Header />

            <div className="container mx-auto px-4 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-gray-900">शासकीय योजना</h1>
                    <div className="mt-2 h-1 w-20 bg-orange-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid gap-8 lg:grid-cols-4">
                    {/* Sidebar List */}
                    <div className="lg:col-span-1 space-y-2">
                        {loading ? (
                            <div>Loading...</div>
                        ) : (
                            schemes.map((scheme) => (
                                <button
                                    key={scheme._id}
                                    onClick={() => setSelectedScheme(scheme)}
                                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-left font-medium transition-colors ${selectedScheme?._id === scheme._id
                                            ? "bg-orange-600 text-white shadow-md"
                                            : "bg-white text-gray-700 hover:bg-orange-50"
                                        }`}
                                >
                                    {scheme.title}
                                    <ChevronRight className={`h-4 w-4 ${selectedScheme?._id === scheme._id ? "text-white" : "text-gray-400"}`} />
                                </button>
                            ))
                        )}
                        {/* Static Fallback if no dynamic schemes */}
                        {!loading && schemes.length === 0 && (
                            <>
                                <div className="px-4 py-3 bg-white rounded-lg text-gray-500">
                                    प्रधानमंत्री आवास योजना
                                </div>
                                <div className="px-4 py-3 bg-white rounded-lg text-gray-500">
                                    जल जीवन मिशन
                                </div>
                            </>
                        )}
                    </div>

                    {/* Content Area */}
                    <div className="lg:col-span-3">
                        <div className="bg-white rounded-xl p-8 shadow-sm min-h-[400px]">
                            {selectedScheme ? (
                                <div className="prose prose-orange max-w-none">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-6">{selectedScheme.title}</h2>
                                    <div dangerouslySetInnerHTML={{ __html: selectedScheme.content }} />
                                </div>
                            ) : (
                                <div className="flex h-full items-center justify-center text-gray-400">
                                    कृपया डाव्या बाजूने योजना निवडा.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
