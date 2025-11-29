"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Facebook, Twitter, Youtube, Instagram } from "lucide-react";
import { useState, useEffect } from "react";
import LogoStrip from "@/components/LogoStrip";

export default function Footer() {
    const [settings, setSettings] = useState({
        address: "मु. पो. उटवद, ता जालना, जि. जालना - ४२५३०१",
        phone: "+91 98765 43210",
        email: "contact@utwadgp.in",
        facebook: "#",
        twitter: "#",
        youtube: "#",
        instagram: "#",
    });

    useEffect(() => {
        fetch("/api/content?section=settings")
            .then((res) => res.json())
            .then((data) => {
                if (data && data.metadata) {
                    setSettings((prev) => ({
                        ...prev,
                        address: data.metadata.address || prev.address,
                        phone: data.metadata.phone || prev.phone,
                        email: data.metadata.email || prev.email,
                        facebook: data.metadata.facebook || prev.facebook,
                        twitter: data.metadata.twitter || prev.twitter,
                        youtube: data.metadata.youtube || prev.youtube,
                        instagram: data.metadata.instagram || prev.instagram,
                    }));
                }
            })
            .catch((err) => console.error(err));
    }, []);

    return (
        <footer className="bg-slate-900 text-slate-300">
            <LogoStrip />
            <div className="container mx-auto px-4 py-12">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {/* Column 1: Important Links */}
                    <div>
                        <h3 className="mb-4 text-lg font-bold text-white">महत्त्वाच्या लिंक</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/about" className="hover:text-orange-400">आमच्याबद्दल</Link></li>
                            <li><Link href="/padadhikari" className="hover:text-orange-400">पदाधिकारी</Link></li>
                            <li><Link href="/karbharana" className="hover:text-orange-400">कर भरणा</Link></li>
                            <li><Link href="/gallery" className="hover:text-orange-400">फोटो गॅलरी</Link></li>
                        </ul>
                    </div>

                    {/* Column 2: Useful Links */}
                    <div>
                        <h3 className="mb-4 text-lg font-bold text-white">उपयुक्त लिंक</h3>
                        <ul className="space-y-2 text-sm">
                            <li><a href="https://maharashtra.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400">महाराष्ट्र शासन</a></li>
                            <li><a href="https://rdd.maharashtra.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400">ग्रामविकास विभाग</a></li>
                            <li><a href="https://jalna.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-orange-400">जिल्हाधिकारी कार्यालय</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Social Media */}
                    <div>
                        <h3 className="mb-4 text-lg font-bold text-white">सोशल मीडिया</h3>
                        <div className="flex gap-4">
                            {settings.facebook && <a href={settings.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-blue-500"><Facebook className="h-6 w-6" /></a>}
                            {settings.twitter && <a href={settings.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400"><Twitter className="h-6 w-6" /></a>}
                            {settings.youtube && <a href={settings.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-red-600"><Youtube className="h-6 w-6" /></a>}
                            {settings.instagram && <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-pink-600"><Instagram className="h-6 w-6" /></a>}
                        </div>
                    </div>

                    {/* Column 4: Contact & Address */}
                    <div>
                        <h3 className="mb-4 text-lg font-bold text-white">संपर्क</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 shrink-0 text-orange-500" />
                                <p className="whitespace-pre-line">{settings.address}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="h-5 w-5 shrink-0 text-orange-500" />
                                <p>{settings.phone}</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="h-5 w-5 shrink-0 text-orange-500" />
                                <p>{settings.email}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-slate-800 bg-slate-950 py-4">
                <div className="container mx-auto flex flex-col items-center justify-between gap-2 px-4 text-xs sm:flex-row">
                    <p>© {new Date().getFullYear()} ग्रामपंचायत उटवद. All rights reserved.</p>
                    <p>Powered by <span className="font-bold text-orange-500">Swaraj SramSoft LLP Jalna</span> {" "} <span>9923227879</span>
                        {" "} <span>9423227879</span></p>

                </div>
            </div>
        </footer>
    );
}
