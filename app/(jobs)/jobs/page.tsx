import { Metadata } from 'next';
import connectDB from '@/lib/db';
import Job from '@/models/Job';
import { JobCard } from '@/components/jobs/JobCard';
import { JobFilters } from '@/components/jobs/JobFilters';
import { Pagination } from '@/components/ui/pagination';
import { Search } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Browse Jobs | JobBoard',
    description: 'Find your next career opportunity.',
};

interface JobsPageProps {
    searchParams: Promise<{
        search?: string;
        location?: string;
        type?: string;
        page?: string;
    }>;
}

interface SerializedJob {
    _id: string;
    title: string;
    company: string;
    location: string;
    type: string;
    salaryRange: string;
    description: string;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
}

export default async function JobsPage({ searchParams }: JobsPageProps) {
    await connectDB();

    const params = await searchParams;
    const page = parseInt(params.page || '1');
    const limit = 10;
    const skip = (page - 1) * limit;

    const query: any = {};

    if (params.search) {
        query.$or = [
            { title: { $regex: params.search, $options: 'i' } },
            { description: { $regex: params.search, $options: 'i' } },
            { company: { $regex: params.search, $options: 'i' } },
        ];
    }

    if (params.location) {
        query.location = { $regex: params.location, $options: 'i' };
    }

    if (params.type && params.type !== 'All Types') {
        query.type = params.type;
    }

    const totalJobs = await Job.countDocuments(query);
    const totalPages = Math.ceil(totalJobs / limit);

    const jobs = await Job.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean();

    // Convert _id and dates to strings/numbers for serialization
    const serializedJobs = jobs.map((job) => ({
        ...job,
        _id: job._id.toString(),
        createdAt: job.createdAt,
        updatedAt: job.updatedAt,
    })) as unknown as SerializedJob[];

    return (
        <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Browse Jobs</h1>
                <p className="mt-2 text-gray-600">
                    Showing {jobs.length} of {totalJobs} jobs
                </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
                <aside className="lg:col-span-1">
                    <JobFilters />
                </aside>

                <main className="lg:col-span-3">
                    {serializedJobs.length > 0 ? (
                        <div className="space-y-4">
                            {serializedJobs.map((job) => (
                                <JobCard key={job._id} job={job as any} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 bg-white p-12 text-center">
                            <div className="rounded-full bg-gray-100 p-3">
                                <Search className="h-6 w-6 text-gray-400" />
                            </div>
                            <h3 className="mt-4 text-lg font-semibold text-gray-900">
                                No jobs found
                            </h3>
                            <p className="mt-2 text-gray-500">
                                Try adjusting your search filters to find what you're looking for.
                            </p>
                        </div>
                    )}

                    {totalPages > 1 && (
                        <Pagination
                            currentPage={page}
                            totalPages={totalPages}
                            baseUrl="/jobs"
                            searchParams={params}
                        />
                    )}
                </main>
            </div>
        </div>
    );
}