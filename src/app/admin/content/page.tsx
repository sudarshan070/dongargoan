"use client";

import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import RichTextEditor from "@/components/admin/RichTextEditor";

const SECTIONS = [
    { id: "hero", label: "Home Page Hero" },
    { id: "about", label: "About Gram Panchayat" },
    { id: "stats", label: "Statistics" },
    { id: "karbharana", label: "Tax Payment (Karbharana)" },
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
        metadata: any; // Changed to any to support complex objects like reports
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

                {/* Karbharana Editor */}
                {selectedSection === "karbharana" && (
                    <div className="space-y-6 lg:col-span-3">
                        {/* QR Codes */}
                        <div className="rounded-lg border bg-white p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-800 mb-4">Payment QR Codes</h3>
                            <div className="grid gap-6 md:grid-cols-2">
                                {/* House Tax QR */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-gray-700">House Tax QR (घरपट्टी)</label>
                                    <div className="flex flex-col gap-2">
                                        <input
                                            type="text"
                                            value={content.metadata?.houseTaxQr || ""}
                                            onChange={(e) => setContent({ ...content, metadata: { ...content.metadata, houseTaxQr: e.target.value } })}
                                            placeholder="Image URL"
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                                        />
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={async (e) => {
                                                const file = e.target.files?.[0];
                                                if (!file) return;
                                                const formData = new FormData();
                                                formData.append("file", file);
                                                const toastId = toast.loading("Uploading QR...");
                                                try {
                                                    const res = await fetch("/api/upload", { method: "POST", body: formData });
                                                    const data = await res.json();
                                                    if (data.url) {
                                                        setContent((prev) => ({ ...prev, metadata: { ...prev.metadata, houseTaxQr: data.url } }));
                                                        toast.success("QR uploaded", { id: toastId });
                                                    } else {
                                                        toast.error("Upload failed", { id: toastId });
                                                    }
                                                } catch (err) {
                                                    toast.error("Upload error", { id: toastId });
                                                }
                                            }}
                                            className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
                                        />
                                        {content.metadata?.houseTaxQr && (
                                            <img src={content.metadata.houseTaxQr} alt="House Tax QR" className="h-32 w-32 object-contain border rounded" />
                                        )}
                                    </div>
                                </div>

                                {/* Water Tax QR */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-gray-700">Water Tax QR (पाणीपट्टी)</label>
                                    <div className="flex flex-col gap-2">
                                        <input
                                            type="text"
                                            value={content.metadata?.waterTaxQr || ""}
                                            onChange={(e) => setContent({ ...content, metadata: { ...content.metadata, waterTaxQr: e.target.value } })}
                                            placeholder="Image URL"
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                                        />
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={async (e) => {
                                                const file = e.target.files?.[0];
                                                if (!file) return;
                                                const formData = new FormData();
                                                formData.append("file", file);
                                                const toastId = toast.loading("Uploading QR...");
                                                try {
                                                    const res = await fetch("/api/upload", { method: "POST", body: formData });
                                                    const data = await res.json();
                                                    if (data.url) {
                                                        setContent((prev) => ({ ...prev, metadata: { ...prev.metadata, waterTaxQr: data.url } }));
                                                        toast.success("QR uploaded", { id: toastId });
                                                    } else {
                                                        toast.error("Upload failed", { id: toastId });
                                                    }
                                                } catch (err) {
                                                    toast.error("Upload error", { id: toastId });
                                                }
                                            }}
                                            className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
                                        />
                                        {content.metadata?.waterTaxQr && (
                                            <img src={content.metadata.waterTaxQr} alt="Water Tax QR" className="h-32 w-32 object-contain border rounded" />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tax Reports */}
                        <div className="rounded-lg border bg-white p-6 shadow-sm">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-bold text-gray-800">Tax Reports (Detailed Table)</h3>
                                <button
                                    onClick={() => {
                                        const reports = content.metadata?.reports || [];
                                        setContent({
                                            ...content,
                                            metadata: {
                                                ...content.metadata,
                                                reports: [...reports, {
                                                    year: "",
                                                    houseTax: { prev: "0", current: "0", total: "0" },
                                                    lightTax: { prev: "0", current: "0", total: "0" },
                                                    healthTax: { prev: "0", current: "0", total: "0" },
                                                    waterTax: { prev: "0", current: "0", total: "0" }
                                                }]
                                            }
                                        });
                                    }}
                                    className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                                >
                                    + Add Report
                                </button>
                            </div>

                            <div className="space-y-6">
                                {(content.metadata?.reports || []).map((report: any, index: number) => (
                                    <div key={index} className="border rounded-lg p-4 bg-gray-50">
                                        <div className="flex justify-between items-center mb-4">
                                            <div className="flex items-center gap-2">
                                                <label className="text-sm font-medium">Year:</label>
                                                <input
                                                    type="text"
                                                    value={report.year}
                                                    onChange={(e) => {
                                                        const newReports = [...(content.metadata?.reports || [])];
                                                        newReports[index].year = e.target.value;
                                                        setContent({ ...content, metadata: { ...content.metadata, reports: newReports } });
                                                    }}
                                                    placeholder="e.g. 2023-24"
                                                    className="border rounded px-2 py-1 text-sm"
                                                />
                                            </div>
                                            <button
                                                onClick={() => {
                                                    const newReports = [...(content.metadata?.reports || [])];
                                                    newReports.splice(index, 1);
                                                    setContent({ ...content, metadata: { ...content.metadata, reports: newReports } });
                                                }}
                                                className="text-red-600 hover:text-red-800 text-sm"
                                            >
                                                Remove
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                                            {/* House Tax */}
                                            <div className="bg-white p-3 rounded border">
                                                <h4 className="font-medium text-sm mb-2 text-blue-800 border-b pb-1">House Tax (घर कर)</h4>
                                                <div className="space-y-2">
                                                    <div className="flex justify-between items-center">
                                                        <label className="text-xs text-gray-500">Arrears (थकबाकी)</label>
                                                        <input
                                                            type="text"
                                                            value={report.houseTax?.prev || "0"}
                                                            onChange={(e) => {
                                                                const newReports = [...(content.metadata?.reports || [])];
                                                                newReports[index].houseTax = { ...newReports[index].houseTax, prev: e.target.value };
                                                                setContent({ ...content, metadata: { ...content.metadata, reports: newReports } });
                                                            }}
                                                            className="w-20 border rounded px-2 py-1 text-sm text-right"
                                                        />
                                                    </div>
                                                    <div className="flex justify-between items-center">
                                                        <label className="text-xs text-gray-500">Current (चालू)</label>
                                                        <input
                                                            type="text"
                                                            value={report.houseTax?.current || "0"}
                                                            onChange={(e) => {
                                                                const newReports = [...(content.metadata?.reports || [])];
                                                                newReports[index].houseTax = { ...newReports[index].houseTax, current: e.target.value };
                                                                setContent({ ...content, metadata: { ...content.metadata, reports: newReports } });
                                                            }}
                                                            className="w-20 border rounded px-2 py-1 text-sm text-right"
                                                        />
                                                    </div>
                                                    <div className="flex justify-between items-center">
                                                        <label className="text-xs font-medium text-gray-700">Total (एकूण)</label>
                                                        <input
                                                            type="text"
                                                            value={report.houseTax?.total || "0"}
                                                            onChange={(e) => {
                                                                const newReports = [...(content.metadata?.reports || [])];
                                                                newReports[index].houseTax = { ...newReports[index].houseTax, total: e.target.value };
                                                                setContent({ ...content, metadata: { ...content.metadata, reports: newReports } });
                                                            }}
                                                            className="w-20 border rounded px-2 py-1 text-sm text-right font-medium"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Light Tax */}
                                            <div className="bg-white p-3 rounded border">
                                                <h4 className="font-medium text-sm mb-2 text-yellow-800 border-b pb-1">Light Tax (दिवा कर)</h4>
                                                <div className="space-y-2">
                                                    <div className="flex justify-between items-center">
                                                        <label className="text-xs text-gray-500">Arrears</label>
                                                        <input
                                                            type="text"
                                                            value={report.lightTax?.prev || "0"}
                                                            onChange={(e) => {
                                                                const newReports = [...(content.metadata?.reports || [])];
                                                                newReports[index].lightTax = { ...newReports[index].lightTax, prev: e.target.value };
                                                                setContent({ ...content, metadata: { ...content.metadata, reports: newReports } });
                                                            }}
                                                            className="w-20 border rounded px-2 py-1 text-sm text-right"
                                                        />
                                                    </div>
                                                    <div className="flex justify-between items-center">
                                                        <label className="text-xs text-gray-500">Current</label>
                                                        <input
                                                            type="text"
                                                            value={report.lightTax?.current || "0"}
                                                            onChange={(e) => {
                                                                const newReports = [...(content.metadata?.reports || [])];
                                                                newReports[index].lightTax = { ...newReports[index].lightTax, current: e.target.value };
                                                                setContent({ ...content, metadata: { ...content.metadata, reports: newReports } });
                                                            }}
                                                            className="w-20 border rounded px-2 py-1 text-sm text-right"
                                                        />
                                                    </div>
                                                    <div className="flex justify-between items-center">
                                                        <label className="text-xs font-medium text-gray-700">Total</label>
                                                        <input
                                                            type="text"
                                                            value={report.lightTax?.total || "0"}
                                                            onChange={(e) => {
                                                                const newReports = [...(content.metadata?.reports || [])];
                                                                newReports[index].lightTax = { ...newReports[index].lightTax, total: e.target.value };
                                                                setContent({ ...content, metadata: { ...content.metadata, reports: newReports } });
                                                            }}
                                                            className="w-20 border rounded px-2 py-1 text-sm text-right font-medium"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Health Tax */}
                                            <div className="bg-white p-3 rounded border">
                                                <h4 className="font-medium text-sm mb-2 text-red-800 border-b pb-1">Health Tax (आरोग्य कर)</h4>
                                                <div className="space-y-2">
                                                    <div className="flex justify-between items-center">
                                                        <label className="text-xs text-gray-500">Arrears</label>
                                                        <input
                                                            type="text"
                                                            value={report.healthTax?.prev || "0"}
                                                            onChange={(e) => {
                                                                const newReports = [...(content.metadata?.reports || [])];
                                                                newReports[index].healthTax = { ...newReports[index].healthTax, prev: e.target.value };
                                                                setContent({ ...content, metadata: { ...content.metadata, reports: newReports } });
                                                            }}
                                                            className="w-20 border rounded px-2 py-1 text-sm text-right"
                                                        />
                                                    </div>
                                                    <div className="flex justify-between items-center">
                                                        <label className="text-xs text-gray-500">Current</label>
                                                        <input
                                                            type="text"
                                                            value={report.healthTax?.current || "0"}
                                                            onChange={(e) => {
                                                                const newReports = [...(content.metadata?.reports || [])];
                                                                newReports[index].healthTax = { ...newReports[index].healthTax, current: e.target.value };
                                                                setContent({ ...content, metadata: { ...content.metadata, reports: newReports } });
                                                            }}
                                                            className="w-20 border rounded px-2 py-1 text-sm text-right"
                                                        />
                                                    </div>
                                                    <div className="flex justify-between items-center">
                                                        <label className="text-xs font-medium text-gray-700">Total</label>
                                                        <input
                                                            type="text"
                                                            value={report.healthTax?.total || "0"}
                                                            onChange={(e) => {
                                                                const newReports = [...(content.metadata?.reports || [])];
                                                                newReports[index].healthTax = { ...newReports[index].healthTax, total: e.target.value };
                                                                setContent({ ...content, metadata: { ...content.metadata, reports: newReports } });
                                                            }}
                                                            className="w-20 border rounded px-2 py-1 text-sm text-right font-medium"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Water Tax */}
                                            <div className="bg-white p-3 rounded border">
                                                <h4 className="font-medium text-sm mb-2 text-green-800 border-b pb-1">Water Tax (पाणी कर)</h4>
                                                <div className="space-y-2">
                                                    <div className="flex justify-between items-center">
                                                        <label className="text-xs text-gray-500">Arrears</label>
                                                        <input
                                                            type="text"
                                                            value={report.waterTax?.prev || "0"}
                                                            onChange={(e) => {
                                                                const newReports = [...(content.metadata?.reports || [])];
                                                                newReports[index].waterTax = { ...newReports[index].waterTax, prev: e.target.value };
                                                                setContent({ ...content, metadata: { ...content.metadata, reports: newReports } });
                                                            }}
                                                            className="w-20 border rounded px-2 py-1 text-sm text-right"
                                                        />
                                                    </div>
                                                    <div className="flex justify-between items-center">
                                                        <label className="text-xs text-gray-500">Current</label>
                                                        <input
                                                            type="text"
                                                            value={report.waterTax?.current || "0"}
                                                            onChange={(e) => {
                                                                const newReports = [...(content.metadata?.reports || [])];
                                                                newReports[index].waterTax = { ...newReports[index].waterTax, current: e.target.value };
                                                                setContent({ ...content, metadata: { ...content.metadata, reports: newReports } });
                                                            }}
                                                            className="w-20 border rounded px-2 py-1 text-sm text-right"
                                                        />
                                                    </div>
                                                    <div className="flex justify-between items-center">
                                                        <label className="text-xs font-medium text-gray-700">Total</label>
                                                        <input
                                                            type="text"
                                                            value={report.waterTax?.total || "0"}
                                                            onChange={(e) => {
                                                                const newReports = [...(content.metadata?.reports || [])];
                                                                newReports[index].waterTax = { ...newReports[index].waterTax, total: e.target.value };
                                                                setContent({ ...content, metadata: { ...content.metadata, reports: newReports } });
                                                            }}
                                                            className="w-20 border rounded px-2 py-1 text-sm text-right font-medium"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
