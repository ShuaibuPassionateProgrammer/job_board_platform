import Link from 'next/link';
import { MapPin, Clock, DollarSign, Calendar } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { IJob } from '@/models/Job';

// Simple date formatter since I can't install new deps mid-stream easily without checking
function formatDate(date: Date) {
    return new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
}

interface JobCardProps {
    job: IJob & { _id: string }; // Ensure _id is string
}

export function JobCard({ job }: JobCardProps) {
    return (
        <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-xl font-bold text-gray-900">
                            <Link href={`/jobs/${job._id}`} className="hover:underline">
                                {job.title}
                            </Link>
                        </CardTitle>
                        <p className="text-sm font-medium text-gray-500 mt-1">{job.company}</p>
                    </div>
                    <Badge variant={job.type === 'Full-time' ? 'default' : 'secondary'}>
                        {job.type}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                    </div>
                    <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        {job.salaryRange}
                    </div>
                    <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {formatDate(job.createdAt)}
                    </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                    {job.tags.slice(0, 3).map((tag) => (
                        <span
                            key={tag}
                            className="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </CardContent>
            <CardFooter>
                <Link href={`/jobs/${job._id}`} className={buttonVariants({ variant: 'outline', className: 'w-full' })}>
                    View Details
                </Link>
            </CardFooter>
        </Card>
    );
}
