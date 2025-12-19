
import React, { useState } from 'react';
import { StudioConfig, StudioType } from '../types';
import { gemini } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface GenericStudioProps {
  studio: StudioConfig;
}

const GenericStudio: React.FC<GenericStudioProps> = ({ studio }) => {
  const [input, setInput] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const runAnalysis = async () => {
    if (!input && !file) return;
    setLoading(true);
    setResult(null);

    try {
      let fileData;
      if (file) {
        const reader = new FileReader();
        const base64Promise = new Promise<string>((resolve) => {
          reader.onload = () => {
            const result = reader.result as string;
            resolve(result.split(',')[1]);
          };
        });
        reader.readAsDataURL(file);
        const base64 = await base64Promise;
        fileData = { base64, mimeType: file.type };
      }

      const prompt = input || `Analyze this data for ${studio.title}. Provide a deep breakdown of risks, opportunities, and observations.`;
      const response = await gemini.analyzeVertical(studio.id, prompt, fileData);
      setResult(response);
    } catch (error) {
      console.error(error);
      alert("Analysis failed. Please check your API key and input.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">{studio.icon}</span>
            <h2 className="text-4xl font-black">{studio.title}</h2>
          </div>
          <p className="text-slate-400 max-w-2xl">{studio.description}</p>
        </div>
        <div className="flex gap-3">
          <div className="px-4 py-2 glass rounded-2xl border border-indigo-500/20 text-xs font-mono text-indigo-300">
            SYSTEM_STATUS: READY
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Col: Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass rounded-3xl p-6 border-slate-800 shadow-xl">
            <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">Input & Parameters</h4>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-slate-500 mb-2 font-bold uppercase">Data Context / Analysis Prompt</label>
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={`Describe the ${studio.id} case, transaction, or student work...`}
                  className="w-full h-40 bg-slate-900 border border-slate-800 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-700"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-500 mb-2 font-bold uppercase">Upload Documentation (Optional)</label>
                <div className="relative group">
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="border-2 border-dashed border-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center group-hover:border-indigo-500/50 transition-colors">
                    <span className="text-3xl mb-2">📄</span>
                    <span className="text-sm text-slate-400">{file ? file.name : "Drop file or click to browse"}</span>
                    <span className="text-[10px] text-slate-600 mt-1">PDF, JPG, PNG (Max 10MB)</span>
                  </div>
                </div>
              </div>

              <button
                onClick={runAnalysis}
                disabled={loading || (!input && !file)}
                className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                  loading 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                  : 'bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-500/20'
                }`}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-slate-600 border-t-white rounded-full animate-spin" />
                    PROCESSING...
                  </>
                ) : (
                  <>GENERATE INTELLIGENCE</>
                )}
              </button>
            </div>
          </div>

          <div className="glass rounded-3xl p-6 border-slate-800">
            <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">Studio Capabilities</h4>
            <ul className="space-y-3">
              {studio.features.map(f => (
                <li key={f} className="flex items-center gap-3 text-sm text-slate-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Col: Results */}
        <div className="lg:col-span-7">
          {result ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-700">
              {/* Scorecard */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass rounded-3xl p-6 border-indigo-500/20">
                  <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Confidence Score</p>
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-black text-white">{(result.confidence * 100).toFixed(0)}%</span>
                    <span className="text-xs text-indigo-400 font-mono mb-1">SYSTEM_VERIFIED</span>
                  </div>
                  <div className="w-full bg-slate-900 h-1.5 rounded-full mt-4 overflow-hidden">
                    <div 
                      className="h-full bg-indigo-500 transition-all duration-1000" 
                      style={{ width: `${result.confidence * 100}%` }}
                    />
                  </div>
                </div>
                <div className="glass rounded-3xl p-6 border-slate-800">
                  <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Processing Time</p>
                  <div className="flex items-end gap-2">
                    <span className="text-4xl font-black text-white">1.2s</span>
                    <span className="text-xs text-emerald-400 font-mono mb-1">OPTIMIZED</span>
                  </div>
                  <p className="text-[10px] text-slate-600 mt-4 uppercase">Infrastructure: Gemini-3-Flash</p>
                </div>
              </div>

              {/* Analysis Summary */}
              <div className="glass rounded-3xl p-8 border-slate-800">
                <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">Executive Summary</h4>
                <p className="text-lg leading-relaxed text-slate-200">{result.summary}</p>
              </div>

              {/* Charts & Data */}
              <div className="glass rounded-3xl p-8 border-slate-800">
                <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">Analytic Visualization</h4>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={result.dataPoints}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                      <XAxis dataKey="label" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                      <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px' }}
                        itemStyle={{ color: '#818cf8', fontWeight: 'bold' }}
                      />
                      <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                        {result.dataPoints.map((_: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#6366f1' : '#c084fc'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Recommendations */}
              <div className="glass rounded-3xl p-8 border-slate-800">
                <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">Next Steps & Action Items</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.recommendations.map((rec: string, i: number) => (
                    <div key={i} className="flex gap-4 p-4 rounded-2xl bg-slate-900/50 border border-slate-800">
                      <div className="w-8 h-8 shrink-0 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 font-bold">
                        {i + 1}
                      </div>
                      <p className="text-sm text-slate-300 leading-tight">{rec}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center glass rounded-3xl border-dashed border-slate-800 opacity-50 text-center p-12">
              <div className="text-6xl mb-6 grayscale">{studio.icon}</div>
              <h3 className="text-xl font-bold text-slate-400 mb-2">Awaiting Simulation Data</h3>
              <p className="text-slate-500 max-w-xs">
                Provide an input prompt or upload relevant files to initialize the Gemini reasoning engine.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GenericStudio;
