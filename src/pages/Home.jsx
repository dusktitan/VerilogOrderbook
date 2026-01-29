import React from 'react';
import { Terminal, Cpu, Zap, Activity } from 'lucide-react';

export default function Home() {
    return (
        <div className="space-y-12">
            {/* Hero Section */}
            <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="md:flex">
                    <div className="p-8 md:p-12 md:w-2/3 space-y-6">
                        <div className="space-y-2">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                Final Year Project
                            </span>
                            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                                FPGA-Accelerated Limit Order Book & Matching Engine
                            </h1>
                            <p className="text-lg text-slate-600 max-w-2xl">
                                Designing a low-latency financial exchange engine using SystemVerilog on a Xilinx Artix-7 FPGA.
                                Exploring the intersection of digital logic design and high-frequency trading infrastructure.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm text-slate-500 font-medium">
                            <div className="flex items-center gap-1.5">
                                <Cpu className="w-4 h-4" />
                                <span>Computer Systems Engineering</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Terminal className="w-4 h-4" />
                                <span>System Verilog / C++</span>
                            </div>
                        </div>
                    </div>
                    <div className="bg-slate-100 md:w-1/3 min-h-[200px] flex items-center justify-center border-l border-slate-200">
                        {/* Profile Placeholder */}
                        <div className="text-center p-6">
                            <div className="w-32 h-32 mx-auto bg-slate-300 rounded-full flex items-center justify-center mb-4 ring-4 ring-white shadow-sm">
                                <span className="text-slate-500 font-medium">Photo</span>
                            </div>
                            <h3 className="font-semibold text-slate-900">Student Name</h3>
                            <p className="text-slate-500 text-sm">Undergraduate Engineer</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Interests Grid */}
            <section>
                <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-600" />
                    Technical Interests
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        {
                            title: "FPGA Design",
                            desc: "RTL design, timing analysis, and hardware acceleration.",
                            icon: Cpu,
                        },
                        {
                            title: "Low-Latency Systems",
                            desc: "Optimizing critical paths and minimizing memory access times.",
                            icon: Zap,
                        },
                        {
                            title: "Financial Tech",
                            desc: "Market microstructure and electronic trading protocols (FIX/OUCH).",
                            icon: Terminal, // Using Terminal as generic tech icon
                        },
                    ].map((item, idx) => (
                        <div key={idx} className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm hover:border-blue-300 transition-colors">
                            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                                <item.icon className="w-5 h-5" />
                            </div>
                            <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
                            <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Project Status Snippet */}
            <section className="bg-slate-900 text-slate-300 rounded-xl p-8 shadow-lg">
                <div className="md:flex justify-between items-center">
                    <div>
                        <h2 className="text-white text-lg font-semibold mb-2">Current Status</h2>
                        <p className="text-slate-400">Week 2: Basic Matching Logic Simulation complete. Moving to optimization.</p>
                    </div>
                    <div className="mt-4 md:mt-0">
                        <span className="inline-block w-3 h-3 bg-green-500 rounded-full animate-pulse mr-2"></span>
                        <span className="text-sm font-mono text-green-400">Active Development</span>
                    </div>
                </div>
            </section>
        </div>
    );
}
