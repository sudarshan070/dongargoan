"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FileText, Download, Loader2 } from "lucide-react";

interface Beneficiary {
    _id: string;
    title: string;
    category: string;
    pdfUrl: string;
    createdAt: string;
}

const CATEGORIES = [
    { id: "divyang", label: "दिव्यांग लाभार्थी जि. प. / पं स्तर" },
    { id: "gram", label: "दिव्यांग लाभार्थी ग्रामस्तर" },
    { id: "sc", label: "१५-मागासवर्गीय-लाभार्थी" },
    { id: "social", label: "समाजकल्याण-लाभार्थी" },
    { id: "ujwala", label: "उज्वला-योजना-लाभार्थी" },
    { id: "pmkisan", label: "पीएम किसान लाभार्थी" },
];

export default function LabharthiPage() {
    const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch("/api/beneficiary");
                const data = await res.json();
                setBeneficiaries(data);
            } catch (error) {
                console.error("Failed to fetch data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const getLatestFile = (categoryId: string) => {
        const categoryFiles = beneficiaries.filter(b => b.category === categoryId);
        if (categoryFiles.length === 0) return null;
        // Sort by date desc
        return categoryFiles.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0];
    };

    return (
        <main className="min-h-screen flex flex-col bg-gray-50">
            <Header />

            <div className="container mx-auto px-4 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-gray-900">लाभार्थी यादी</h1>
                    <div className="mt-2 h-1 w-20 bg-orange-500 mx-auto rounded-full"></div>
                </div>

                {loading ? (
                    <div className="flex justify-center py-12">
                        <Loader2 className="h-8 w-8 animate-spin text-orange-600" />
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {CATEGORIES.map((cat) => {
                            const latestFile = getLatestFile(cat.id);

                            return (
                                <div key={cat.id} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                                            <FileText className="h-6 w-6" />
                                        </div>
                                        {latestFile && (
                                            <a
                                                href={latestFile.pdfUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-gray-400 hover:text-gray-600"
                                            >
                                                <Download className="h-5 w-5" />
                                            </a>
                                        )}
                                    </div>
                                    <h3 className="font-bold text-gray-900 mb-2">{cat.label}</h3>
                                    <p className="text-sm text-gray-500 mb-4">
                                        {latestFile
                                            ? `शेवटचे अपडेट: ${new Date(latestFile.createdAt).toLocaleDateString("en-IN")}`
                                            : "माहिती उपलब्ध नाही"
                                        }
                                    </p>
                                    {latestFile ? (
                                        <a
                                            href={latestFile.pdfUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="block w-full text-center rounded-lg bg-orange-50 py-2 text-sm font-medium text-orange-700 hover:bg-orange-100 transition-colors"
                                        >
                                            यादी पहा
                                        </a>
                                    ) : (
                                        <button
                                            disabled
                                            className="block w-full text-center rounded-lg bg-gray-50 py-2 text-sm font-medium text-gray-400 cursor-not-allowed"
                                        >
                                            लवकरच उपलब्ध
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            <Footer />
        </main>
    );
}
