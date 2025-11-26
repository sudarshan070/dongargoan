"use client";

import { useEffect, useRef } from "react";

const LOGOS = [
    { src: "https://res.cloudinary.com/dusmiv4xe/image/upload/v1763395939/vasundhara_aseg5n.png", alt: "Majhi Vasundhara" },
    { src: "https://res.cloudinary.com/dusmiv4xe/image/upload/v1763395883/maharastrashanshan_d1fhop.png", alt: "Maharashtra Shasan" },
    { src: "https://res.cloudinary.com/dusmiv4xe/image/upload/v1763395756/atalbhujal_iqvjfr.png", alt: "Atal Bhujal Yojana" },
    { src: "https://res.cloudinary.com/dusmiv4xe/image/upload/v1763395948/yojanavikas_stdqsi.png", alt: "Yojana Vikas" },
    { src: "https://res.cloudinary.com/dusmiv4xe/image/upload/v1763395900/panchayatraj_k9jtzu.png", alt: "Panchayati Raj" },
    { src: "https://res.cloudinary.com/dusmiv4xe/image/upload/v1763395824/jal_rptord.png", alt: "Jal Jeevan Mission" },
    { src: "https://res.cloudinary.com/dusmiv4xe/image/upload/v1763395928/satamevjayate_w3pvxo.png", alt: "Satyamev Jayate" },
    { src: "https://res.cloudinary.com/dusmiv4xe/image/upload/v1763395839/merigovt_eky0n8.png", alt: "MyGov" },
    { src: "https://res.cloudinary.com/dusmiv4xe/image/upload/v1763395792/digitalIndia_t6xopn.png", alt: "Digital India" },
    { src: "https://res.cloudinary.com/dusmiv4xe/image/upload/v1763395808/g20_qvaoq9.png", alt: "G20 India" },
    { src: "https://res.cloudinary.com/dusmiv4xe/image/upload/v1763395913/panchayatvikas_en2ylp.png", alt: "Panchayat Vikas" },
];

export default function LogoStrip() {
    return (
        <div className="w-full bg-white py-6 border-t border-b border-gray-100 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
                    {LOGOS.map((logo, index) => (
                        <div key={index} className="flex items-center justify-center h-16 w-16 md:h-20 md:w-24 hover:grayscale-0 transition-all duration-300">
                            <img
                                src={logo.src}
                                alt={logo.alt}
                                className="max-h-full max-w-full object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
