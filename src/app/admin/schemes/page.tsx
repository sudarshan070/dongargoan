"use client";

import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { Plus, Trash2, FileText } from "lucide-react";
import RichTextEditor from "@/components/admin/RichTextEditor";

interface Scheme {
    _id: string;
    title: string;
    slug: string;
    content: string;
}

export default function SchemesPage() {
    const [schemes, setSchemes] = useState<Scheme[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingScheme, setEditingScheme] = useState<Scheme | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        fetchSchemes();
    }, []);

    const fetchSchemes = async () => {
        try {
            const res = await fetch("/api/schemes");
            const data = await res.json();
            setSchemes(data);
        } catch (error) {
            toast.error("Failed to load schemes");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Delete this scheme?")) return;
        try {
            const res = await fetch(`/api/schemes?id=${id}`, { method: "DELETE" });
            if (res.ok) {
                toast.success("Scheme deleted");
                fetchSchemes();
            }
        } catch (error) {
            toast.error("Failed to delete");
        }
    };

    const openModal = (scheme?: Scheme) => {
        setEditingScheme(scheme || null);
        setIsModalOpen(true);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-800">Schemes (Yojana) Management</h1>
                <button
                    onClick={() => openModal()}
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                    <Plus className="h-4 w-4" />
                    Add New Scheme
                </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {schemes.map((scheme) => (
                    <div key={scheme._id} className="rounded-lg border bg-white p-6 shadow-sm">
                        <div className="flex items-start justify-between">
                            <div>
                                <h3 className="font-semibold text-gray-900">{scheme.title}</h3>
                                <p className="text-sm text-gray-500">/{scheme.slug}</p>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => openModal(scheme)}
                                    className="text-blue-600 hover:text-blue-800"
                                >
                                    <FileText className="h-5 w-5" />
                                </button>
                                <button
                                    onClick={() => handleDelete(scheme._id)}
                                    className="text-red-500 hover:text-red-700"
                                >
                                    <Trash2 className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <SchemeModal
                    scheme={editingScheme}
                    onClose={() => setIsModalOpen(false)}
                    onSave={() => {
                        setIsModalOpen(false);
                        fetchSchemes();
                    }}
                />
            )}
        </div>
    );
}

function SchemeModal({ scheme, onClose, onSave }: { scheme: Scheme | null; onClose: () => void; onSave: () => void }) {
    const [formData, setFormData] = useState({
        title: scheme?.title || "",
        slug: scheme?.slug || "",
        content: scheme?.content || "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const method = scheme ? "PUT" : "POST";
        const body = scheme ? { ...formData, _id: scheme._id } : formData;

        try {
            const res = await fetch("/api/schemes", {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });

            if (res.ok) {
                toast.success("Saved successfully");
                onSave();
            } else {
                toast.error("Failed to save");
            }
        } catch (error) {
            toast.error("Error saving");
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg bg-white p-6 shadow-xl">
                <h2 className="mb-4 text-xl font-bold">{scheme ? "Edit Scheme" : "Add Scheme"}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Scheme Title</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Slug (URL)</label>
                            <input
                                type="text"
                                value={formData.slug}
                                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Details</label>
                        <RichTextEditor
                            value={formData.content}
                            onChange={(val) => setFormData({ ...formData, content: val })}
                        />
                    </div>
                    <div className="flex justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-md border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                        >
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
