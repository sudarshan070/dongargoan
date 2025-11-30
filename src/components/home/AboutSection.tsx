"use client";

import { useEffect, useState } from "react";

export default function AboutSection() {
    const [content, setContent] = useState({ title: "", title2: "", subtitle: "", subtitle2: "", body: "", body2: "" });

    useEffect(() => {
        fetch("/api/content?section=about")
            .then((res) => res.json())
            .then((data) => {
                if (data.title) setContent(data);
            })
            .catch((err) => console.error(err));
    }, []);

    return (
        <section className="relative py-16 bg-white overflow-hidden md:min-h-[500px]">
            {/* Watermark */}
            <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
                <img
                    src="https://res.cloudinary.com/dusmiv4xe/image/upload/v1763395928/satamevjayate_w3pvxo.png"
                    alt=""
                    className="w-[500px] h-[500px] object-contain grayscale"
                />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid gap-12 lg:grid-cols-2 items-start">
                    <div className="space-y-6 lg:border-r lg:border-gray-200 lg:pr-12">
                        <div className="inline-block rounded-full bg-orange-100 px-4 py-1 text-sm font-semibold text-orange-600">
                            {content.subtitle || "आमच्याबद्दल"}
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                            {content.title || "ग्रामपंचायत डोंगरगांव (सा) मध्ये आपले स्वागत आहे"}
                        </h2>
                        <div
                            className="prose prose-orange text-gray-600"
                            dangerouslySetInnerHTML={{
                                __html: content.body || "<p>डोंगरगांव (सा) गाव हे जालना जिल्ह्यातील जालना तालुक्यात वसलेले एक निसर्गरम्य आणि प्रगतिशील गाव आहे. गावाने संत गाडगेबाबा ग्रामस्वच्छता अभियानात उल्लेखनीय कार्य केले आहे.</p>"
                            }}
                        />
                    </div>
                    <div className="space-y-6 lg:pl-12">
                        <div className="inline-block rounded-full bg-orange-100 px-4 py-1 text-sm font-semibold text-orange-600">
                            {content.subtitle2 || "यशोगाथा"}
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                            {content.title2 || "ग्रामपंचायत डोंगरगांव (सा) मध्ये आपले स्वागत आहे"}
                        </h2>
                        <div
                            className="prose prose-orange text-gray-600"
                            dangerouslySetInnerHTML={{
                                __html: content.body2 || content.body || "<p>डोंगरगांव (सा) गाव हे जालना जिल्ह्यातील जालना तालुक्यात वसलेले एक निसर्गरम्य आणि प्रगतिशील गाव आहे. गावाने संत गाडगेबाबा ग्रामस्वच्छता अभियानात उल्लेखनीय कार्य केले आहे.</p>"
                            }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
