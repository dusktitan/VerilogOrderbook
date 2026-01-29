import React from 'react';
import { weeklyLogs } from '../data';
import { Calendar, Tag, ChevronRight } from 'lucide-react';

export default function Blog() {
    return (
        <div className="max-w-4xl mx-auto space-y-10">
            <div className="border-b border-slate-200 pb-4">
                <h1 className="text-3xl font-bold text-slate-900">Project Log</h1>
                <p className="text-slate-500 mt-2">Documenting the design and implementation journey.</p>
            </div>

            <div className="space-y-12">
                {weeklyLogs.map((log) => (
                    <article key={log.week} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                        <div className="border-b border-slate-100 bg-slate-50/50 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div>
                                <div className="flex items-center gap-2 text-sm text-blue-600 font-semibold mb-1">
                                    <span className="bg-blue-100 px-2 py-0.5 rounded text-xs uppercase tracking-wide">Week {log.week}</span>
                                    <div className="flex items-center gap-1 text-slate-500 font-normal">
                                        <Calendar className="w-3.5 h-3.5" />
                                        <span>{log.dateRange}</span>
                                    </div>
                                </div>
                                <h2 className="text-xl font-bold text-slate-900">{log.title}</h2>
                            </div>
                        </div>

                        <div className="p-6 md:p-8 space-y-8">
                            {/* Objectives */}
                            <section>
                                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Objectives</h3>
                                <ul className="list-disc list-inside space-y-1 text-slate-700">
                                    {log.objectives.map((obj, i) => <li key={i}>{obj}</li>)}
                                </ul>
                            </section>

                            {/* Work Completed */}
                            <section>
                                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Work Completed</h3>
                                <p className="text-slate-700 leading-relaxed text-justify">{log.workCompleted}</p>
                            </section>

                            <div className="grid md:grid-cols-2 gap-8">
                                {/* Technical Details */}
                                <section>
                                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Technical Details</h3>
                                    <p className="text-slate-600 text-sm leading-relaxed">{log.technicalDetails}</p>
                                </section>

                                {/* Challenges & Reflections */}
                                <section>
                                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Challenges & Reflections</h3>
                                    <p className="text-slate-600 text-sm leading-relaxed italic border-l-2 border-slate-300 pl-4">{log.reflections}</p>
                                    <p className="text-slate-600 text-sm leading-relaxed mt-2">{log.challenges}</p>
                                </section>
                            </div>

                            {/* Next Steps */}
                            <section className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Next Steps</h3>
                                <div className="flex items-center gap-2 text-slate-800 font-medium">
                                    <ChevronRight className="w-4 h-4 text-blue-500" />
                                    {log.nextSteps}
                                </div>
                            </section>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
