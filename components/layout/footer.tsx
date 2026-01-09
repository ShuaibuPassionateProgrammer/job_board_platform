import Link from 'next/link';
import { Briefcase } from 'lucide-react';

export function Footer() {
    return (
        <footer className="border-t border-gray-200 bg-white">
            <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Briefcase className="h-6 w-6 text-blue-600" />
                            <span className="text-xl font-bold text-gray-900">JobBoard</span>
                        </div>
                        <p className="text-sm text-gray-500">
                            Connecting talent with opportunity. The best place to find your next
                            career move.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900">For Candidates</h3>
                        <ul className="mt-4 space-y-2">
                            <li>
                                <Link href="/jobs" className="text-sm text-gray-500 hover:text-blue-600">
                                    Browse Jobs
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-sm text-gray-500 hover:text-blue-600">
                                    Browse Companies
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-sm text-gray-500 hover:text-blue-600">
                                    Salary Guide
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900">For Employers</h3>
                        <ul className="mt-4 space-y-2">
                            <li>
                                <Link href="/admin/create" className="text-sm text-gray-500 hover:text-blue-600">
                                    Post a Job
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-sm text-gray-500 hover:text-blue-600">
                                    Pricing
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-sm text-gray-500 hover:text-blue-600">
                                    Resources
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900">Legal</h3>
                        <ul className="mt-4 space-y-2">
                            <li>
                                <Link href="#" className="text-sm text-gray-500 hover:text-blue-600">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-sm text-gray-500 hover:text-blue-600">
                                    Terms of Service
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-gray-200 pt-8">
                    <p className="text-center text-sm text-gray-400">
                        &copy; {new Date().getFullYear()} JobBoard Platform. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
