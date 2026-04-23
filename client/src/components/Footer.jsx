import { Briefcase, Send, Globe, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 py-12 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <Briefcase className="h-6 w-6 text-primary" />
                            <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                                KaamSetu
                            </span>
                        </div>
                        <p className="text-gray-500 max-w-sm">
                            Empowering India's unorganized workforce by connecting them with reliable opportunities through technology.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Platform</h4>
                        <ul className="space-y-2 text-gray-600 text-sm">
                            <li><a href="#" className="hover:text-primary">Find Jobs</a></li>
                            <li><a href="#" className="hover:text-primary">Post a Job</a></li>
                            <li><a href="#" className="hover:text-primary">How it works</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Contact</h4>
                        <ul className="space-y-2 text-gray-600 text-sm">
                            <li>support@kaamsetu.in</li>
                            <li className="flex gap-4 mt-4">
                                <Send className="h-5 w-5 text-gray-400 hover:text-sky-500 cursor-pointer" />
                                <Globe className="h-5 w-5 text-gray-400 hover:text-gray-900 cursor-pointer" />
                                <Mail className="h-5 w-5 text-gray-400 hover:text-blue-700 cursor-pointer" />
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-50 mt-12 pt-8 text-center text-gray-400 text-sm">
                    &copy; {new Date().getFullYear()} KaamSetu Platform. All rights reserved. Made for Bharat.
                </div>
            </div>
        </footer>
    );
}
