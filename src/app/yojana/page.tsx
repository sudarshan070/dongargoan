"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ChevronRight, ExternalLink } from "lucide-react";
import { staticSchemes, Scheme } from "@/lib/data/staticSchemes";

export default function YojanaPage() {
    const [schemes, setSchemes] = useState<Scheme[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);

    useEffect(() => {
        const fetchSchemes = async () => {
            try {
                const res = await fetch("/api/schemes");
                const data: Scheme[] = await res.json();

                // Create a map of static schemes by title for easy lookup
                const schemeMap = new Map<string, Scheme>();
                staticSchemes.forEach(s => schemeMap.set(s.title, s));

                // Override with dynamic schemes (if title matches, or just add them)
                // Actually, if we want to "edit" them, we should match by title.
                // If the user changes the title in CMS, it becomes a new scheme effectively, 
                // unless we had a stable ID. But static IDs are "static-X".
                // If a DB scheme exists, we prioritize it.

                // Strategy: Start with static schemes. 
                // If a DB scheme has the same title as a static one, replace it.
                // If a DB scheme is new, add it.

                data.forEach(dbScheme => {
                    // Check if this DB scheme matches a static one by title
                    // If so, it replaces the static one (effectively "edited")
                    // If not, it's a new scheme.
                    schemeMap.set(dbScheme.title, dbScheme);
                });

                // Convert map back to array. 
                // We want to preserve the order of static schemes if possible, and append new ones.
                // But Map iteration order is insertion order. 
                // Let's try to keep static order.

                const mergedSchemes: Scheme[] = [];
                const processedTitles = new Set<string>();

                // First, add schemes that correspond to static ones (either original or overridden)
                staticSchemes.forEach(staticS => {
                    if (schemeMap.has(staticS.title)) {
                        mergedSchemes.push(schemeMap.get(staticS.title)!);
                        processedTitles.add(staticS.title);
                    }
                });

                // Then add any remaining schemes from DB that weren't in static list
                data.forEach(dbScheme => {
                    if (!processedTitles.has(dbScheme.title)) {
                        mergedSchemes.push(dbScheme);
                    }
                });

                setSchemes(mergedSchemes);

                // Select the first non-external scheme by default
                const firstContentScheme = mergedSchemes.find(s => !s.isExternal);
                if (firstContentScheme) {
                    setSelectedScheme(firstContentScheme);
                }
            } catch (err) {
                console.error(err);
                // Fallback to static schemes if API fails
                setSchemes(staticSchemes);
                if (staticSchemes.length > 0) setSelectedScheme(staticSchemes[0]);
            } finally {
                setLoading(false);
            }
        };

        fetchSchemes();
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
                            <div className="text-center py-4 text-gray-500">Loading...</div>
                        ) : (
                            schemes.map((scheme) => (
                                scheme.isExternal ? (
                                    <a
                                        key={scheme._id}
                                        href={scheme.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-left font-medium transition-colors bg-white text-gray-700 hover:bg-orange-50 border border-transparent hover:border-orange-200"
                                    >
                                        {scheme.title}
                                        <ExternalLink className="h-4 w-4 text-gray-400" />
                                    </a>
                                ) : (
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
                                )
                            ))
                        )}
                    </div>

                    {/* Content Area */}
                    <div className="lg:col-span-3">
                        <div className="bg-white rounded-xl p-8 shadow-sm min-h-[400px]">
                            {selectedScheme ? (
                                <div className="prose prose-orange max-w-none">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-6">{selectedScheme.title}</h2>
                                    <div dangerouslySetInnerHTML={{ __html: selectedScheme.content || '' }} />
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
