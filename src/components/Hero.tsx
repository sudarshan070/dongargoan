"use client";

import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
    const [content, setContent] = useState({
        title: "ग्रामपंचायत उटवद",
        subtitle: "ता जालना, जि. जालना",
        metadata: { videoUrl: "", imageUrl: "" }
    });

    useEffect(() => {
        fetch("/api/content?section=hero")
            .then((res) => res.json())
            .then((data) => {
                if (data.title) {
                    setContent({
                        title: data.title || "ग्रामपंचायत उटवद",
                        subtitle: data.subtitle || "ता जालना, जि. जालना",
                        metadata: data.metadata || { videoUrl: "", imageUrl: "" }
                    });
                }
            })
            .catch((err) => console.error(err));
    }, []);

    const videoUrl = content.metadata?.videoUrl || "https://assets.mixkit.co/videos/preview/mixkit-countryside-meadow-4075-large.mp4";
    const imageUrl = content.metadata?.imageUrl || "/hero-poster.jpg";

    return (
        <div className="relative h-[80vh] w-full overflow-hidden">
            {/* Video Background */}
            <div className="absolute inset-0 z-0">
                {content.metadata?.videoUrl ? (
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="h-full w-full object-cover"
                        poster={imageUrl}
                    >
                        <source src={videoUrl} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                ) : content.metadata?.imageUrl ? (
                    <img
                        src={imageUrl}
                        alt="Hero Background"
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="h-full w-full object-cover"
                        poster={imageUrl}
                    >
                        <source src={videoUrl} type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50" />
            </div>

            {/* Content */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-4">
                <div className="mb-6 h-24 w-24 sm:h-32 sm:w-32">
                    {/* Maharashtra Shasan Logo */}
                    <img
                        src="https://res.cloudinary.com/dusmiv4xe/image/upload/v1763893086/mh_ajclim.png"
                        alt="Maharashtra Shasan"
                        className="h-full w-full object-contain drop-shadow-lg"
                    />
                </div>
                <h1 className="mb-2 text-3xl font-bold sm:text-5xl md:text-6xl drop-shadow-md">
                    {content.title}
                </h1>
                <p className="mb-8 text-lg sm:text-xl md:text-2xl font-light text-orange-100 drop-shadow-sm">
                    {content.subtitle}
                </p>
                <p className="max-w-2xl text-base sm:text-lg text-gray-200 mb-10">
                    "स्वच्छ गाव, सुंदर गाव, समृद्ध गाव"
                </p>

                <button
                    onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                    className="animate-bounce rounded-full bg-white/10 p-3 backdrop-blur-sm hover:bg-white/20 transition-colors"
                >
                    <ArrowDown className="h-6 w-6" />
                </button>
            </div>
        </div>
    );
}
