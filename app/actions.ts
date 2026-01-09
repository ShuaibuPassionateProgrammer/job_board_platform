'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import connectDB from '@/lib/db';
import Job from '@/models/Job';

export async function createJob(formData: FormData) {
    await connectDB();

    const title = formData.get('title') as string;
    const company = formData.get('company') as string;
    const location = formData.get('location') as string;
    const type = formData.get('type') as string;
    const salaryRange = formData.get('salaryRange') as string;
    const description = formData.get('description') as string;
    const tagsString = formData.get('tags') as string;

    if (!title || !company || !location || !type || !salaryRange || !description) {
        throw new Error('Missing required fields');
    }

    const tags = tagsString
        ? tagsString.split(',').map((tag) => tag.trim()).filter(Boolean)
        : [];

    try {
        await Job.create({
            title,
            company,
            location,
            type,
            salaryRange,
            description,
            tags,
        });
    } catch (error) {
        console.error('Failed to create job:', error);
        throw new Error('Failed to create job');
    }

    revalidatePath('/jobs');
    redirect('/jobs');
}
