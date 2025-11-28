"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface Staff {
    _id: string;
    name: string;
    title: string;
    image: string;
    type: string;
}

export default function PadadhikariPage() {
    const [activeTab, setActiveTab] = useState("representative");
    const [staffList, setStaffList] = useState<Staff[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStaff();
    }, []);

    const fetchStaff = async () => {
        try {
            const res = await fetch("/api/staff");
            const data = await res.json();
            setStaffList(data);
        } catch (error) {
            console.error("Failed to fetch staff");
        } finally {
            setLoading(false);
        }
    };

    const filteredStaff = staffList.filter((staff) => staff.type === activeTab);

    const tabs = [
        { id: "representative", label: "पदाधिकारी" },
        { id: "employee", label: "कर्मचारी" },
    ];

    return (
        <main className="min-h-screen flex flex-col bg-gray-50">
            <Header />

            <div className="container mx-auto px-4 py-12">
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-gray-900">पदाधिकारी व कर्मचारी</h1>
                    <div className="mt-2 h-1 w-20 bg-orange-500 mx-auto rounded-full"></div>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={cn(
                                "px-6 py-2 rounded-full text-sm font-bold transition-all",
                                activeTab === tab.id
                                    ? "bg-orange-600 text-white shadow-lg scale-105"
                                    : "bg-white text-gray-600 hover:bg-orange-50"
                            )}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                {loading ? (
                    <div className="text-center py-12">Loading...</div>
                ) : (
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {filteredStaff.length > 0 ? (
                            filteredStaff.map((staff) => (
                                <div key={staff._id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                                    <div className="aspect-square bg-gray-100 relative">
                                        {staff.image ? (
                                            <Image
                                                src={staff.image}
                                                alt={staff.name}
                                                fill
                                                className="object-cover"
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                                            />
                                        ) : (
                                            <div className="h-full w-full flex items-center justify-center text-gray-400">
                                                No Image
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-4 text-center">
                                        <h3 className="text-lg font-bold text-gray-900">{staff.name}</h3>
                                        <p className="text-orange-600 font-medium">{staff.title}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full text-center text-gray-500 py-12">
                                माहिती उपलब्ध नाही.
                            </div>
                        )}
                    </div>
                )}
            </div>

            <Footer />
        </main>
    );
}
