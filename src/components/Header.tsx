"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
    { label: "होम", href: "/" },
    { label: "पदाधिकारी", href: "/padadhikari" },
    { label: "करभारणा", href: "/karbharana" },
    { label: "नागरिकांसाठी", href: "/nagariksathi" },
    { label: "फोटो गॅलरी", href: "/gallery" },
    { label: "योजना", href: "/yojana" },
    { label: "लाभार्थी", href: "/labharthi" },
];

import ComplaintModal from "@/components/ComplaintModal";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isTakrarOpen, setIsTakrarOpen] = useState(false);
    const [marqueeText, setMarqueeText] = useState("ग्रामपंचायत डोंगरगांव (सा), ता बदनापूर, जि. जालना - आपले सहर्ष स्वागत करीत आहे. | पाणीपट्टी व घरपट्टी वेळेवर भरून सहकार्य करावे.");
    const [gpInfo, setGpInfo] = useState({
        name: "ग्रामपंचायत डोंगरगांव (सा)",
        address: "ता बदनापूर, जि. जालना"
    });

    useEffect(() => {
        fetch("/api/content?section=settings")
            .then((res) => res.json())
            .then((data) => {
                if (data) {
                    if (data.title) setMarqueeText(data.title);
                    if (data.metadata) {
                        setGpInfo({
                            name: data.metadata.gpName || "ग्रामपंचायत डोंगरगांव (सा)",
                            address: data.metadata.gpAddress || "ता बदनापूर, जि. जालना"
                        });
                    }
                }
            })
            .catch((err) => console.error(err));
    }, []);

    return (
        <>
            <header className="sticky top-0 z-40 w-full bg-white shadow-md">
                {/* Top Bar */}
                <div className="bg-orange-600 px-4 py-1 text-white">
                    <div className="container mx-auto flex items-center justify-between text-sm">
                        <div className="flex items-center gap-4">
                            <span>{gpInfo.name}</span>
                            <span className="hidden sm:inline">|</span>
                            <span className="hidden sm:inline">{gpInfo.address}</span>
                        </div>
                        <Link href="/admin" target="_blank" className="hover:underline">
                            Admin Login
                        </Link>
                    </div>
                </div>

                {/* Main Header */}
                <div className="container mx-auto px-4 py-3">
                    <div className="flex items-center justify-between">
                        {/* Logo Area */}
                        <Link href="/" className="flex items-center gap-3">
                            <div className="relative h-12 w-12 overflow-hidden rounded-full border border-orange-100">
                                <Image
                                    src="/logo.png"
                                    alt="Grampanchayat Logo"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-900 leading-tight">{gpInfo.name}</h1>
                                <p className="text-xs text-gray-600">{gpInfo.address}</p>
                            </div>
                        </Link>

                        {/* Desktop Nav */}
                        <nav className="hidden lg:flex items-center gap-6">
                            {NAV_ITEMS.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="text-sm font-medium text-gray-700 hover:text-orange-600 transition-colors"
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <button
                                onClick={() => setIsTakrarOpen(true)}
                                className="flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700 transition-colors"
                            >
                                <AlertTriangle className="h-4 w-4" />
                                <span className="hidden sm:inline">तक्रार</span>
                            </button>
                        </nav>

                        {/* Mobile Menu Button */}
                        <button
                            className="lg:hidden p-2 text-gray-600"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Nav */}
                {isMenuOpen && (
                    <div className="lg:hidden border-t bg-white px-4 py-4">
                        <nav className="flex flex-col gap-4">
                            {NAV_ITEMS.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className="text-base font-medium text-gray-700 hover:text-orange-600"
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <button
                                onClick={() => {
                                    setIsTakrarOpen(true);
                                    setIsMenuOpen(false);
                                }}
                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-white font-bold"
                            >
                                <AlertTriangle className="h-5 w-5" />
                                तक्रार नोंदवा
                            </button>
                        </nav>
                    </div>
                )}
            </header>

            {/* Marquee Section */}
            <div className="bg-orange-50 border-b border-orange-100 py-2 overflow-hidden">
                <div className="animate-marquee whitespace-nowrap text-orange-800 font-medium">
                    {marqueeText}
                </div>
            </div>

            {/* Complaint Modal */}
            <ComplaintModal isOpen={isTakrarOpen} onClose={() => setIsTakrarOpen(false)} />
        </>
    );
}
