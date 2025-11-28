"use client";

import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import RichTextEditor from "@/components/admin/RichTextEditor";

const SECTIONS = [
    { id: "hero", label: "Home Page Hero" },
    { id: "about", label: "About Gram Panchayat" },
    { id: "stats", label: "Statistics" },
];

export default function ContentPage() {
    const [selectedSection, setSelectedSection] = useState(SECTIONS[0].id);
    const [content, setContent] = useState<{
        title: string;
        title2: string;
        subtitle: string;
        subtitle2: string;
        body: string;
        body2: string;
        metadata: Record<string, string>;
    }>({
        title: "",
        title2: "",
        subtitle: "",
        subtitle2: "",
        body: "",
        body2: "",
        metadata: { videoUrl: "", imageUrl: "" },
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchContent(selectedSection);
    }, [selectedSection]);

    const fetchContent = async (section: string) => {
        setLoading(true);
        try {
            const res = await fetch(`/api/content?section=${section}`);
            const data = await res.json();
            setContent({
                title: data.title || "",
                title2: data.title2 || "",
                subtitle: data.subtitle || "",
                subtitle2: data.subtitle2 || "",
                body: data.body || "",
                body2: data.body2 || "",
                metadata: data.metadata || { videoUrl: "", imageUrl: "" },
            });
        } catch (error) {
            toast.error("Failed to load content");
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/content", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    section: selectedSection,
                    ...content,
                }),
            });

            if (res.ok) {
                toast.success("Content saved successfully");
            } else {
                toast.error("Failed to save content");
            }
        } catch (error) {
            toast.error("Error saving content");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-800">Page Content Management</h1>
                <button
                    onClick={handleSave}
                    disabled={loading}
                    className="rounded-lg bg-blue-600 px-6 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "Saving..." : "Save Changes"}
                </button>
            </div>

            <div className="grid gap-6 lg:grid-cols-4">
                {/* Section Selector */}
                <div className="space-y-2 lg:col-span-1">
                    <label className="text-sm font-medium text-gray-700">Select Section</label>
                    <div className="flex flex-col gap-1 rounded-lg border bg-white p-2">
                        {SECTIONS.map((section) => (
                            <button
                                key={section.id}
                                onClick={() => setSelectedSection(section.id)}
                                className={`rounded-md px-4 py-2 text-left text-sm font-medium transition-colors ${selectedSection === section.id
                                    ? "bg-blue-50 text-blue-700"
                                    : "text-gray-600 hover:bg-gray-50"
                                    }`}
                            >
                                {section.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Editor Area */}


                {selectedSection === "about" && (
                    <div className="space-y-4 lg:col-span-3 rounded-lg border bg-white p-6 shadow-sm">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Title</label>
                            <input
                                type="text"
                                value={content.title}
                                onChange={(e) => setContent({ ...content, title: e.target.value })}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Subtitle</label>
                            <input
                                type="text"
                                value={content.subtitle}
                                onChange={(e) => setContent({ ...content, subtitle: e.target.value })}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Content Body (Left Column)</label>
                            <RichTextEditor
                                value={content.body}
                                onChange={(val) => setContent({ ...content, body: val })}
                            />
                        </div>
                        <div>
                            <div className="grid gap-4 lg:grid-cols-2">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Title (Right Column)</label>
                                    <input
                                        type="text"
                                        value={content.title2}
                                        onChange={(e) => setContent({ ...content, title2: e.target.value })}
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Subtitle (Right Column)</label>
                                    <input
                                        type="text"
                                        value={content.subtitle2}
                                        onChange={(e) => setContent({ ...content, subtitle2: e.target.value })}
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                                    />
                                </div>
                            </div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Content Body (Right Column)</label>
                            <RichTextEditor
                                value={content.body2}
                                onChange={(val) => setContent({ ...content, body2: val })}
                            />
                        </div>
                    </div>
                )}


                {/* Metadata Inputs for Hero Section */}
                {selectedSection === "hero" && (
                    <div className="space-y-4 lg:col-span-3 rounded-lg border bg-white p-6 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-800">Hero Media</h3>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Title</label>
                            <input
                                type="text"
                                value={content.title}
                                onChange={(e) => setContent({ ...content, title: e.target.value })}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Subtitle</label>
                            <input
                                type="text"
                                value={content.subtitle}
                                onChange={(e) => setContent({ ...content, subtitle: e.target.value })}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Content Body (Left Column)</label>
                            <RichTextEditor
                                value={content.body}
                                onChange={(val) => setContent({ ...content, body: val })}
                            />
                        </div>

                        {/* Video Input */}
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700">Video Source</label>
                            <div className="flex flex-col gap-2">
                                <input
                                    type="text"
                                    value={content.metadata?.videoUrl || ""}
                                    onChange={(e) => setContent({ ...content, metadata: { ...content.metadata, videoUrl: e.target.value } })}
                                    placeholder="Enter Video URL (mp4)"
                                    className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                                />
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-500">OR Upload:</span>
                                    <input
                                        type="file"
                                        accept="video/mp4,video/webm"
                                        onChange={async (e) => {
                                            const file = e.target.files?.[0];
                                            if (!file) return;
                                            const formData = new FormData();
                                            formData.append("file", file);
                                            const toastId = toast.loading("Uploading video...");
                                            try {
                                                const res = await fetch("/api/upload", { method: "POST", body: formData });
                                                const data = await res.json();
                                                if (data.url) {
                                                    setContent((prev) => ({ ...prev, metadata: { ...prev.metadata, videoUrl: data.url } }));
                                                    toast.success("Video uploaded", { id: toastId });
                                                } else {
                                                    toast.error("Upload failed", { id: toastId });
                                                }
                                            } catch (err) {
                                                toast.error("Upload error", { id: toastId });
                                            }
                                        }}
                                        className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Image Input */}
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700">Background Image (Fallback)</label>
                            <div className="flex flex-col gap-2">
                                <input
                                    type="text"
                                    value={content.metadata?.imageUrl || ""}
                                    onChange={(e) => setContent({ ...content, metadata: { ...content.metadata, imageUrl: e.target.value } })}
                                    placeholder="Enter Image URL"
                                    className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                                />
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-gray-500">OR Upload:</span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={async (e) => {
                                            const file = e.target.files?.[0];
                                            if (!file) return;
                                            const formData = new FormData();
                                            formData.append("file", file);
                                            const toastId = toast.loading("Uploading image...");
                                            try {
                                                const res = await fetch("/api/upload", { method: "POST", body: formData });
                                                const data = await res.json();
                                                if (data.url) {
                                                    setContent((prev) => ({ ...prev, metadata: { ...prev.metadata, imageUrl: data.url } }));
                                                    toast.success("Image uploaded", { id: toastId });
                                                } else {
                                                    toast.error("Upload failed", { id: toastId });
                                                }
                                            } catch (err) {
                                                toast.error("Upload error", { id: toastId });
                                            }
                                        }}
                                        className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                    />
                                </div>
                            </div>
                            {content.metadata?.imageUrl && (
                                <img src={content.metadata.imageUrl} alt="Preview" className="h-32 w-auto rounded-lg object-cover border" />
                            )}
                        </div>
                    </div>
                )}

                {/* Stats Editor */}
                {selectedSection === "stats" && (
                    <div className="space-y-4 lg:col-span-3 rounded-lg border bg-white p-6 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-800">Population Statistics</h3>
                        <div className="grid gap-4 sm:grid-cols-2">
                            {/* Families */}
                            <div className="space-y-2 p-4 border rounded-lg bg-blue-50">
                                <h4 className="font-semibold text-blue-800">Families (कुटुंब)</h4>
                                <div>
                                    <label className="block text-xs font-medium text-gray-600">Label</label>
                                    <input
                                        type="text"
                                        value={content.metadata?.families_label || "एकूण कुटुंब"}
                                        onChange={(e) => setContent({ ...content, metadata: { ...content.metadata, families_label: e.target.value } })}
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-2 py-1 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-600">Value</label>
                                    <input
                                        type="text"
                                        value={content.metadata?.families_value || "450+"}
                                        onChange={(e) => setContent({ ...content, metadata: { ...content.metadata, families_value: e.target.value } })}
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-2 py-1 text-sm"
                                    />
                                </div>
                            </div>

                            {/* Population */}
                            <div className="space-y-2 p-4 border rounded-lg bg-green-50">
                                <h4 className="font-semibold text-green-800">Population (लोकसंख्या)</h4>
                                <div>
                                    <label className="block text-xs font-medium text-gray-600">Label</label>
                                    <input
                                        type="text"
                                        value={content.metadata?.population_label || "एकूण लोकसंख्या"}
                                        onChange={(e) => setContent({ ...content, metadata: { ...content.metadata, population_label: e.target.value } })}
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-2 py-1 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-600">Value</label>
                                    <input
                                        type="text"
                                        value={content.metadata?.population_value || "1850"}
                                        onChange={(e) => setContent({ ...content, metadata: { ...content.metadata, population_value: e.target.value } })}
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-2 py-1 text-sm"
                                    />
                                </div>
                            </div>

                            {/* Male */}
                            <div className="space-y-2 p-4 border rounded-lg bg-orange-50">
                                <h4 className="font-semibold text-orange-800">Male (पुरुष)</h4>
                                <div>
                                    <label className="block text-xs font-medium text-gray-600">Label</label>
                                    <input
                                        type="text"
                                        value={content.metadata?.male_label || "पुरुष"}
                                        onChange={(e) => setContent({ ...content, metadata: { ...content.metadata, male_label: e.target.value } })}
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-2 py-1 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-600">Value</label>
                                    <input
                                        type="text"
                                        value={content.metadata?.male_value || "940"}
                                        onChange={(e) => setContent({ ...content, metadata: { ...content.metadata, male_value: e.target.value } })}
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-2 py-1 text-sm"
                                    />
                                </div>
                            </div>

                            {/* Female */}
                            <div className="space-y-2 p-4 border rounded-lg bg-pink-50">
                                <h4 className="font-semibold text-pink-800">Female (महिला)</h4>
                                <div>
                                    <label className="block text-xs font-medium text-gray-600">Label</label>
                                    <input
                                        type="text"
                                        value={content.metadata?.female_label || "महिला"}
                                        onChange={(e) => setContent({ ...content, metadata: { ...content.metadata, female_label: e.target.value } })}
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-2 py-1 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-600">Value</label>
                                    <input
                                        type="text"
                                        value={content.metadata?.female_value || "910"}
                                        onChange={(e) => setContent({ ...content, metadata: { ...content.metadata, female_value: e.target.value } })}
                                        className="mt-1 block w-full rounded-md border border-gray-300 px-2 py-1 text-sm"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
