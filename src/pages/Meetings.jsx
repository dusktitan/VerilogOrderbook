import React from 'react';
import { meetings } from '../data';
import { Users, CheckCircle, AlertCircle } from 'lucide-react';

export default function Meetings() {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-10 w-full flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Supervisor Meetings</h1>
                    <p className="text-slate-500 mt-2">Record of discussions, feedback, and action items.</p>
                </div>
                <Users className="w-8 h-8 text-slate-300" />
            </div>

            <div className="relative border-l border-slate-200 ml-3 md:ml-6 space-y-12">
                {meetings.map((meeting, index) => (
                    <div key={index} className="pl-8 relative">
                        {/* Timeline Dot */}
                        <span className="absolute -left-1.5 top-2 h-3 w-3 rounded-full bg-blue-600 ring-4 ring-slate-50"></span>

                        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{meeting.date}</span>

                            <div className="mt-4 space-y-6">
                                {/* Discussion Points */}
                                <div>
                                    <h4 className="text-sm font-semibold text-slate-900 mb-2 flex items-center gap-2">
                                        Discussion Points
                                    </h4>
                                    <ul className="list-disc list-inside text-slate-700 space-y-1 text-sm">
                                        {meeting.points.map((p, i) => <li key={i}>{p}</li>)}
                                    </ul>
                                </div>

                                {/* Feedback */}
                                <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-100">
                                    <h4 className="text-xs font-bold text-yellow-800 uppercase tracking-wider mb-2 flex items-center gap-2">
                                        <AlertCircle className="w-3 h-3" />
                                        Supervisor Feedback
                                    </h4>
                                    <p className="text-slate-800 text-sm">{meeting.feedback}</p>
                                </div>

                                {/* Action Items */}
                                <div>
                                    <h4 className="text-sm font-semibold text-slate-900 mb-2 flex items-center gap-2">
                                        <CheckCircle className="w-4 h-4 text-green-600" />
                                        Action Items
                                    </h4>
                                    <p className="text-slate-700 text-sm">{meeting.actions}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
