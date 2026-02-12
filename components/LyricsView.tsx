
import React, { useEffect, useState } from 'react';
import { Track, LyricsData } from '../types';
import { getLyricsAndMeaning } from '../services/geminiService';

interface LyricsViewProps {
  track: Track;
  onClose: () => void;
}

const LyricsView: React.FC<LyricsViewProps> = ({ track, onClose }) => {
  const [data, setData] = useState<LyricsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getLyricsAndMeaning(track).then(res => {
      setData(res);
      setLoading(false);
    });
  }, [track]);

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-3xl animate-in fade-in zoom-in-95 duration-500 overflow-y-auto">
      <div className="max-w-4xl mx-auto px-8 py-20 min-h-screen flex flex-col md:flex-row gap-12">
        
        {/* Left: Track Info */}
        <div className="md:w-1/3 space-y-8 md:sticky md:top-20 h-fit">
          <img 
            src={track.coverUrl} 
            alt={track.title} 
            className="w-full aspect-square object-cover rounded-2xl shadow-2xl shadow-white/5" 
          />
          <div>
            <h1 className="text-4xl font-black mb-2">{track.title}</h1>
            <p className="text-xl text-zinc-400 font-bold">{track.artist}</p>
            <p className="text-sm text-zinc-500 mt-2">{track.album}</p>
          </div>
          
          <button 
            onClick={onClose}
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors group"
          >
            <svg className="w-6 h-6 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            <span className="font-bold">Go Back</span>
          </button>
        </div>

        {/* Right: Lyrics & Meaning */}
        <div className="md:w-2/3 space-y-16">
          {loading ? (
            <div className="space-y-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-10 bg-zinc-800 animate-pulse rounded-md" style={{ width: `${Math.random() * 40 + 60}%` }}></div>
              ))}
            </div>
          ) : (
            <>
              <section className="space-y-6">
                <h3 className="text-xs font-black text-green-500 uppercase tracking-widest">Lyrics</h3>
                <div className="space-y-4">
                  {data?.lines.map((line, i) => (
                    <p key={i} className="text-4xl md:text-5xl font-black text-white/40 hover:text-white transition-all cursor-default leading-tight">
                      {line}
                    </p>
                  ))}
                </div>
              </section>

              <section className="bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800 space-y-4">
                <h3 className="text-xs font-black text-green-500 uppercase tracking-widest">Song Story</h3>
                <p className="text-xl text-zinc-300 leading-relaxed italic">"{data?.story}"</p>
                <div className="pt-4 border-t border-zinc-800 mt-4">
                  <h4 className="font-bold text-white mb-2">Meaning</h4>
                  <p className="text-zinc-400 leading-relaxed">{data?.meaning}</p>
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LyricsView;
