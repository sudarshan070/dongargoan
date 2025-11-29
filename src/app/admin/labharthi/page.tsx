"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, FileText, Upload, Loader2, ExternalLink } from "lucide-react";
import toast from "react-hot-toast";

interface Beneficiary {
    _id: string;
    title: string;
    category: string;
    pdfUrl: string;
    createdAt: string;
}

const CATEGORIES = [
    { id: "divyang", label: "दिव्यांग लाभार्थी जि. प. / पं स्तर" },
    { id: "gram", label: "दिव्यांग लाभार्थी ग्रामस्तर" },
    { id: "sc", label: "१५-मागासवर्गीय-लाभार्थी" },
    { id: "social", label: "समाजकल्याण-लाभार्थी" },
    { id: "ujwala", label: "उज्वला-योजना-लाभार्थी" },
    { id: "pmkisan", label: "पीएम किसान लाभार्थी" },
];

export default function AdminLabharthiPage() {
    const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showForm, setShowForm] = useState(false);

    // Form State
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState(CATEGORIES[0].id);
    const [file, setFile] = useState<File | null>(null);

    useEffect(() => {
        fetchBeneficiaries();
    }, []);

    const fetchBeneficiaries = async () => {
        try {
            const res = await fetch("/api/beneficiary");
            const data = await res.json();
            setBeneficiaries(data);
        } catch (error) {
            console.error("Failed to fetch beneficiaries:", error);
            toast.error("Failed to load data");
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !category || !file) {
            toast.error("Please fill all fields");
            return;
        }

        setIsSubmitting(true);

        try {
            // 1. Upload File
            const formData = new FormData();
            formData.append("file", file);

            const uploadRes = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });

            if (!uploadRes.ok) throw new Error("File upload failed");
            const { url } = await uploadRes.json();

            // 2. Create Beneficiary Record
            const res = await fetch("/api/beneficiary", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title,
                    category,
                    pdfUrl: url,
                }),
            });

            if (!res.ok) throw new Error("Failed to create record");

            toast.success("Beneficiary list added successfully");
            setShowForm(false);
            setTitle("");
            setFile(null);
            setCategory(CATEGORIES[0].id);
            fetchBeneficiaries();
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this list?")) return;

        try {
            const res = await fetch(`/api/beneficiary?id=${id}`, {
                method: "DELETE",
            });

            if (!res.ok) throw new Error("Failed to delete");

            toast.success("Deleted successfully");
            fetchBeneficiaries();
        } catch (error) {
            console.error(error);
            toast.error("Failed to delete");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Beneficiary Lists (लाभार्थी यादी)</h1>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
                >
                    {showForm ? "Cancel" : <><Plus className="h-4 w-4" /> Add New List</>}
                </button>
            </div>

            {showForm && (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h2 className="text-lg font-semibold mb-4">Add New Beneficiary List</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Title (मराठी)</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                                    placeholder="e.g. दिव्यांग लाभार्थी यादी 2024"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                                >
                                    {CATEGORIES.map((cat) => (
                                        <option key={cat.id} value={cat.id}>{cat.label}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Upload PDF/Excel</label>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition-colors relative">
                                <input
                                    type="file"
                                    onChange={handleFileChange}
                                    accept=".pdf,.xlsx,.xls"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    required
                                />
                                <div className="flex flex-col items-center gap-2 text-gray-500">
                                    <Upload className="h-8 w-8" />
                                    <span className="text-sm font-medium">
                                        {file ? file.name : "Click to upload PDF or Excel file"}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 disabled:opacity-50 flex items-center gap-2"
                            >
                                {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                                Upload & Save
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-gray-700">Title</th>
                                <th className="px-6 py-4 font-semibold text-gray-700">Category</th>
                                <th className="px-6 py-4 font-semibold text-gray-700">File</th>
                                <th className="px-6 py-4 font-semibold text-gray-700">Date</th>
                                <th className="px-6 py-4 font-semibold text-gray-700 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">Loading...</td>
                                </tr>
                            ) : beneficiaries.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">No lists found. Add one above.</td>
                                </tr>
                            ) : (
                                beneficiaries.map((item) => (
                                    <tr key={item._id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-medium text-gray-900">{item.title}</td>
                                        <td className="px-6 py-4 text-gray-600">
                                            <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-medium">
                                                {CATEGORIES.find(c => c.id === item.category)?.label || item.category}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <a
                                                href={item.pdfUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-1 text-orange-600 hover:text-orange-700 text-sm font-medium"
                                            >
                                                <FileText className="h-4 w-4" /> View
                                            </a>
                                        </td>
                                        <td className="px-6 py-4 text-gray-500 text-sm">
                                            {new Date(item.createdAt).toLocaleDateString("en-IN")}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => handleDelete(item._id)}
                                                className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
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
