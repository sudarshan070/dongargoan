"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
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

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isTakrarOpen, setIsTakrarOpen] = useState(false);
    const [marqueeText, setMarqueeText] = useState("ग्रामपंचायत उटवद, ता जालना, जि. जालना - आपले सहर्ष स्वागत करीत आहे. | पाणीपट्टी व घरपट्टी वेळेवर भरून सहकार्य करावे.");
    const [gpInfo, setGpInfo] = useState({
        name: "ग्रामपंचायत उटवद",
        address: "ता जालना, जि. जालना"
    });

    useEffect(() => {
        fetch("/api/content?section=settings")
            .then((res) => res.json())
            .then((data) => {
                if (data) {
                    if (data.title) setMarqueeText(data.title);
                    if (data.metadata) {
                        setGpInfo({
                            name: data.metadata.gpName || "ग्रामपंचायत उटवद",
                            address: data.metadata.gpAddress || "ता जालना, जि. जालना"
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
                            <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center">
                                {/* Placeholder for Logo */}
                                <span className="font-bold text-orange-600">GP</span>
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-900 leading-tight">ग्रामपंचायत उटवद</h1>
                                <p className="text-xs text-gray-600">ता जालना, जि. जालना</p>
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

            {/* Takrar Modal */}
            {isTakrarOpen && (
                <TakrarModal onClose={() => setIsTakrarOpen(false)} />
            )}
        </>
    );
}

function TakrarModal({ onClose }: { onClose: () => void }) {
    const [formData, setFormData] = useState({
        name: "",
        mobile: "",
        type: "पाणीपुरवठा",
        message: "",
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: Implement API call
        alert("तक्रार नोंदवली गेली आहे. धन्यवाद!");
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-800">तक्रार नोंदवा</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <X className="h-6 w-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">नाव</label>
                        <input
                            type="text"
                            required
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-orange-500 focus:outline-none"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">मोबाईल नंबर</label>
                        <input
                            type="tel"
                            required
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-orange-500 focus:outline-none"
                            value={formData.mobile}
                            onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">तक्रार प्रकार</label>
                        <select
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-orange-500 focus:outline-none"
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        >
                            <option>पाणीपुरवठा</option>
                            <option>दिवाबत्ती</option>
                            <option>साफसफाई</option>
                            <option>आरोग्य</option>
                            <option>इतर</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">सविस्तर माहिती</label>
                        <textarea
                            rows={3}
                            required
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-orange-500 focus:outline-none"
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full rounded-md bg-orange-600 px-4 py-2 text-white font-bold hover:bg-orange-700"
                    >
                        सबमिट करा
                    </button>
                </form>
            </div>
        </div>
    );
}
