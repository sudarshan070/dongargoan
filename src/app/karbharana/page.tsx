"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ChevronDown, ExternalLink } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function KarbharanaPage() {
    return (
        <main className="min-h-screen flex flex-col bg-gray-50">
            <Header />

            <div className="container mx-auto px-4 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-gray-900">कर भरणा व अहवाल</h1>
                    <div className="mt-2 h-1 w-20 bg-orange-500 mx-auto rounded-full"></div>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {/* Accordion 1: Tax Report */}
                    <Accordion title="वार्षिक कर वसूली अहवाल (2023-24)">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 border">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">तपशील</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">घरपट्टी</th>
                                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">पाणीपट्टी</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    <tr>
                                        <td className="px-4 py-2 text-sm font-medium text-gray-900">मागील बाकी</td>
                                        <td className="px-4 py-2 text-sm text-gray-500">₹ 0</td>
                                        <td className="px-4 py-2 text-sm text-gray-500">₹ 0</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-2 text-sm font-medium text-gray-900">चालू मागणी</td>
                                        <td className="px-4 py-2 text-sm text-gray-500">₹ 0</td>
                                        <td className="px-4 py-2 text-sm text-gray-500">₹ 0</td>
                                    </tr>
                                    <tr>
                                        <td className="px-4 py-2 text-sm font-medium text-gray-900">एकूण वसूली</td>
                                        <td className="px-4 py-2 text-sm text-green-600 font-bold">₹ 0</td>
                                        <td className="px-4 py-2 text-sm text-green-600 font-bold">₹ 0</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </Accordion>

                    {/* Accordion 2: Online Payment */}
                    <Accordion title="ऑनलाइन पेमेंट">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <a
                                href="#"
                                target="_blank"
                                className="flex flex-col items-center justify-center p-6 bg-blue-50 rounded-xl border border-blue-100 hover:bg-blue-100 transition-colors group"
                            >
                                <div className="h-12 w-12 bg-blue-500 rounded-full flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform">
                                    <ExternalLink className="h-6 w-6" />
                                </div>
                                <span className="font-bold text-blue-700">घरपट्टी भरा</span>
                            </a>

                            <a
                                href="#"
                                target="_blank"
                                className="flex flex-col items-center justify-center p-6 bg-green-50 rounded-xl border border-green-100 hover:bg-green-100 transition-colors group"
                            >
                                <div className="h-12 w-12 bg-green-500 rounded-full flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform">
                                    <ExternalLink className="h-6 w-6" />
                                </div>
                                <span className="font-bold text-green-700">पाणीपट्टी भरा</span>
                            </a>
                        </div>
                    </Accordion>
                </div>
            </div>

            <Footer />
        </main>
    );
}

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border rounded-lg bg-white overflow-hidden shadow-sm">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex w-full items-center justify-between px-6 py-4 text-left font-bold text-gray-800 hover:bg-gray-50"
            >
                {title}
                <ChevronDown className={cn("h-5 w-5 transition-transform", isOpen && "rotate-180")} />
            </button>
            <div
                className={cn(
                    "px-6 transition-all duration-300 ease-in-out overflow-hidden",
                    isOpen ? "max-h-[500px] py-4 opacity-100" : "max-h-0 py-0 opacity-0"
                )}
            >
                {children}
            </div>
        </div>
    );
}
