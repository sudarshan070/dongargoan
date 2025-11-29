"use client";

import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { Plus, Trash2, FileText, ExternalLink } from "lucide-react";
import RichTextEditor from "@/components/admin/RichTextEditor";
import { staticSchemes, Scheme } from "@/lib/data/staticSchemes";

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
            const data: Scheme[] = await res.json();

            // Merge logic: DB schemes override static schemes with same title
            const schemeMap = new Map<string, Scheme>();

            // 1. Start with static schemes
            staticSchemes.forEach(s => schemeMap.set(s.title, s));

            // 2. Override with DB schemes
            data.forEach(dbScheme => {
                schemeMap.set(dbScheme.title, dbScheme);
            });

            // 3. Convert back to array, preserving static order then appending new
            const mergedSchemes: Scheme[] = [];
            const processedTitles = new Set<string>();

            staticSchemes.forEach(staticS => {
                if (schemeMap.has(staticS.title)) {
                    mergedSchemes.push(schemeMap.get(staticS.title)!);
                    processedTitles.add(staticS.title);
                }
            });

            data.forEach(dbScheme => {
                if (!processedTitles.has(dbScheme.title)) {
                    mergedSchemes.push(dbScheme);
                }
            });

            setSchemes(mergedSchemes);
        } catch (error) {
            toast.error("Failed to load schemes");
            setSchemes(staticSchemes);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (id.startsWith("static-")) {
            toast.error("Cannot delete built-in schemes. You can edit them to override content.");
            return;
        }

        if (!confirm("Delete this scheme? If this was overriding a static scheme, the original content will reappear.")) return;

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
                    <div key={scheme._id} className="rounded-lg border bg-white p-6 shadow-sm relative">
                        {scheme._id.startsWith("static-") && (
                            <span className="absolute top-2 right-2 px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
                                Static
                            </span>
                        )}
                        <div className="flex items-start justify-between">
                            <div className="flex-1 pr-4">
                                <h3 className="font-semibold text-gray-900 line-clamp-2">{scheme.title}</h3>
                                <p className="text-sm text-gray-500 mb-2">/{scheme.slug}</p>
                                {scheme.isExternal && (
                                    <div className="flex items-center gap-1 text-xs text-blue-600">
                                        <ExternalLink className="h-3 w-3" />
                                        External Link
                                    </div>
                                )}
                            </div>
                            <div className="flex gap-2 flex-shrink-0">
                                <button
                                    onClick={() => openModal(scheme)}
                                    className="text-blue-600 hover:text-blue-800"
                                    title="Edit"
                                >
                                    <FileText className="h-5 w-5" />
                                </button>
                                <button
                                    onClick={() => handleDelete(scheme._id)}
                                    className={`${scheme._id.startsWith("static-") ? "text-gray-300 cursor-not-allowed" : "text-red-500 hover:text-red-700"}`}
                                    title={scheme._id.startsWith("static-") ? "Cannot delete static scheme" : "Delete"}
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
        isExternal: scheme?.isExternal || false,
        link: scheme?.link || "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // If it's a static scheme, we treat it as a new creation (POST) to override it in DB
        // If it's a normal DB scheme (doesn't start with static-), we update it (PUT)
        const isStatic = scheme?._id.startsWith("static-");
        const method = scheme && !isStatic ? "PUT" : "POST";

        // For static schemes, we don't send the _id, so the backend creates a new one
        const body = scheme && !isStatic ? { ...formData, _id: scheme._id } : formData;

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
                <h2 className="mb-4 text-xl font-bold">{scheme ? (scheme._id.startsWith("static-") ? "Edit Static Scheme (Will Create Override)" : "Edit Scheme") : "Add Scheme"}</h2>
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

                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            id="isExternal"
                            checked={formData.isExternal}
                            onChange={(e) => setFormData({ ...formData, isExternal: e.target.checked })}
                            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <label htmlFor="isExternal" className="text-sm font-medium text-gray-700">
                            Is External Link?
                        </label>
                    </div>

                    {formData.isExternal ? (
                        <div>
                            <label className="block text-sm font-medium text-gray-700">External URL</label>
                            <input
                                type="url"
                                value={formData.link}
                                onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                                required
                            />
                        </div>
                    ) : (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Details</label>
                            <RichTextEditor
                                value={formData.content}
                                onChange={(val) => setFormData({ ...formData, content: val })}
                            />
                        </div>
                    )}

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
