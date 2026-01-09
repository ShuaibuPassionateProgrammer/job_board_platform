import * as React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button, buttonVariants } from './button';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    baseUrl: string;
    searchParams?: Record<string, string | undefined>;
}

export function Pagination({
    currentPage,
    totalPages,
    baseUrl,
    searchParams = {},
}: PaginationProps) {
    const createPageUrl = (page: number) => {
        const params = new URLSearchParams();
        Object.entries(searchParams).forEach(([key, value]) => {
            if (value) params.set(key, value);
        });
        params.set('page', page.toString());
        return `${baseUrl}?${params.toString()}`;
    };

    return (
        <div className="flex items-center justify-center space-x-2 mt-8">
            {currentPage > 1 ? (
                <Link
                    href={createPageUrl(currentPage - 1)}
                    className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                    Previous
                </Link>
            ) : (
                <Button variant="outline" size="sm" disabled>
                    Previous
                </Button>
            )}

            <span className="text-sm text-gray-600">
                Page {currentPage} of {totalPages}
            </span>

            {currentPage < totalPages ? (
                <Link
                    href={createPageUrl(currentPage + 1)}
                    className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                    Next
                </Link>
            ) : (
                <Button variant="outline" size="sm" disabled>
                    Next
                </Button>
            )}
        </div>
    );
}
