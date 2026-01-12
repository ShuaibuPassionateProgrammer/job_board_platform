'use client';

import { useTransition } from 'react';
import { createJob } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CreateJobPage() {
    const [isPending, startTransition] = useTransition();

    const handleSubmit = (formData: FormData) => {
        startTransition(async () => {
            try {
                await createJob(formData);
            } catch (error) {
                alert('Failed to create job. Please try again.');
            }
        });
    };

    return (
        <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8 max-w-2xl">
            <div className="mb-6">
                <Link
                    href="/jobs"
                    className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600"
                >
                    <ArrowLeft className="mr-1 h-4 w-4" />
                    Back to Jobs
                </Link>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl">Post a New Job</CardTitle>
                </CardHeader>
                <CardContent>
                    <form action={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label htmlFor="title" className="text-sm font-medium text-gray-700">
                                Job Title
                            </label>
                            <Input id="title" name="title" placeholder="e.g. Senior Frontend Engineer" required />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="company" className="text-sm font-medium text-gray-700">
                                Company Name
                            </label>
                            <Input id="company" name="company" placeholder="e.g. Acme Corp" required />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label htmlFor="location" className="text-sm font-medium text-gray-700">
                                    Location
                                </label>
                                <Input id="location" name="location" placeholder="e.g. San Francisco, CA" required />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="type" className="text-sm font-medium text-gray-700">
                                    Job Type
                                </label>
                                <Select id="type" name="type" required>
                                    <option value="">Select Type</option>
                                    <option value="Full-time">Full-time</option>
                                    <option value="Part-time">Part-time</option>
                                    <option value="Remote">Remote</option>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="salaryRange" className="text-sm font-medium text-gray-700">
                                Salary Range
                            </label>
                            <Input id="salaryRange" name="salaryRange" placeholder="e.g. $120k - $150k" required />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="tags" className="text-sm font-medium text-gray-700">
                                Tags (comma separated)
                            </label>
                            <Input id="tags" name="tags" placeholder="e.g. React, TypeScript, Next.js" />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="description" className="text-sm font-medium text-gray-700">
                                Job Description
                            </label>
                            <Textarea
                                id="description"
                                name="description"
                                placeholder="Describe the role, responsibilities, and requirements..."
                                className="min-h-[200px]"
                                required
                            />
                        </div>

                        <div className="pt-4">
                            <Button type="submit" className="w-full" disabled={isPending}>
                                {isPending ? 'Posting Job...' : 'Post Job'}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
