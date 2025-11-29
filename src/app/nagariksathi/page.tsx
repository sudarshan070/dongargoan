"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ChevronDown, FileText, ExternalLink } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

import ComplaintModal from "@/components/ComplaintModal";

export default function NagariksathiPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);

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
                            <PDFLink title="शौचालय असल्याबाबत स्वयंघोषणापत्र" href="/download/1 शौचालय असल्याबाबत स्वयंघोषणापत्र.pdf" />
                            <PDFLink title="रहिवाशी स्वयंघोषणापत्र" href="/download/2 रहिवाशी स्वयंघोषणापत्र.pdf" />
                            <PDFLink title="वीज जोडणी स्वयंघोषणापत्र" href="/download/3 वीज जोडणी स्वयंघोषणापत्र.pdf" />
                            <PDFLink title="हयात असल्याबाबत स्वयंघोषणापत्र" href="/download/4 हयात असल्याबाबत स्वयंघोषणापत्र.pdf" />
                            <PDFLink title="विधवा असल्याबाबत स्वयंघोषणापत्र" href="/download/5 विधवा असल्याबाबत स्वयंघोषणापत्र.pdf" />
                            <PDFLink title="परित्यक्त्या असल्याबाबत स्वयंघोषणापत्र" href="/download/6 परित्यक्त्या असल्याबाबत स्वयंघोषणापत्र.pdf" />
                            <PDFLink title="विभक्त कुटुंब असल्यास स्वयंघोषणापत्र" href="/download/7 विभक्त कुटुंब असल्यास स्वयंघोषणापत्र.pdf" />
                        </div>
                    </Accordion>

                    <Accordion title="विविध अर्ज नमुने">
                        <div className="space-y-2">
                            <PDFLink title="मंजूर नोंदणी अर्ज" href="/download/1 मंजूर नोंदणी अर्ज.pdf" />
                            <WebLink title="ऑनलाइन दाखले मिळविण्यासाठी इथे क्लिक करा" href="https://www.serviceonline.gov.in/citizenRegistration.html" />
                            <PDFLink title="अर्ज नमुना" href="/download/3 अर्ज नमुना.pdf" />
                            <PDFLink title="अर्जा सोबत जोडवायची कागदपत्रांची यादी" href="/download/4 अर्जा सोबत जोडवायची कागदपत्रांची यादी.pdf" />
                            <PDFLink title="बांधकाम परवानगी" href="/download/5 बांधकाम परवानगी.pdf" />
                        </div>
                    </Accordion>

                    <Accordion title="ग्रामपंचायती मार्फत दिले जाणारे महसूल विभागाचे दाखले">
                        <div className="space-y-2">
                            <PDFLink title="जातीचा दाखला अर्ज" href="/download/जातीचा दाखला अर्ज.pdf" />
                            <PDFLink title="अल्पभूधारक फॉर्म" href="/download/अल्पभूधारक फॉर्म.pdf" />
                        </div>
                    </Accordion>

                    <Accordion title="तक्रार निवारण">
                        <div className="space-y-2">
                            <WebLink title="ऑनलाइन तक्रारीसाठी इथे क्लिक करा (शासकीय पोर्टल)" href="https://aaplesarkar.mahaonline.gov.in/en/Registration/Register" />

                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="flex w-full items-center gap-3 p-3 rounded-lg hover:bg-orange-50 transition-colors group text-left"
                            >
                                <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 group-hover:bg-orange-200">
                                    <ExternalLink className="h-5 w-5" />
                                </div>
                                <span className="font-medium text-gray-700 group-hover:text-orange-600">
                                    ऑनलाइन तक्रार नोंदविण्यासाठी इथे क्लिक करा (थेट ग्रामपंचायत)
                                </span>
                            </button>
                        </div>
                    </Accordion>
                </div>
            </div>

            <Footer />
            <ComplaintModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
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

function PDFLink({ title, href }: { title: string; href: string }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
        >
            <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 group-hover:bg-red-200">
                <FileText className="h-5 w-5" />
            </div>
            <span className="font-medium text-gray-700 group-hover:text-red-600">{title}</span>
        </a>
    );
}

function WebLink({ title, href }: { title: string; href: string }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors group"
        >
            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-200">
                <ExternalLink className="h-5 w-5" />
            </div>
            <span className="font-medium text-gray-700 group-hover:text-blue-600">{title}</span>
        </a>
    );
}
