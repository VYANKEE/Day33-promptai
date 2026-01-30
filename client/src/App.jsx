import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Copy, Zap, ArrowRight, Terminal, Sliders, RefreshCw } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast'; 
import Typewriter from './Typewriter'; 

const App = () => {
  // --- STATE MANAGEMENT ---
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  
  // Customization Options
  const [options, setOptions] = useState({
    promptType: 'General AI Prompt',
    outputStyle: 'Professional',
    length: 'Medium',
    behavior: 'Balanced',
    language: 'English' 
  });

  // --- API HANDLER ---
  const handleImprove = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt first!"); 
      return;
    }
    
    setLoading(true);
    setResult(null); 

    try {
      // 👇 IMPORTANT: Yahan humne tera Live Render Backend URL daal diya hai
      const res = await fetch('https://day33-promptai.onrender.com/api/improve-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          originalPrompt: prompt,
          ...options
        })
      });
      
      const data = await res.json();
      if (data.success) {
        setResult(data.improvedPrompt);
        toast.success("Prompt Optimized Successfully! 🚀"); 
      } else {
        toast.error("AI Error: " + (data.error || "Unknown error"));
      }
    } catch (error) {
      toast.error("Server Connection Failed!");
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    toast.success("Copied to Clipboard!", {
        icon: '📋',
        style: {
          borderRadius: '10px',
          background: '#333',
          color: '#fff',
        },
    });
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden font-sans selection:bg-purple-500 selection:text-white">
      
      <Toaster position="bottom-center" reverseOrder={false} />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 px-6 text-center">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/40 via-black to-black -z-10" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-sm text-purple-300 mb-6 backdrop-blur-md">
            <Sparkles size={16} />
            <span>AI-Powered Prompt Engineering Studio</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Refine Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">Thinking.</span><br />
            Perfect Your <span className="text-white">Prompts.</span>
          </h1>
          
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
            Stop struggling with vague AI responses. Turn your raw ideas into 
            structured, high-performance prompts compatible with ChatGPT, Claude, and Gemini.
          </p>
        </motion.div>
      </section>

      {/* --- MAIN WORKSPACE --- */}
      <main className="max-w-7xl mx-auto px-6 pb-24 grid lg:grid-cols-2 gap-12">
        
        {/* LEFT COLUMN: INPUT & CONTROLS */}
        <div className="space-y-8">
          
          {/* Input Area */}
          <div className="p-1 rounded-2xl relative group bg-gradient-to-b from-white/10 to-white/5 border border-white/10">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl opacity-0 group-hover:opacity-20 transition duration-500 blur"></div>
            <div className="relative bg-[#0a0a0a] rounded-xl p-6">
              <div className="flex justify-between items-center mb-4">
                <label className="text-gray-300 font-medium flex items-center gap-2">
                  <Terminal size={18} className="text-purple-500"/> Raw Input
                </label>
                <span className="text-xs text-gray-500">{prompt.length} chars</span>
              </div>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., I want a python script to scrape data from amazon..."
                className="w-full h-48 bg-transparent text-gray-200 placeholder-gray-700 focus:outline-none resize-none text-lg leading-relaxed font-mono"
              />
            </div>
          </div>

          {/* Controls Grid */}
          <div className="bg-[#0f0f0f] border border-white/5 p-6 rounded-2xl">
            <div className="flex items-center gap-2 mb-6 text-gray-300">
              <Sliders size={18} />
              <span className="font-semibold">Refinement Controls</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {['promptType', 'outputStyle', 'length', 'behavior', 'language'].map((key) => (
                <div key={key} className={key === 'promptType' ? 'col-span-2' : ''}>
                  <label className="block text-xs text-gray-500 uppercase mb-1.5 font-bold tracking-wider">
                    {key.replace(/([A-Z])/g, ' $1')}
                  </label>
                  <select
                    value={options[key]}
                    onChange={(e) => setOptions({...options, [key]: e.target.value})}
                    className="w-full bg-[#1a1a1a] text-gray-300 rounded-lg p-2.5 border border-gray-800 focus:border-purple-500 focus:outline-none transition-colors appearance-none"
                  >
                    {key === 'promptType' && (
                      <>
                        <option>General AI Prompt</option>
                        <option>Coding / Developer</option>
                        <option>Content Creation</option>
                        <option>Data Analysis</option>
                      </>
                    )}
                    {key === 'outputStyle' && (
                      <>
                        <option>Professional</option>
                        <option>Beginner Friendly</option>
                        <option>Academic</option>
                      </>
                    )}
                    {key === 'length' && (
                      <>
                        <option>Medium</option>
                        <option>Concise</option>
                        <option>Detailed</option>
                      </>
                    )}
                    {key === 'behavior' && (
                      <>
                        <option>Balanced</option>
                        <option>Strict</option>
                        <option>Creative</option>
                      </>
                    )}
                     {key === 'language' && (
                      <>
                        <option>English</option>
                        <option>Hindi</option>
                        <option>German</option>
                        <option>French</option>
                        <option>Spanish</option>
                      </>
                    )}
                  </select>
                </div>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={handleImprove}
            disabled={loading || !prompt}
            className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
              loading 
                ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-900/20 hover:shadow-purple-700/40'
            }`}
          >
            {loading ? (
              <RefreshCw className="animate-spin" />
            ) : (
              <>
                <Zap size={20} fill="currentColor" /> Generate Professional Prompt
              </>
            )}
          </button>
        </div>

        {/* RIGHT COLUMN: OUTPUT DISPLAY */}
        <div className="relative">
          {/* Decorative Background Blob */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl -z-10" />

          <div className="h-full bg-[#0a0a0a] border border-white/10 rounded-2xl p-1 relative overflow-hidden flex flex-col shadow-2xl">
            <div className="flex-1 flex flex-col p-6 min-h-[600px]">
              
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-800">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Sparkles size={20} className="text-yellow-400" />
                  Optimized Output
                </h3>
                {result && (
                  <button 
                    onClick={copyToClipboard}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
                    title="Copy to Clipboard"
                  >
                    <Copy size={20} />
                  </button>
                )}
              </div>

              {/* Result Content */}
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                {!result && !loading && (
                  <div className="h-full flex flex-col items-center justify-center text-gray-600 text-center opacity-50">
                    <ArrowRight size={48} className="mb-4 text-gray-700" />
                    <p>Enter a prompt and configure settings<br/>to see the magic happen.</p>
                  </div>
                )}

                {loading && (
                  <div className="space-y-4 animate-pulse">
                    <div className="h-4 bg-gray-800 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-800 rounded w-1/2"></div>
                    <div className="h-32 bg-gray-800 rounded w-full mt-6"></div>
                    <div className="h-4 bg-gray-800 rounded w-5/6"></div>
                  </div>
                )}

                {result && (
                  <div className="prose prose-invert prose-purple max-w-none">
                     <Typewriter text={result} speed={5} />
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default App;