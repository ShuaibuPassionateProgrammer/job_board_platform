import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import connectDB from '@/lib/db';
import Job, { IJob } from '@/models/Job';
import { Button, buttonVariants } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Clock, DollarSign, Calendar, ArrowLeft, Briefcase } from 'lucide-react';

interface JobPageProps {
    params: Promise<{ id: string }>;
}

interface SerializedJob extends Omit<IJob, '_id' | 'createdAt' | 'updatedAt'> {
    _id: string;
    createdAt: Date;
    updatedAt: Date;
}

async function getJob(id: string) {
    await connectDB();
    try {
        const job = await Job.findById(id).lean();
        if (!job) return null;
        return {
            ...job,
            _id: job._id.toString(),
            createdAt: job.createdAt,
            updatedAt: job.updatedAt,
        } as unknown as SerializedJob;
    } catch (error) {
        return null;
    }
}

export async function generateMetadata({ params }: JobPageProps): Promise<Metadata> {
    const { id } = await params;
    const job = await getJob(id);

    if (!job) {
        return {
            title: 'Job Not Found',
        };
    }

    return {
        title: `${job.title} at ${job.company} | JobBoard`,
        description: `Apply for ${job.title} at ${job.company}. ${job.location}. ${job.type}.`,
    };
}

export default async function JobPage({ params }: JobPageProps) {
    const { id } = await params;
    const job = await getJob(id);

    if (!job) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <div className="mb-6">
                <Link
                    href="/jobs"
                    className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600"
                >
                    <ArrowLeft className="mr-1 h-4 w-4" />
                    Back to Jobs
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
                                <div className="mt-2 flex items-center gap-2 text-lg font-medium text-gray-600">
                                    <Briefcase className="h-5 w-5" />
                                    {job.company}
                                </div>
                            </div>
                            <Badge variant={job.type === 'Full-time' ? 'default' : 'secondary'} className="text-sm px-3 py-1 self-start">
                                {job.type}
                            </Badge>
                        </div>

                        <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-600 border-t border-gray-100 pt-6">
                            <div className="flex items-center gap-1.5">
                                <MapPin className="h-5 w-5 text-gray-400" />
                                {job.location}
                            </div>
                            <div className="flex items-center gap-1.5">
                                <DollarSign className="h-5 w-5 text-gray-400" />
                                {job.salaryRange}
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Calendar className="h-5 w-5 text-gray-400" />
                                Posted {new Date(job.createdAt).toLocaleDateString()}
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Job Description</h2>
                        <div className="prose prose-blue max-w-none text-gray-600 whitespace-pre-wrap">
                            {job.description}
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <Card className="sticky top-24">
                        <CardContent className="p-6 space-y-6">
                            <h3 className="text-lg font-semibold text-gray-900">Apply for this job</h3>
                            <p className="text-sm text-gray-500">
                                Interested in this role? Click the button below to start your application.
                            </p>
                            <Button className="w-full" size="lg">
                                Apply Now
                            </Button>

                            <div className="border-t border-gray-100 pt-6 mt-6">
                                <h4 className="text-sm font-medium text-gray-900 mb-3">Tags</h4>
                                <div className="flex flex-wrap gap-2">
                                    {job.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}