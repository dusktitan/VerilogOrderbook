import React from 'react';
import { galleryImages } from '../data';
import { ImageIcon } from 'lucide-react';

export default function Gallery() {
    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-10 border-b border-slate-200 pb-4">
                <h1 className="text-3xl font-bold text-slate-900">Project Gallery</h1>
                <p className="text-slate-500 mt-2">Diagrams, waveforms, and hardware setups.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {galleryImages.map((img) => (
                    <div key={img.id} className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
                        <div className="aspect-video w-full overflow-hidden bg-slate-100 relative">
                            <img
                                src={img.src}
                                alt={img.alt}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                        </div>
                        <div className="p-4">
                            <div className="flex items-start justify-between gap-2">
                                <p className="text-sm font-medium text-slate-900">{img.caption}</p>
                                <ImageIcon className="w-4 h-4 text-slate-400 mt-0.5" />
                            </div>
                            <p className="text-xs text-slate-500 mt-2">{img.alt}</p>
                        </div>
                    </div>
                ))}

                {/* Placeholder for future images */}
                <div className="bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-8 text-center min-h-[250px] opacity-75">
                    <div className="p-3 bg-white rounded-full mb-3 shadow-sm">
                        <ImageIcon className="w-6 h-6 text-slate-300" />
                    </div>
                    <p className="text-sm font-medium text-slate-500">More visuals to be added</p>
                </div>
            </div>
        </div>
    );
}
