"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ChevronDown, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function KarbharanaPage() {
    const [content, setContent] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/content?section=karbharana")
            .then((res) => res.json())
            .then((data) => {
                setContent(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    const reports = content?.metadata?.reports || [];
    const houseTaxQr = content?.metadata?.houseTaxQr;
    const waterTaxQr = content?.metadata?.waterTaxQr;

    return (
        <main className="min-h-screen flex flex-col bg-gray-50">
            <Header />

            <div className="container mx-auto px-4 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-gray-900">कर भरणा व अहवाल</h1>
                    <div className="mt-2 h-1 w-20 bg-orange-500 mx-auto rounded-full"></div>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {/* Dynamic Tax Reports */}
                    {loading ? (
                        <div className="text-center py-8">Loading reports...</div>
                    ) : reports.length > 0 ? (
                        reports.map((report: any, index: number) => (
                            <Accordion key={index} title={`वार्षिक कर वसूली अहवाल (${report.year})`}>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200 border text-center">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th colSpan={3} className="px-2 py-2 text-xs font-bold text-gray-700 uppercase border-r border-b">घर कर (House Tax)</th>
                                                <th colSpan={3} className="px-2 py-2 text-xs font-bold text-gray-700 uppercase border-r border-b">दिवा कर (Light Tax)</th>
                                                <th colSpan={3} className="px-2 py-2 text-xs font-bold text-gray-700 uppercase border-r border-b">आरोग्य कर (Health Tax)</th>
                                                <th colSpan={3} className="px-2 py-2 text-xs font-bold text-gray-700 uppercase border-b">पाणी कर (Water Tax)</th>
                                            </tr>
                                            <tr className="bg-gray-100">
                                                {/* House Tax Sub-headers */}
                                                <th className="px-2 py-1 text-[10px] font-medium text-gray-500 border-r">थकबाकी</th>
                                                <th className="px-2 py-1 text-[10px] font-medium text-gray-500 border-r">चालू</th>
                                                <th className="px-2 py-1 text-[10px] font-medium text-gray-500 border-r">एकूण</th>
                                                {/* Light Tax Sub-headers */}
                                                <th className="px-2 py-1 text-[10px] font-medium text-gray-500 border-r">थकबाकी</th>
                                                <th className="px-2 py-1 text-[10px] font-medium text-gray-500 border-r">चालू</th>
                                                <th className="px-2 py-1 text-[10px] font-medium text-gray-500 border-r">एकूण</th>
                                                {/* Health Tax Sub-headers */}
                                                <th className="px-2 py-1 text-[10px] font-medium text-gray-500 border-r">थकबाकी</th>
                                                <th className="px-2 py-1 text-[10px] font-medium text-gray-500 border-r">चालू</th>
                                                <th className="px-2 py-1 text-[10px] font-medium text-gray-500 border-r">एकूण</th>
                                                {/* Water Tax Sub-headers */}
                                                <th className="px-2 py-1 text-[10px] font-medium text-gray-500 border-r">थकबाकी</th>
                                                <th className="px-2 py-1 text-[10px] font-medium text-gray-500 border-r">चालू</th>
                                                <th className="px-2 py-1 text-[10px] font-medium text-gray-500">एकूण</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            <tr>
                                                {/* House Tax Data */}
                                                <td className="px-2 py-2 text-sm text-gray-700 border-r">{report.houseTax?.prev || 0}</td>
                                                <td className="px-2 py-2 text-sm text-gray-700 border-r">{report.houseTax?.current || 0}</td>
                                                <td className="px-2 py-2 text-sm font-bold text-gray-900 border-r">{report.houseTax?.total || 0}</td>
                                                {/* Light Tax Data */}
                                                <td className="px-2 py-2 text-sm text-gray-700 border-r">{report.lightTax?.prev || 0}</td>
                                                <td className="px-2 py-2 text-sm text-gray-700 border-r">{report.lightTax?.current || 0}</td>
                                                <td className="px-2 py-2 text-sm font-bold text-gray-900 border-r">{report.lightTax?.total || 0}</td>
                                                {/* Health Tax Data */}
                                                <td className="px-2 py-2 text-sm text-gray-700 border-r">{report.healthTax?.prev || 0}</td>
                                                <td className="px-2 py-2 text-sm text-gray-700 border-r">{report.healthTax?.current || 0}</td>
                                                <td className="px-2 py-2 text-sm font-bold text-gray-900 border-r">{report.healthTax?.total || 0}</td>
                                                {/* Water Tax Data */}
                                                <td className="px-2 py-2 text-sm text-gray-700 border-r">{report.waterTax?.prev || 0}</td>
                                                <td className="px-2 py-2 text-sm text-gray-700 border-r">{report.waterTax?.current || 0}</td>
                                                <td className="px-2 py-2 text-sm font-bold text-gray-900">{report.waterTax?.total || 0}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </Accordion>
                        ))
                    ) : (
                        <div className="text-center py-8 text-gray-500">अहवाल उपलब्ध नाही.</div>
                    )}

                    {/* Accordion 2: Online Payment */}
                    <Accordion title="ऑनलाइन पेमेंट">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="flex flex-col items-center justify-center p-6 bg-blue-50 rounded-xl border border-blue-100 hover:bg-blue-100 transition-colors group">
                                <div className="h-32 w-32 bg-white rounded-lg flex items-center justify-center mb-3 overflow-hidden border">
                                    {houseTaxQr ? (
                                        <img src={houseTaxQr} alt="House Tax QR" className="h-full w-full object-contain" />
                                    ) : (
                                        <ExternalLink className="h-8 w-8 text-blue-300" />
                                    )}
                                </div>
                                <span className="font-bold text-blue-700">घरपट्टी भरा</span>
                                <p className="text-xs text-blue-600 mt-1">QR कोड स्कॅन करा</p>
                            </div>

                            <div className="flex flex-col items-center justify-center p-6 bg-green-50 rounded-xl border border-green-100 hover:bg-green-100 transition-colors group">
                                <div className="h-32 w-32 bg-white rounded-lg flex items-center justify-center mb-3 overflow-hidden border">
                                    {waterTaxQr ? (
                                        <img src={waterTaxQr} alt="Water Tax QR" className="h-full w-full object-contain" />
                                    ) : (
                                        <ExternalLink className="h-8 w-8 text-green-300" />
                                    )}
                                </div>
                                <span className="font-bold text-green-700">पाणीपट्टी भरा</span>
                                <p className="text-xs text-green-600 mt-1">QR कोड स्कॅन करा</p>
                            </div>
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
