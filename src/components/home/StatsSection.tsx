"use client";

import { Users, Home, User, UserCheck } from "lucide-react";
import { useEffect, useState } from "react";

const DEFAULT_STATS = [
    { id: "families", label: "एकूण कुटुंब", value: "450+", icon: Home, color: "bg-blue-500" },
    { id: "population", label: "एकूण लोकसंख्या", value: "1850", icon: Users, color: "bg-green-500" },
    { id: "male", label: "पुरुष", value: "940", icon: User, color: "bg-orange-500" },
    { id: "female", label: "महिला", value: "910", icon: UserCheck, color: "bg-pink-500" },
];

export default function StatsSection() {
    const [stats, setStats] = useState(DEFAULT_STATS);

    useEffect(() => {
        fetch("/api/content?section=stats")
            .then((res) => res.json())
            .then((data) => {
                if (data.metadata) {
                    setStats((prevStats) =>
                        prevStats.map((stat) => ({
                            ...stat,
                            value: data.metadata[`${stat.id}_value`] || stat.value,
                            label: data.metadata[`${stat.id}_label`] || stat.label,
                        }))
                    );
                }
            })
            .catch((err) => console.error("Failed to fetch stats:", err));
    }, []);

    return (
        <section className="py-16 bg-slate-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900">लोकसंख्या आकडेवारी</h2>
                    <p className="mt-2 text-gray-600">गावाची सद्यस्थिती आणि सांख्यिकी माहिती</p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow border-b-4 border-orange-500">
                                <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center text-white mb-4`}>
                                    <Icon className="h-6 w-6" />
                                </div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                                <p className="text-gray-600 font-medium">{stat.label}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
