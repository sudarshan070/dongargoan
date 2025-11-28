"use client";

import { useEffect, useState } from "react";

interface StaffMember {
    _id: string;
    name: string;
    title: string;
    image?: string;
    type: string;
    showOnHome: boolean;
}

export default function PadadhikariSection() {
    const [staffList, setStaffList] = useState<StaffMember[]>([]);

    useEffect(() => {
        // Fetch staff
        fetch("/api/staff")
            .then((res) => res.json())
            .then((data) => {
                if (Array.isArray(data)) {
                    // Filter for 'representative' type and showOnHome
                    const representatives = data.filter((staff: StaffMember) =>
                        staff.type === 'representative' && staff.showOnHome
                    );
                    setStaffList(representatives);
                }
            })
            .catch((err) => console.error(err));
    }, []);

    if (staffList.length === 0) {
        // Render a placeholder or return null if strictly no data wanted
        // But for debugging/visibility, let's render the section with a message
        return (
            <section className="py-16 bg-orange-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900">पदाधिकारी</h2>
                        <div className="mt-2 h-1 w-20 bg-orange-500 mx-auto rounded-full"></div>
                    </div>
                    <div className="text-center text-gray-500">
                        माहिती उपलब्ध नाही. (No Padadhikari data found)
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-16 bg-orange-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900">पदाधिकारी</h2>
                    <div className="mt-2 h-1 w-20 bg-orange-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {staffList.map((staff) => (
                        <div key={staff._id} className="group relative overflow-hidden rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-300">
                            <div className="aspect-square overflow-hidden bg-gray-100">
                                <img
                                    src={staff.image || `https://ui-avatars.com/api/?name=${staff.name}&background=random`}
                                    alt={staff.name}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div className="p-4 text-center">
                                <h3 className="text-lg font-bold text-gray-900">{staff.name}</h3>
                                <p className="text-orange-600 font-medium">{staff.title}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
