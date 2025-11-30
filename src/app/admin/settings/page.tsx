"use client";

import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { Plus, Trash2 } from "lucide-react";

interface LinkItem {
    label: string;
    url: string;
}

export default function SettingsPage() {
    const [isLoading, setIsLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [settings, setSettings] = useState({
        marqueeText: "",
        gpName: "",
        gpAddress: "",
        address: "",
        phone: "",
        email: "",
        facebook: "",
        twitter: "",
        youtube: "",
        instagram: "",
        mapUrl: "",
        importantLinks: [] as LinkItem[],
        usefulLinks: [] as LinkItem[],
        developerName: "",
        developerUrl: "",
    });

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const res = await fetch("/api/content?section=settings");
            const data = await res.json();
            if (data && data.metadata) {
                setSettings({
                    marqueeText: data.title || "",
                    gpName: data.metadata.gpName || "",
                    gpAddress: data.metadata.gpAddress || "",
                    address: data.metadata.address || "",
                    phone: data.metadata.phone || "",
                    email: data.metadata.email || "",
                    facebook: data.metadata.facebook || "",
                    twitter: data.metadata.twitter || "",
                    youtube: data.metadata.youtube || "",
                    instagram: data.metadata.instagram || "",
                    mapUrl: data.metadata.mapUrl || "",
                    importantLinks: data.metadata.importantLinks || [],
                    usefulLinks: data.metadata.usefulLinks || [],
                    developerName: data.metadata.developerName || "",
                    developerUrl: data.metadata.developerUrl || "",
                });
            }
        } catch (error) {
            toast.error("Failed to fetch settings");
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const res = await fetch("/api/content", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    section: "settings",
                    title: settings.marqueeText,
                    metadata: {
                        gpName: settings.gpName,
                        gpAddress: settings.gpAddress,
                        address: settings.address,
                        phone: settings.phone,
                        email: settings.email,
                        facebook: settings.facebook,
                        twitter: settings.twitter,
                        youtube: settings.youtube,
                        instagram: settings.instagram,
                        mapUrl: settings.mapUrl,
                        importantLinks: settings.importantLinks,
                        usefulLinks: settings.usefulLinks,
                        developerName: settings.developerName,
                        developerUrl: settings.developerUrl,
                    },
                }),
            });

            if (res.ok) {
                toast.success("Settings saved successfully");
            } else {
                toast.error("Failed to save settings");
            }
        } catch (error) {
            toast.error("Error saving settings");
        } finally {
            setSaving(false);
        }
    };

    const addLink = (type: "important" | "useful") => {
        const newLink = { label: "", url: "" };
        if (type === "important") {
            setSettings({ ...settings, importantLinks: [...settings.importantLinks, newLink] });
        } else {
            setSettings({ ...settings, usefulLinks: [...settings.usefulLinks, newLink] });
        }
    };

    const removeLink = (type: "important" | "useful", index: number) => {
        if (type === "important") {
            const newLinks = [...settings.importantLinks];
            newLinks.splice(index, 1);
            setSettings({ ...settings, importantLinks: newLinks });
        } else {
            const newLinks = [...settings.usefulLinks];
            newLinks.splice(index, 1);
            setSettings({ ...settings, usefulLinks: newLinks });
        }
    };

    const updateLink = (type: "important" | "useful", index: number, field: "label" | "url", value: string) => {
        if (type === "important") {
            const newLinks = [...settings.importantLinks];
            newLinks[index] = { ...newLinks[index], [field]: value };
            setSettings({ ...settings, importantLinks: newLinks });
        } else {
            const newLinks = [...settings.usefulLinks];
            newLinks[index] = { ...newLinks[index], [field]: value };
            setSettings({ ...settings, usefulLinks: newLinks });
        }
    };

    if (isLoading) return <div>Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-10">
            <h1 className="text-2xl font-bold text-gray-800">Global Settings</h1>

            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Pre-Header Settings */}
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h2 className="text-lg font-semibold mb-4 text-orange-600">Pre-Header (Marquee)</h2>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Scrolling Text</label>
                        <textarea
                            rows={3}
                            value={settings.marqueeText}
                            onChange={(e) => setSettings({ ...settings, marqueeText: e.target.value })}
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                            placeholder="Enter the text to scroll at the top of the website..."
                        />
                    </div>
                </div>

                {/* General Information */}
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h2 className="text-lg font-semibold mb-4 text-orange-600">General Information</h2>
                    <div className="grid gap-6 md:grid-cols-2">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Gram Panchayat Name</label>
                            <input
                                type="text"
                                value={settings.gpName}
                                onChange={(e) => setSettings({ ...settings, gpName: e.target.value })}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                                placeholder="e.g. ग्रामपंचायत डोंगरगांव (सा)"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Location (Taluka/Dist)</label>
                            <input
                                type="text"
                                value={settings.gpAddress}
                                onChange={(e) => setSettings({ ...settings, gpAddress: e.target.value })}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                                placeholder="e.g. ता बदनापूर, जि. जालना"
                            />
                        </div>
                    </div>
                </div>

                {/* Footer Links Management */}
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h2 className="text-lg font-semibold mb-4 text-orange-600">Footer Links Management</h2>

                    {/* Important Links */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-medium text-gray-900">Important Links (महत्त्वाच्या लिंक)</h3>
                            <button
                                type="button"
                                onClick={() => addLink("important")}
                                className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800"
                            >
                                <Plus className="h-4 w-4" /> Add Link
                            </button>
                        </div>
                        <div className="space-y-3">
                            {settings.importantLinks.map((link, index) => (
                                <div key={index} className="flex gap-3 items-start">
                                    <div className="flex-1 grid grid-cols-2 gap-3">
                                        <input
                                            type="text"
                                            value={link.label}
                                            onChange={(e) => updateLink("important", index, "label", e.target.value)}
                                            placeholder="Label (e.g. आमच्याबद्दल)"
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none"
                                        />
                                        <input
                                            type="text"
                                            value={link.url}
                                            onChange={(e) => updateLink("important", index, "url", e.target.value)}
                                            placeholder="URL (e.g. /about)"
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none"
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => removeLink("important", index)}
                                        className="text-red-500 hover:text-red-700 p-2"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}
                            {settings.importantLinks.length === 0 && (
                                <p className="text-sm text-gray-500 italic">No links added yet.</p>
                            )}
                        </div>
                    </div>

                    {/* Useful Links */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-medium text-gray-900">Useful Links (उपयुक्त लिंक)</h3>
                            <button
                                type="button"
                                onClick={() => addLink("useful")}
                                className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800"
                            >
                                <Plus className="h-4 w-4" /> Add Link
                            </button>
                        </div>
                        <div className="space-y-3">
                            {settings.usefulLinks.map((link, index) => (
                                <div key={index} className="flex gap-3 items-start">
                                    <div className="flex-1 grid grid-cols-2 gap-3">
                                        <input
                                            type="text"
                                            value={link.label}
                                            onChange={(e) => updateLink("useful", index, "label", e.target.value)}
                                            placeholder="Label (e.g. महाराष्ट्र शासन)"
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none"
                                        />
                                        <input
                                            type="text"
                                            value={link.url}
                                            onChange={(e) => updateLink("useful", index, "url", e.target.value)}
                                            placeholder="URL (e.g. https://...)"
                                            className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none"
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => removeLink("useful", index)}
                                        className="text-red-500 hover:text-red-700 p-2"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}
                            {settings.usefulLinks.length === 0 && (
                                <p className="text-sm text-gray-500 italic">No links added yet.</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Contact Information */}
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h2 className="text-lg font-semibold mb-4 text-orange-600">Contact Information (Footer)</h2>
                    <div className="grid gap-6 md:grid-cols-2">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Address</label>
                            <textarea
                                rows={3}
                                value={settings.address}
                                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                            />
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                                <input
                                    type="text"
                                    value={settings.phone}
                                    onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Email Address</label>
                                <input
                                    type="email"
                                    value={settings.email}
                                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Social Media Links */}
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h2 className="text-lg font-semibold mb-4 text-orange-600">Social Media Links</h2>
                    <div className="grid gap-6 md:grid-cols-2">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Facebook URL</label>
                            <input
                                type="url"
                                value={settings.facebook}
                                onChange={(e) => setSettings({ ...settings, facebook: e.target.value })}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Twitter (X) URL</label>
                            <input
                                type="url"
                                value={settings.twitter}
                                onChange={(e) => setSettings({ ...settings, twitter: e.target.value })}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">YouTube URL</label>
                            <input
                                type="url"
                                value={settings.youtube}
                                onChange={(e) => setSettings({ ...settings, youtube: e.target.value })}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Instagram URL</label>
                            <input
                                type="url"
                                value={settings.instagram}
                                onChange={(e) => setSettings({ ...settings, instagram: e.target.value })}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Developer Info */}
                <div className="bg-white p-6 rounded-lg shadow-sm border">
                    <h2 className="text-xl font-semibold mb-4">Developer Info</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Developer Name</label>
                            <input
                                type="text"
                                value={settings.developerName || ""}
                                onChange={(e) => setSettings({ ...settings, developerName: e.target.value })}
                                className="w-full border rounded px-3 py-2"
                                placeholder="e.g. Panchayat Management System"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Developer URL</label>
                            <input
                                type="text"
                                value={settings.developerUrl || ""}
                                onChange={(e) => setSettings({ ...settings, developerUrl: e.target.value })}
                                className="w-full border rounded px-3 py-2"
                                placeholder="e.g. https://example.com"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end">
                    <button
                        onClick={handleSubmit}
                        disabled={saving}
                        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                    >
                        {saving ? "Saving..." : "Save Settings"}
                    </button>
                </div>
            </form>
        </div>
    );
}

