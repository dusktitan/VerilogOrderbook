import React from 'react';
import { Mail, Briefcase, MapPin, Linkedin, Github } from 'lucide-react';

export default function Contact() {
    return (
        <div className="max-w-2xl mx-auto py-12">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-900 p-8 text-white">
                    <h1 className="text-2xl font-bold">Get in Touch</h1>
                    <p className="text-slate-300 mt-2">
                        Feel free to reach out regarding the project or potential collaborations.
                    </p>
                </div>

                <div className="p-8 space-y-8">
                    <div className="grid gap-6">
                        <div className="flex items-start p-4 rounded-lg bg-slate-50 hover:bg-blue-50 transition-colors">
                            <Mail className="w-6 h-6 text-blue-600 mt-1 mr-4" />
                            <div>
                                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Email</h3>
                                <a href="mailto:student@university.edu" className="text-slate-600 hover:text-blue-600 hover:underline">
                                    student@university.edu
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start p-4 rounded-lg bg-slate-50 hover:bg-blue-50 transition-colors">
                            <MapPin className="w-6 h-6 text-blue-600 mt-1 mr-4" />
                            <div>
                                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">University</h3>
                                <p className="text-slate-600">
                                    Department of Computer Systems Engineering<br />
                                    Engineering Building, Room 304<br />
                                    University Campus
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start p-4 rounded-lg bg-slate-50 hover:bg-blue-50 transition-colors">
                            <Briefcase className="w-6 h-6 text-blue-600 mt-1 mr-4" />
                            <div>
                                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Socials</h3>
                                <div className="flex gap-4 mt-2">
                                    <a href="#" className="flex items-center gap-2 text-slate-600 hover:text-slate-900">
                                        <Linkedin className="w-4 h-4" />
                                        <span className="text-sm">LinkedIn</span>
                                    </a>
                                    <a href="#" className="flex items-center gap-2 text-slate-600 hover:text-slate-900">
                                        <Github className="w-4 h-4" />
                                        <span className="text-sm">GitHub</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
