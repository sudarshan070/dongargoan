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
    metadata: { type: Map, of: String }, // Flexible key-value pairs
}, { timestamps: true });

export const Content = models.Content || model("Content", ContentSchema);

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
