"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Loader2 } from "lucide-react";

interface Complaint {
    _id: string;
    name: string;
    mobile: string;
    category: string;
    description: string;
    status: string;
    createdAt: string;
}

export default function AdminComplaintsPage() {
    const [complaints, setComplaints] = useState<Complaint[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {
        try {
            const res = await fetch("/api/complaints");
            const data = await res.json();
            setComplaints(data);
        } catch (error) {
            console.error("Failed to fetch complaints:", error);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id: string, newStatus: string) => {
        try {
            const res = await fetch("/api/complaints", {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id, status: newStatus }),
            });

            if (res.ok) {
                setComplaints(complaints.map(c =>
                    c._id === id ? { ...c, status: newStatus } : c
                ));
            }
        } catch (error) {
            console.error("Failed to update status:", error);
        }
    };

    if (loading) {
        return (
            <div className="flex h-96 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-orange-600" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-800">तक्रार निवारण (Complaints)</h1>
                <div className="text-sm text-gray-500">
                    एकूण तक्रारी: {complaints.length}
                </div>
            </div>

            <div className="rounded-lg border bg-white shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-700 font-medium border-b">
                            <tr>
                                <th className="px-6 py-4">तारीख</th>
                                <th className="px-6 py-4">नाव</th>
                                <th className="px-6 py-4">मोबाईल</th>
                                <th className="px-6 py-4">प्रकार</th>
                                <th className="px-6 py-4">तक्रार</th>
                                <th className="px-6 py-4">स्थिती</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {complaints.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                                        कोणतीही तक्रार आढळली नाही.
                                    </td>
                                </tr>
                            ) : (
                                complaints.map((complaint) => (
                                    <tr key={complaint._id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                                            {format(new Date(complaint.createdAt), "dd MMM yyyy")}
                                        </td>
                                        <td className="px-6 py-4 font-medium text-gray-900">
                                            {complaint.name}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600">
                                            {complaint.mobile}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                                                {complaint.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 max-w-xs truncate" title={complaint.description}>
                                            {complaint.description}
                                        </td>
                                        <td className="px-6 py-4">
                                            <select
                                                value={complaint.status}
                                                onChange={(e) => updateStatus(complaint._id, e.target.value)}
                                                className={`rounded-full px-2.5 py-0.5 text-xs font-medium border-0 cursor-pointer focus:ring-2 focus:ring-blue-500 ${complaint.status === 'Resolved' ? 'bg-green-100 text-green-800' :
                                                        complaint.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                                                            'bg-yellow-100 text-yellow-800'
                                                    }`}
                                            >
                                                <option value="Pending">प्रलंबित (Pending)</option>
                                                <option value="In Progress">काम चालू (In Progress)</option>
                                                <option value="Resolved">सोडवले (Resolved)</option>
                                                <option value="Rejected">नाकारले (Rejected)</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
