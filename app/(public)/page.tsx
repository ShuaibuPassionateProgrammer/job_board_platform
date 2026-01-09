import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Briefcase, Search } from 'lucide-react';

export default function Home() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] bg-gradient-to-b from-blue-50 to-white px-4 text-center">
            <div className="rounded-full bg-blue-100 p-4 mb-8">
                <Briefcase className="h-12 w-12 text-blue-600" />
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl mb-6">
                Find Your Dream Job Today
            </h1>
            <p className="max-w-2xl text-lg text-gray-600 mb-10">
                Browse thousands of job openings from top companies. Whether you're looking for
                full-time, part-time, or remote work, we have the perfect role for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/jobs" className={buttonVariants({ size: 'lg', className: 'gap-2' })}>
                    <Search className="h-5 w-5" />
                    Browse Jobs
                </Link>
                <Link href="/admin/create" className={buttonVariants({ size: 'lg', variant: 'outline' })}>
                    Post a Job
                </Link>
            </div>
        </div>
    );
}
