import mongoose, { Schema, model, models } from "mongoose";

// User Schema (Admin)
const UserSchema = new Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
}, { timestamps: true });

export const User = models.User || model("User", UserSchema);

// Content Schema (Dynamic Page Content)
const ContentSchema = new Schema({
    section: { type: String, required: true, unique: true }, // e.g., 'about', 'structure', 'contact'
    title: { type: String },
    title2: { type: String }, // Second column title
    subtitle: { type: String },
    subtitle2: { type: String }, // Second column subtitle
    body: { type: String }, // Rich text
    body2: { type: String }, // Second rich text block
    images: [{ type: String }],
    metadata: { type: Schema.Types.Mixed }, // Flexible key-value pairs or JSON objects
}, { timestamps: true });

if (models.Content) delete models.Content;
export const Content = model("Content", ContentSchema);

// Staff Schema (Padadhikari)
const StaffSchema = new Schema({
    name: { type: String, required: true },
    title: { type: String, required: true }, // Designation
    image: { type: String },
    type: { type: String, enum: ['administrative', 'employee', 'representative'], required: true }, // administrative=Prashaskiya, representative=Padadhikari, employee=Karmachari
    showOnHome: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
}, { timestamps: true });

if (models.Staff) delete models.Staff;
export const Staff = model("Staff", StaffSchema);

// Gallery Schema
const GallerySchema = new Schema({
    title: { type: String, required: true },
    images: [{
        url: { type: String, required: true },
        caption: { type: String },
    }],
}, { timestamps: true });

export const Gallery = models.Gallery || model("Gallery", GallerySchema);

// Scheme Schema (Yojana)
const SchemeSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String },
    slug: { type: String, required: true, unique: true },
    content: { type: String }, // Rich text
    isExternal: { type: Boolean, default: false },
    link: { type: String },
}, { timestamps: true });

export const Scheme = models.Scheme || model("Scheme", SchemeSchema);

// Beneficiary Schema (Labharthi)
const BeneficiarySchema = new Schema({
    schemeId: { type: Schema.Types.ObjectId, ref: 'Scheme' }, // Optional link to scheme
    title: { type: String, required: true },
    pdfUrl: { type: String, required: true },
    category: { type: String }, // e.g., 'divyang', 'sc', 'st'
}, { timestamps: true });

export const Beneficiary = models.Beneficiary || model("Beneficiary", BeneficiarySchema);

// Complaint Schema (Takrar)
const ComplaintSchema = new Schema({
    name: { type: String, required: true },
    mobile: { type: String, required: true },
    category: { type: String, required: true }, // e.g., 'पाणीपुरवठा', 'दिवाबत्ती', 'साफसफाई', 'आरोग्य', 'इतर'
    description: { type: String, required: true },
    status: { type: String, default: 'Pending', enum: ['Pending', 'Resolved', 'Rejected'] },
}, { timestamps: true });

if (models.Complaint) delete models.Complaint;
export const Complaint = model("Complaint", ComplaintSchema);
