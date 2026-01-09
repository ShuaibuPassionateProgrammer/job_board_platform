import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IJob extends Document {
    title: string;
    company: string;
    location: string;
    type: 'Full-time' | 'Part-time' | 'Remote';
    salaryRange: string;
    description: string;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
}

const JobSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        company: { type: String, required: true },
        location: { type: String, required: true },
        type: {
            type: String,
            enum: ['Full-time', 'Part-time', 'Remote'],
            required: true,
        },
        salaryRange: { type: String, required: true },
        description: { type: String, required: true },
        tags: { type: [String], default: [] },
    },
    { timestamps: true }
);

// Add indexes for search performance
JobSchema.index({ title: 'text', description: 'text', company: 'text' });
JobSchema.index({ location: 1 });
JobSchema.index({ type: 1 });
JobSchema.index({ createdAt: -1 });

// Prevent overwrite model compilation error in HMR
const Job: Model<IJob> =
    mongoose.models.Job || mongoose.model<IJob>('Job', JobSchema);

export default Job;