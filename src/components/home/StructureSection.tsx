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

export default function StructureSection() {
    const [content, setContent] = useState({ title: "", body: "" });
    const [staffList, setStaffList] = useState<StaffMember[]>([]);

    useEffect(() => {
        // Fetch content
        fetch("/api/content?section=structure")
            .then((res) => res.json())
            .then((data) => {
                if (data.title) setContent(data);
            })
            .catch((err) => console.error(err));

        // Fetch staff
        fetch("/api/staff")
            .then((res) => res.json())
            .then((data) => {
                // Filter for key roles or just take top 3 sorted by order
                // Assuming the admin sets the order correctly for Sarpanch, Upsarpanch, Gramsevak
                if (Array.isArray(data)) {
                    // Filter for 'administrative' type and showOnHome
                    const administrative = data.filter((staff: StaffMember) =>
                        staff.type === 'administrative' && staff.showOnHome
                    );
                    setStaffList(administrative);
                }
            })
            .catch((err) => console.error(err));
    }, []);

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900">
                        {content.title || "प्रशासकीय संरचना"}
                    </h2>
                    <div className="mt-2 h-1 w-20 bg-orange-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {staffList.length > 0 ? (
                        staffList.map((staff) => (
                            <StructureCard
                                key={staff._id}
                                title={staff.title}
                                name={staff.name}
                                image={staff.image || `https://ui-avatars.com/api/?name=${staff.name}&background=random`}
                            />
                        ))
                    ) : (
                        // Fallback/Loading state or keep static as placeholder?
                        // Keeping static as fallback if fetch fails or returns empty might be confusing if user wants to empty it.
                        // But for now, let's show a message or nothing.
                        // Actually, let's keep the static ones as a fallback ONLY if state is empty and loading?
                        // Simplified: just show nothing if empty, or maybe a skeleton.
                        // For now, I'll just render nothing if empty to verify dynamic behavior.
                        <p className="col-span-full text-center text-gray-500">Loading...</p>
                    )}
                </div>

                {content.body && (
                    <div
                        className="mt-12 prose prose-orange mx-auto text-center text-gray-600"
                        dangerouslySetInnerHTML={{ __html: content.body }}
                    />
                )}
            </div>
        </section>
    );
}

function StructureCard({ title, name, image }: { title: string; name: string; image: string }) {
    return (
        <div className="group relative overflow-hidden rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
            <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                <img
                    src={image}
                    alt={name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
            </div>
            <div className="p-6 text-center">
                <h3 className="text-lg font-bold text-gray-900">{name}</h3>
                <p className="text-orange-600 font-medium">{title}</p>
            </div>
        </div>
    );
}
