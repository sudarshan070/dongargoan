"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ChevronDown, FileText, ExternalLink } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function NagariksathiPage() {
    return (
        <main className="min-h-screen flex flex-col bg-gray-50">
            <Header />

            <div className="container mx-auto px-4 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-gray-900">नागरिकांसाठी</h1>
                    <div className="mt-2 h-1 w-20 bg-orange-500 mx-auto rounded-full"></div>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                    <Accordion title="स्वयंघोषणापत्र">
                        <div className="space-y-2">
                            <PDFLink title="रहिवासी दाखला स्वयंघोषणापत्र" />
                            <PDFLink title="उत्पन्नाचा दाखला स्वयंघोषणापत्र" />
                            <PDFLink title="जन्म-मृत्यू नोंदणी स्वयंघोषणापत्र" />
                        </div>
                    </Accordion>

                    <Accordion title="विविध अर्ज नमुने">
                        <div className="space-y-2">
                            <PDFLink title="नमुना नंबर ८ अर्ज" />
                            <PDFLink title="घरपट्टी उतारा अर्ज" />
                            <PDFLink title="पाणीपट्टी जोडणी अर्ज" />
                        </div>
                    </Accordion>

                    <Accordion title="महसूल विभागाचे दाखले">
                        <div className="space-y-2">
                            <PDFLink title="सात-बारा उतारा" />
                            <PDFLink title="८-अ उतारा" />
                            <PDFLink title="फेरफार उतारा" />
                        </div>
                    </Accordion>

                    <Accordion title="तक्रार निवारण">
                        <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
                            <p className="mb-4 text-sm text-gray-700">आपली तक्रार ऑनलाइन नोंदवण्यासाठी खालील लिंकवर क्लिक करा.</p>
                            <a href="#" className="inline-flex items-center gap-2 text-orange-600 font-bold hover:underline">
                                <ExternalLink className="h-4 w-4" />
                                ऑनलाइन तक्रार नोंदवा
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

function PDFLink({ title }: { title: string }) {
    return (
        <a
            href="#"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
        >
            <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 group-hover:bg-red-200">
                <FileText className="h-5 w-5" />
            </div>
            <span className="font-medium text-gray-700 group-hover:text-red-600">{title}</span>
        </a>
    );
}
