"use client";

import { Phone } from "lucide-react";
import { useEffect, useState } from "react";

export default function CTASection() {
    const [phone, setPhone] = useState("+91 98765 43210");

    useEffect(() => {
        fetch("/api/content?section=settings")
            .then((res) => res.json())
            .then((data) => {
                if (data?.metadata?.phone) {
                    setPhone(data.metadata.phone);
                }
            })
            .catch((err) => console.error("Failed to fetch settings:", err));
    }, []);

    return (
        <section className="bg-orange-600 py-16 text-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl font-bold sm:text-4xl mb-4">
                            आपल्या गावाच्या विकासात सहभागी व्हा!
                        </h2>
                        <p className="text-orange-100 text-lg mb-6 max-w-2xl">
                            ग्रामपंचायतीच्या विविध योजनांचा लाभ घेण्यासाठी आणि आपल्या तक्रारी नोंदवण्यासाठी आजच संपर्क साधा.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <a
                                href={`tel:${phone.replace(/\s/g, "")}`}
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-lg font-bold text-orange-600 hover:bg-orange-50 transition-colors"
                            >
                                <Phone className="h-5 w-5" />
                                {phone}
                            </a>
                        </div>
                    </div>
                    <div className="hidden lg:block">
                        {/* Optional Image or Graphic */}
                        <div className="h-48 w-48 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                            <span className="text-6xl">🤝</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
