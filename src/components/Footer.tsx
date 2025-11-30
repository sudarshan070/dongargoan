
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Facebook, Twitter, Youtube, Instagram, MapPin, Phone, Mail, ArrowRight } from "lucide-react";

interface LinkItem {
    label: string;
    url: string;
}

interface FooterSettings {
    gpName: string;
    address: string;
    phone: string;
    email: string;
    facebook: string;
    twitter: string;
    youtube: string;
    instagram: string;
    mapUrl: string;
    importantLinks: LinkItem[];
    usefulLinks: LinkItem[];
    developerName?: string;
    developerUrl?: string;
}

import LogoStrip from "./LogoStrip";

export default function Footer() {
    const [settings, setSettings] = useState<FooterSettings>({
        gpName: "ग्रामपंचायत डोंगरगांव (सा)",
        address: "ता बदनापूर, जि. जालना",
        phone: "",
        email: "",
        facebook: "",
        twitter: "",
        youtube: "",
        instagram: "",
        mapUrl: "",
        importantLinks: [] as LinkItem[],
        usefulLinks: [] as LinkItem[],
    });

    useEffect(() => {
        fetch("/api/content?section=settings")
            .then((res) => res.json())
            .then((data) => {
                if (data && data.metadata) {
                    setSettings({
                        gpName: data.metadata.gpName || "ग्रामपंचायत डोंगरगांव (सा)",
                        address: data.metadata.address || "ता बदनापूर, जि. जालना",
                        phone: data.metadata.phone || "",
                        email: data.metadata.email || "",
                        facebook: data.metadata.facebook || "",
                        twitter: data.metadata.twitter || "",
                        youtube: data.metadata.youtube || "",
                        instagram: data.metadata.instagram || "",
                        mapUrl: data.metadata.mapUrl || "",
                        importantLinks: data.metadata.importantLinks || [],
                        usefulLinks: data.metadata.usefulLinks || [],
                        developerName: data.metadata.developerName,
                        developerUrl: data.metadata.developerUrl,
                    });
                }
            })
            .catch((err) => console.error(err));
    }, []);

    const defaultImportantLinks = [
        { label: "आमच्याबद्दल", url: "/about" },
        { label: "पदाधिकारी", url: "/padadhikari" },
        { label: "कर भरणा", url: "/karbharana" },
        { label: "फोटो गॅलरी", url: "/gallery" },
    ];

    const defaultUsefulLinks = [
        { label: "महाराष्ट्र शासन", url: "https://maharashtra.gov.in" },
        { label: "ग्रामविकास विभाग", url: "https://rdd.maharashtra.gov.in" },
        { label: "जिल्हाधिकारी कार्यालय", url: "https://jalna.gov.in" },
    ];

    const importantLinks = settings.importantLinks.length > 0 ? settings.importantLinks : defaultImportantLinks;
    const usefulLinks = settings.usefulLinks.length > 0 ? settings.usefulLinks : defaultUsefulLinks;

    return (
        <>
            <LogoStrip />
            <footer className="bg-gray-900 text-gray-300">
                {/* Main Footer Content */}
                <div className="container mx-auto px-4 py-12">
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                        {/* Column 1: About */}
                        <div>
                            <h3 className="mb-4 text-xl font-bold text-white">{settings.gpName}</h3>
                            <p className="mb-4 text-sm leading-relaxed text-gray-400">
                                गावाच्या सर्वांगीण विकासासाठी कटिबद्ध. पारदर्शक कारभार आणि लोकाभिमुख प्रशासन.
                            </p>
                            <div className="flex space-x-4">
                                {settings.facebook && (
                                    <a href={settings.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                        <Facebook className="h-5 w-5" />
                                    </a>
                                )}
                                {settings.twitter && (
                                    <a href={settings.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                        <Twitter className="h-5 w-5" />
                                    </a>
                                )}
                                {settings.youtube && (
                                    <a href={settings.youtube} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                        <Youtube className="h-5 w-5" />
                                    </a>
                                )}
                                {settings.instagram && (
                                    <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                        <Instagram className="h-5 w-5" />
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Column 2: Important Links */}
                        <div>
                            <h3 className="mb-4 text-lg font-bold text-white">महत्त्वाच्या लिंक</h3>
                            <ul className="space-y-2 text-sm">
                                {importantLinks.map((link, index) => (
                                    <li key={index}>
                                        <Link href={link.url} className="hover:text-orange-400 flex items-center gap-2 transition-colors">
                                            <ArrowRight className="h-3 w-3" />
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 3: Useful Links */}
                        <div>
                            <h3 className="mb-4 text-lg font-bold text-white">उपयुक्त लिंक</h3>
                            <ul className="space-y-2 text-sm">
                                {usefulLinks.map((link, index) => (
                                    <li key={index}>
                                        <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 flex items-center gap-2 transition-colors">
                                            <ArrowRight className="h-3 w-3" />
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 4: Contact Info */}
                        <div>
                            <h3 className="mb-4 text-lg font-bold text-white">संपर्क</h3>
                            <ul className="space-y-4 text-sm">
                                <li className="flex items-start gap-3">
                                    <MapPin className="h-5 w-5 flex-shrink-0 text-orange-500" />
                                    <span>{settings.address}</span>
                                </li>
                                {settings.phone && (
                                    <li className="flex items-center gap-3">
                                        <Phone className="h-5 w-5 flex-shrink-0 text-orange-500" />
                                        <a href={`tel:${settings.phone} `} className="hover:text-white transition-colors">
                                            {settings.phone}
                                        </a>
                                    </li>
                                )}
                                {settings.email && (
                                    <li className="flex items-center gap-3">
                                        <Mail className="h-5 w-5 flex-shrink-0 text-orange-500" />
                                        <a href={`mailto:${settings.email} `} className="hover:text-white transition-colors">
                                            {settings.email}
                                        </a>
                                    </li>
                                )}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 bg-gray-950 py-6">
                    <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
                        <p>© {new Date().getFullYear()} {settings.gpName}. All rights reserved.</p>
                        <p>Designed & Developed by <a href={settings?.developerUrl || "#"} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{settings?.developerName || "SWARAJ GRAMSOFT 9923227879,9423227879"}</a></p>
                    </div>
                </div>
            </footer>
        </>
    );
}
