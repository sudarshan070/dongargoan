"use client";

import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

export default function SettingsPage() {
    const [isLoading, setIsLoading] = useState(true);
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
                    marqueeText: data.title || "", // Using title for marquee text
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
        }
    };

    if (isLoading) return <div>Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-6">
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
                                placeholder="e.g. ग्रामपंचायत उटवद"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Location (Taluka/Dist)</label>
                            <input
                                type="text"
                                value={settings.gpAddress}
                                onChange={(e) => setSettings({ ...settings, gpAddress: e.target.value })}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none"
                                placeholder="e.g. ता जालना, जि. जालना"
                            />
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

                <div className="flex justify-end">
                    <button
                        type="submit"
                        className="rounded-md bg-blue-600 px-6 py-2 text-white hover:bg-blue-700 shadow-md"
                    >
                        Save Settings
                    </button>
                </div>
            </form>
        </div>
    );
}
