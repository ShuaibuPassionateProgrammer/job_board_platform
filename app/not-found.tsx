import Link from 'next/link';
import { Button, buttonVariants } from '@/components/ui/button';
import { FileQuestion } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="flex h-[calc(100vh-4rem)] flex-col items-center justify-center gap-4 text-center px-4">
            <div className="rounded-full bg-gray-100 p-3">
                <FileQuestion className="h-8 w-8 text-gray-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Page Not Found</h2>
            <p className="max-w-md text-gray-600">
                The page you are looking for does not exist or has been moved.
            </p>
            <Link href="/" className={buttonVariants({ variant: 'primary' })}>
                Go Home
            </Link>
        </div>
    );
}
