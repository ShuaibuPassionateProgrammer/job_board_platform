'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function JobFilters() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [search, setSearch] = useState(searchParams.get('search') || '');
    const [location, setLocation] = useState(searchParams.get('location') || '');
    const [type, setType] = useState(searchParams.get('type') || '');

    // Update state when URL params change (e.g. back button)
    useEffect(() => {
        setSearch(searchParams.get('search') || '');
        setLocation(searchParams.get('location') || '');
        setType(searchParams.get('type') || '');
    }, [searchParams]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        if (search) params.set('search', search);
        if (location) params.set('location', location);
        if (type && type !== 'All Types') params.set('type', type);

        router.push(`/jobs?${params.toString()}`);
    };

    const clearFilters = () => {
        setSearch('');
        setLocation('');
        setType('');
        router.push('/jobs');
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg">Filter Jobs</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSearch} className="space-y-4">
                    <div className="space-y-2">
                        <label htmlFor="search" className="text-sm font-medium text-gray-700">
                            Keywords
                        </label>
                        <Input
                            id="search"
                            placeholder="Job title, keywords..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="location" className="text-sm font-medium text-gray-700">
                            Location
                        </label>
                        <Input
                            id="location"
                            placeholder="City, state, or remote"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="type" className="text-sm font-medium text-gray-700">
                            Job Type
                        </label>
                        <Select
                            id="type"
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                        >
                            <option value="">All Types</option>
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Remote">Remote</option>
                        </Select>
                    </div>

                    <div className="flex flex-col gap-2 pt-2">
                        <Button type="submit" className="w-full">
                            Search Jobs
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            className="w-full"
                            onClick={clearFilters}
                        >
                            Clear Filters
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
