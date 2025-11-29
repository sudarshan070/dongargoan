"use client";

import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

interface ComplaintModalProps {
    isOpen: boolean;
    onClose: () => void;
}

interface ComplaintFormData {
    name: string;
    mobile: string;
    category: string;
    description: string;
}

export default function ComplaintModal({ isOpen, onClose }: ComplaintModalProps) {
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ComplaintFormData>();

    if (!isOpen) return null;

    const onSubmit = async (data: ComplaintFormData) => {
        try {
            const res = await fetch("/api/complaints", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error("Failed to submit complaint");

            toast.success("तक्रार यशस्वीरित्या नोंदवली गेली!");
            reset();
            onClose();
        } catch (error) {
            console.error(error);
            toast.error("तक्रार नोंदवताना त्रुटी आली. कृपया पुन्हा प्रयत्न करा.");
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-xl bg-white shadow-2xl animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between border-b p-4">
                    <h2 className="text-xl font-bold text-gray-800">तक्रार नोंदवा</h2>
                    <button onClick={onClose} className="rounded-full p-1 hover:bg-gray-100 transition-colors">
                        <X className="h-5 w-5 text-gray-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">पूर्ण नाव</label>
                        <input
                            {...register("name", { required: "नाव आवश्यक आहे" })}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                            placeholder="आपले नाव"
                        />
                        {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">मोबाईल नंबर</label>
                        <input
                            {...register("mobile", {
                                required: "मोबाईल नंबर आवश्यक आहे",
                                pattern: { value: /^[0-9]{10}$/, message: "वैध 10 अंकी मोबाईल नंबर टाका" }
                            })}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                            placeholder="9876543210"
                            maxLength={10}
                        />
                        {errors.mobile && <span className="text-xs text-red-500">{errors.mobile.message}</span>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">तक्रार प्रकार</label>
                        <select
                            {...register("category", { required: "तक्रार प्रकार आवश्यक आहे" })}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                        >
                            <option value="">निवडा</option>
                            <option value="पाणीपुरवठा">पाणीपुरवठा</option>
                            <option value="दिवाबत्ती">दिवाबत्ती</option>
                            <option value="साफसफाई">साफसफाई</option>
                            <option value="आरोग्य">आरोग्य</option>
                            <option value="इतर">इतर</option>
                        </select>
                        {errors.category && <span className="text-xs text-red-500">{errors.category.message}</span>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">सविस्तर माहिती</label>
                        <textarea
                            {...register("description", { required: "माहिती आवश्यक आहे" })}
                            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 min-h-[100px]"
                            placeholder="तक्रारीचे स्वरूप..."
                        />
                        {errors.description && <span className="text-xs text-red-500">{errors.description.message}</span>}
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50 font-medium"
                        >
                            रद्द करा
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex-1 rounded-lg bg-orange-600 px-4 py-2 text-white hover:bg-orange-700 font-medium disabled:opacity-50"
                        >
                            {isSubmitting ? "सबमिट करत आहे..." : "तक्रार नोंदवा"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
