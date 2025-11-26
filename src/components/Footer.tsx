import Link from "next/link";
import { MapPin, Phone, Mail, Facebook, Twitter, Youtube, Instagram } from "lucide-react";

import LogoStrip from "@/components/LogoStrip";

export default function Footer() {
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
                            <a href="#" className="hover:text-blue-500"><Facebook className="h-6 w-6" /></a>
                            <a href="#" className="hover:text-blue-400"><Twitter className="h-6 w-6" /></a>
                            <a href="#" className="hover:text-red-600"><Youtube className="h-6 w-6" /></a>
                            <a href="#" className="hover:text-pink-600"><Instagram className="h-6 w-6" /></a>
                        </div>
                    </div>

                    {/* Column 4: Contact & Address */}
                    <div>
                        <h3 className="mb-4 text-lg font-bold text-white">संपर्क</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 shrink-0 text-orange-500" />
                                <p>मु. पो. उटवद, ता जालना,<br />जि. जालना - ४२५३०१</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="h-5 w-5 shrink-0 text-orange-500" />
                                <p>+91 98765 43210</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="h-5 w-5 shrink-0 text-orange-500" />
                                <p>contact@utwadgp.in</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-slate-800 bg-slate-950 py-4">
                <div className="container mx-auto flex flex-col items-center justify-between gap-2 px-4 text-xs sm:flex-row">
                    <p>© {new Date().getFullYear()} ग्रामपंचायत उटवद. All rights reserved.</p>
                    <p>Powered by <span className="font-bold text-orange-500">Swaraj Soft</span></p>
                </div>
            </div>
        </footer>
    );
}
