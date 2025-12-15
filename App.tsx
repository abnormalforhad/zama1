import React, { useState } from 'react';
import ParticleBackground from './components/ParticleBackground';
import ChatInterface from './components/ChatInterface';
import FAQList from './components/FAQList';
import { Terminal, ShieldCheck, Zap, ExternalLink, ChevronRight } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chat' | 'list'>('chat');

  return (
    <div className="relative min-h-screen text-zama-text font-sans selection:bg-yellow-500/30">
      <ParticleBackground />

      <main className="relative z-10 container mx-auto px-4 py-8 md:py-16 flex flex-col items-center">
        
        {/* Hero Section */}
        <div className="text-center mb-16 max-w-4xl animate-float">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-mono mb-6 uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
            Developer Program Open
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-gray-500">
            Build on <br/>
            <span className="text-yellow-400">Encrypted Data</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Join the Zama Developer Program. Get funded to build the next generation of privacy-preserving applications using Fully Homomorphic Encryption.
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center mt-8">
             <a href="https://docs.zama.org" target="_blank" rel="noreferrer" className="group px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all flex items-center justify-center gap-2">
               Apply for Grant
               <ExternalLink size={16} />
             </a>
             <button 
               onClick={() => document.getElementById('content-area')?.scrollIntoView({behavior: 'smooth'})}
               className="px-8 py-3 bg-transparent border border-white/20 text-white rounded-full hover:bg-white/5 transition-all flex items-center justify-center gap-2"
             >
               Explore FAQ
               <ChevronRight size={16} />
             </button>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl mb-24">
          <div className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-yellow-500/30 hover:bg-white/10 transition-all group">
            <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4 text-blue-400 group-hover:scale-110 transition-transform">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Privacy by Design</h3>
            <p className="text-sm text-gray-400">
              Build applications where the server never sees the data. End-to-end encryption with computation capabilities.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-yellow-500/30 hover:bg-white/10 transition-all group">
            <div className="w-12 h-12 rounded-lg bg-yellow-500/20 flex items-center justify-center mb-4 text-yellow-400 group-hover:scale-110 transition-transform">
              <Terminal size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Developer First</h3>
            <p className="text-sm text-gray-400">
              Use standard languages like Python. Our tools (Concrete ML) compile your models to FHE automatically.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-yellow-500/30 hover:bg-white/10 transition-all group">
            <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4 text-purple-400 group-hover:scale-110 transition-transform">
              <Zap size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Grants & Bounties</h3>
            <p className="text-sm text-gray-400">
              Get up to $10k+ in funding to bring your privacy-preserving ideas to life or solve our open challenges.
            </p>
          </div>
        </div>

        {/* Main Interaction Area */}
        <div id="content-area" className="w-full max-w-5xl">
          <div className="flex justify-center mb-8 bg-white/5 p-1 rounded-full w-fit mx-auto border border-white/10">
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === 'chat' 
                  ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              AI Assistant
            </button>
            <button
              onClick={() => setActiveTab('list')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === 'list' 
                  ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Browse FAQ
            </button>
          </div>

          <div className="transition-all duration-500">
            {activeTab === 'chat' ? (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                 <ChatInterface />
                 <p className="text-center text-xs text-gray-500 mt-4">
                   The AI Guardian answers based on the Zama Developer Program documentation.
                 </p>
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <FAQList />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full py-8 mt-20 border-t border-white/5 bg-black/40 text-center">
        <p className="text-gray-500 text-sm">
          Built with <span className="text-yellow-500">Gemini</span> & <span className="text-blue-400">React</span>. Unofficial Concept Demo.
        </p>
      </footer>
    </div>
  );
};

export default App;