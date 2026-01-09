import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { Briefcase } from 'lucide-react';

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center gap-2">
                        <Briefcase className="h-6 w-6 text-blue-600" />
                        <span className="text-xl font-bold tracking-tight text-gray-900">
                            JobBoard
                        </span>
                    </Link>
                </div>
                <nav className="hidden md:flex items-center gap-6">
                    <Link
                        href="/jobs"
                        className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
                    >
                        Find Jobs
                    </Link>
                    <Link
                        href="/admin/create"
                        className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
                    >
                        Post a Job
                    </Link>
                </nav>
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="sm" className="hidden sm:flex">
                        Sign In
                    </Button>
                    <Link href="/admin/create" className={buttonVariants({ size: 'sm' })}>
                        Post Job
                    </Link>
                </div>
            </div>
        </header>
    );
}
