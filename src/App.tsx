import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Beaker, ScanEye, ScrollText, Home as HomeIcon, ChevronRight, Search, Info as InfoIcon, Database, Heart, Sparkles, BookOpen, AlertCircle, Download, Microscope, Dna, GraduationCap, ShieldCheck } from 'lucide-react';
import { analyzeSkin, analyzeIngredients } from './services/geminiService';

type Page = 'home' | 'analyze' | 'ingredients' | 'routine' | 'wiki' | 'install';

interface Ingredient {
  name: string;
  category: string;
  benefit: string;
  science: string;
}

const INGREDIENT_DATABASE: Ingredient[] = [
  { name: 'Retinol', category: 'Vitamin A derivative', benefit: 'Skin renewal', science: 'Research shows it helps with skin surface turnover.' },
  { name: 'Niacinamide', category: 'Vitamin B3', benefit: 'Calming & balance', science: 'Known for supporting the skin barrier and managing oily areas.' },
  { name: 'L-Ascorbic Acid', category: 'Vitamin C', benefit: 'Glow & brightness', science: 'A well-studied antioxidant that helps brighten the appearance of skin.' },
  { name: 'Salicylic Acid', category: 'BHA', benefit: 'Clear pores', science: 'Helps exfoliate inside the pores for a smoother look.' },
  { name: 'Hyaluronic Acid', category: 'Humectant', benefit: 'Moisture', science: 'Holds significant moisture to keep skin looking plump.' },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row overflow-hidden text-gray-800">
      {/* AdSense Top Banner (Hidden in Dev) */}
      <div className="fixed top-0 inset-x-0 h-1 bg-gradient-to-r from-primary to-secondary z-[200]" />
      
      {/* Disclaimer Banner */}
      <div className="absolute top-0 inset-x-0 bg-yellow-50 border-b border-yellow-100 text-[10px] text-yellow-700 py-1.5 px-4 text-center z-[100] font-medium uppercase tracking-wider md:hidden">
        Research-based only. Always consult a doctor.
      </div>

      {/* Navigation */}
      <nav className="w-full md:w-20 bg-white border-b md:border-b-0 md:border-r border-gray-100 flex flex-row md:flex-col items-center justify-between p-4 z-50">
        <div className="flex flex-row md:flex-col items-center gap-6">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <Microscope size={24} />
          </div>
          <div className="hidden md:flex flex-col gap-5">
            <NavIcon icon={<HomeIcon size={20} />} active={currentPage === 'home'} onClick={() => setCurrentPage('home')} label="Home" />
            <NavIcon icon={<ScanEye size={20} />} active={currentPage === 'analyze'} onClick={() => setCurrentPage('analyze')} label="Scan" />
            <NavIcon icon={<Beaker size={20} />} active={currentPage === 'ingredients'} onClick={() => setCurrentPage('ingredients')} label="Lab" />
            <NavIcon icon={<GraduationCap size={20} />} active={currentPage === 'wiki'} onClick={() => setCurrentPage('wiki')} label="Wiki" />
            <NavIcon icon={<ScrollText size={20} />} active={currentPage === 'routine'} onClick={() => setCurrentPage('routine')} label="Routine" />
          </div>
        </div>
        
        <div className="flex md:hidden gap-3">
          <NavIcon icon={<ScanEye size={18} />} active={currentPage === 'analyze'} onClick={() => setCurrentPage('analyze')} />
          <NavIcon icon={<Beaker size={18} />} active={currentPage === 'ingredients'} onClick={() => setCurrentPage('ingredients')} />
          <NavIcon icon={<GraduationCap size={18} />} active={currentPage === 'wiki'} onClick={() => setCurrentPage('wiki')} />
          <NavIcon icon={<Download size={18} />} active={currentPage === 'install'} onClick={() => setCurrentPage('install')} />
        </div>
        
        <div className="hidden md:flex flex-col gap-4">
          <NavIcon icon={<Download size={20} />} active={currentPage === 'install'} onClick={() => setCurrentPage('install')} label="Install" />
          <button className="text-gray-300 hover:text-gray-400 p-3">
            <InfoIcon size={20} />
          </button>
        </div>
      </nav>

      <main className="flex-1 overflow-y-auto relative pt-8 md:pt-0">
        {/* Persistent Desktop Disclaimer */}
        <div className="hidden md:block absolute top-4 right-8 z-10">
          <div className="bg-white/80 backdrop-blur px-4 py-2 rounded-full border border-gray-100 flex items-center gap-2 shadow-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
            <span className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Research-Based • Not Medical Advice</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="w-full min-h-screen"
          >
            {currentPage === 'home' && <Home onStart={() => setCurrentPage('analyze')} />}
            {currentPage === 'analyze' && <AnalysisPage />}
            {currentPage === 'ingredients' && <IngredientsPage />}
            {currentPage === 'wiki' && <WikiPage />}
            {currentPage === 'routine' && <RoutinePage />}
            {currentPage === 'install' && <InstallPage />}
          </motion.div>
        </AnimatePresence>

        {/* Global Footer Disclaimer */}
        <footer className="max-w-6xl mx-auto px-8 py-12 border-t border-gray-100 opacity-50">
           <div className="flex flex-col md:flex-row gap-8 justify-between">
              <div className="max-w-md">
                 <p className="text-xs leading-relaxed">
                   <strong>IMPORTANT NOTICE:</strong> All information provided by SkinScience is based on general skincare research and ingredient facts. These are not medical recommendations. Our AI analysis is a tool for educational exploration and is not a substitute for professional dermatological diagnosis or medical treatment. Always consult with a qualified physician or dermatologist before starting new skin treatments.
                 </p>
              </div>
              <div className="flex gap-4">
                 <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"><Heart size={14} /></div>
                 <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"><Database size={14} /></div>
              </div>
           </div>
        </footer>
      </main>
    </div>
  );
}

function NavIcon({ icon, active, onClick, label }: { icon: React.ReactNode, active: boolean, onClick: () => void, label?: string }) {
  return (
    <button 
      onClick={onClick}
      className={`p-3 rounded-2xl transition-all flex flex-col items-center gap-1 group ${active ? 'bg-indigo-50 text-indigo-600' : 'text-gray-300 hover:text-gray-500 hover:bg-gray-50'}`}
    >
      {icon}
      {label && <span className={`text-[9px] font-bold uppercase tracking-tight ${active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 transition-opacity'}`}>{label}</span>}
    </button>
  );
}

// --- Home ---
function Home({ onStart }: { onStart: () => void }) {
  return (
    <div className="max-w-4xl mx-auto px-8 pt-32 pb-20">
      <header className="text-center mb-20">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }}
          className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-600 rounded-full text-[11px] font-bold tracking-[0.2em] uppercase mb-6"
        >
          Research-Driven Skincare
        </motion.div>
        <h1 className="text-5xl md:text-7xl mb-6 font-serif tracking-tight leading-tight">
          Love Your Skin<br/>Through <span className="text-indigo-600 italic">Science</span>.
        </h1>
        <p className="text-lg text-gray-500 max-w-lg mx-auto mb-10 leading-relaxed">
          Explore ingredient facts, understand common skin concerns, and discover research-based routines—all in one simple place.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={onStart} className="btn-primary">
            Quick Skin Scan <ScanEye size={20} />
          </button>
          <button onClick={() => setCurrentPage('wiki')} className="px-8 py-4 bg-white border border-gray-100 rounded-xl font-medium hover:bg-gray-50 transition-all text-sm shadow-sm flex items-center gap-2 justify-center">
             Knowledge Hub <BookOpen size={18} className="text-primary" />
          </button>
        </div>
        <div className="mt-8 flex justify-center">
          <button onClick={() => setCurrentPage('install')} className="text-[11px] font-bold text-gray-400 uppercase tracking-widest hover:text-primary transition-colors flex items-center gap-2">
            <Download size={14} /> Install as Mobile App
          </button>
        </div>
      </header>

      {/* Ad Placeholder */}
      <div className="mb-16 p-4 border border-dashed border-gray-200 rounded-xl bg-gray-50/50 text-center">
        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-mono">ADVERTISEMENT</p>
        <div className="h-24 flex items-center justify-center italic text-gray-300 text-sm">
          Personalized Skincare Recommendations
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <SimpleCard icon={<Beaker size={24}/>} title="Ingredient Facts" desc="Paste a label to learn what's really inside your products." />
        <SimpleCard icon={<BookOpen size={24}/>} title="Skin Research" desc="Understand the 'why' behind different skin behaviors." />
        <SimpleCard icon={<ScrollText size={24}/>} title="Simple Routines" desc="Step-by-step guides based on common research findings." />
      </div>
    </div>
  );
}

function SimpleCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-white p-8 rounded-3xl border border-gray-100 hover:shadow-xl transition-all group">
      <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6">{icon}</div>
      <h3 className="text-xl mb-3 font-serif">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed font-sans">{desc}</p>
    </div>
  );
}

// --- Analysis Page ---
function AnalysisPage() {
  const [file, setFile] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const reader = new FileReader();
    reader.onload = (event) => setFile(event.target?.result as string);
    if (e.target.files?.[0]) reader.readAsDataURL(e.target.files[0]);
  };

  const startAnalysis = async () => {
    if (!file) return;
    setAnalyzing(true);
    try {
      const res = await analyzeSkin(file);
      setResult(res);
    } catch (e) {
      setResult("Something went wrong with the scan. Try another photo!");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-8 py-20">
      <div className="mb-12">
        <h2 className="text-4xl mb-2 font-serif">Skin Explorer</h2>
        <p className="text-gray-400 text-sm">Visual analysis based on research patterns.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <div className="aspect-[4/3] bg-white border border-gray-200 rounded-[2rem] flex items-center justify-center overflow-hidden relative shadow-inner">
            {file ? (
              <img src={file} className="w-full h-full object-cover" alt="Upload" />
            ) : (
              <div className="text-center p-12 opacity-40">
                <ScanEye size={40} className="mx-auto mb-4" />
                <p className="text-sm">Snap or upload a clear skin photo</p>
                <input type="file" onChange={handleUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
              </div>
            )}
            {file && (
               <button onClick={() => setFile(null)} className="absolute top-4 right-4 bg-white/80 p-2 rounded-full text-gray-500 hover:text-red-500 backdrop-blur">
                  <Heart size={16} className="rotate-45" />
               </button>
            )}
          </div>
          <button 
            disabled={!file || analyzing}
            onClick={startAnalysis}
            className="btn-primary w-full py-4 text-lg active:scale-95 disabled:grayscale"
          >
            {analyzing ? "Analyzing Patterns..." : "Show Discoveries"}
          </button>
        </div>

        <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-gray-100 shadow-sm min-h-[400px]">
           {result ? (
             <div className="prose prose-slate max-w-none prose-p:text-sm prose-p:leading-relaxed">
                <div className="flex items-center gap-2 mb-6 text-indigo-600">
                   <Sparkles size={18} />
                   <h3 className="text-xl font-serif m-0">Research Findings</h3>
                </div>
                <div className="whitespace-pre-wrap text-gray-600 font-sans leading-relaxed text-sm">
                  {result}
                </div>
                <div className="mt-12 pt-6 border-t border-gray-50 flex items-start gap-4">
                   <AlertCircle size={18} className="text-yellow-500 shrink-0 mt-1" />
                   <p className="text-[10px] text-gray-400 leading-normal italic font-medium m-0">
                     REMINDER: This analysis is research-based but should not replace a doctor's checkup. Always consult a dermatologist for concerns.
                   </p>
                </div>
             </div>
           ) : (
             <div className="h-full flex flex-col items-center justify-center text-center opacity-30 py-20">
               <BookOpen size={48} className="mb-4" />
               <p className="text-sm italic">Take a scan to see research-informed discoveries about your skin's surface patterns.</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}

// --- Ingredients Page ---
function IngredientsPage() {
  const [query, setQuery] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!query) return;
    setAnalyzing(true);
    try {
      const res = await analyzeIngredients(query);
      setResult(res);
    } catch (e) {
      setResult("Could not process those ingredients. Try a clearer list!");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-8 py-20 text-center">
      <div className="mb-12">
        <h2 className="text-4xl mb-2 font-serif text-center">Ingredient Lab</h2>
        <p className="text-gray-400 text-sm text-center">Deconstruct your product labels into plain English.</p>
      </div>

      <div className="max-w-2xl mx-auto space-y-8">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <textarea 
            placeholder="Paste ingredients here... (Aqua, Niacinamide, Glycerin...)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full h-48 bg-gray-50 border border-gray-100 rounded-2xl p-6 text-sm focus:ring-2 focus:ring-indigo-100 focus:outline-none resize-none transition-all"
          />
          <button 
            onClick={handleSearch}
            disabled={analyzing || !query}
            className="w-full mt-6 bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-indigo-600 transition-all disabled:opacity-50"
          >
            {analyzing ? "Fact-Checking..." : "Explore Ingredients"}
          </button>
        </div>

        {/* Ad Placeholder below search */}
        <div className="p-4 border border-dashed border-gray-200 rounded-xl bg-gray-50/50 text-center">
          <p className="text-[10px] uppercase tracking-widest text-gray-400 font-mono">ADVERTISEMENT</p>
          <div className="h-16 flex items-center justify-center italic text-gray-300 text-xs">
            Shop Recommended Products for your Profile
          </div>
        </div>

        {result && (
          <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 text-left shadow-lg">
            <h3 className="text-2xl mb-6 font-serif italic text-indigo-600">Composition Breakdown</h3>
            <div className="whitespace-pre-wrap text-sm leading-relaxed text-gray-600 font-sans">{result}</div>
            <div className="mt-8 pt-6 border-t border-gray-50 text-[10px] text-gray-400 italic">
               *Fact-check: Findings are based on compiled public research data.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// --- Wiki / Knowledge Base ---
const KNOWLEDGE_ARTICLES = [
  {
    title: "The Skin Barrier: Your First Line of Defense",
    category: "Anatomy",
    icon: <ShieldCheck size={20} />,
    content: "The stratum corneum, often called the skin barrier, is a complex structure of lipids (ceramides, cholesterol, fatty acids) and cells (corneocytes) that keeps hydration in and irritants out. Research shows that maintaining a slightly acidic pH (around 5.5) is critical for barrier enzymes to function correctly."
  },
  {
    title: "Understanding Retinoid Signaling",
    category: "Ingredients",
    icon: <Dna size={20} />,
    content: "Retinoids work by binding to nuclear receptors (RAR and RXR) in skin cells, influencing gene expression that regulates cell turnover and collagen production. This biological pathway is one of the most well-documented in clinical dermatology for addressing visible texture and tone."
  },
  {
    title: "UV Protection & Photostability",
    category: "Protection",
    icon: <Sparkles size={20} />,
    content: "Not all sunscreens are created equal. Modern research highlights the importance of photostability—the ability of a UV filter to maintain its integrity under sunlight. Ingredients like Tinosorb and Mexoryl are studied for their high stability compared to traditional filters."
  }
];

function WikiPage() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredWiki = useMemo(() => 
    KNOWLEDGE_ARTICLES.filter(a => a.title.toLowerCase().includes(searchTerm.toLowerCase()) || a.content.toLowerCase().includes(searchTerm.toLowerCase())),
    [searchTerm]
  );

  const filteredIng = useMemo(() => 
    INGREDIENT_DATABASE.filter(i => i.name.toLowerCase().includes(searchTerm.toLowerCase())),
    [searchTerm]
  );

  return (
    <div className="max-w-6xl mx-auto px-8 py-20">
      <div className="flex justify-between items-end mb-12 border-b border-gray-100 pb-8">
        <div>
          <h2 className="text-5xl font-serif mb-2">Knowledge Hub</h2>
          <p className="text-gray-400">Scientifically-backed skincare repository.</p>
        </div>
        <div className="hidden md:flex items-center gap-4">
           <div className="bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2">
             <Database size={14} /> 500+ Papers Indexed
           </div>
        </div>
      </div>

      <div className="relative max-w-2xl mb-16">
        <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input 
          type="text" 
          placeholder="Search research topics or ingredients..."
          className="w-full pl-14 pr-8 py-4 bg-white border border-gray-100 rounded-2xl shadow-sm focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all text-lg"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="space-y-16">
        <section>
          <h3 className="text-xl font-bold uppercase tracking-widest text-gray-400 mb-8 flex items-center gap-3">
            <GraduationCap size={18} /> Advanced Research Articles
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {filteredWiki.map(article => (
              <div key={article.title} className="bg-white p-8 rounded-3xl border border-gray-100 hover:border-primary/30 transition-all group shadow-sm">
                <div className="w-12 h-12 bg-gray-50 text-gray-400 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all">{article.icon}</div>
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2 block">{article.category}</span>
                <h4 className="text-xl font-serif mb-4 leading-tight">{article.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-4">{article.content}</p>
                <button className="mt-6 text-primary font-bold text-xs flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read Full Study <ChevronRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-xl font-bold uppercase tracking-widest text-gray-400 mb-8 flex items-center gap-3">
            <Beaker size={18} /> Ingredient Lexicon
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredIng.map(ing => (
              <div key={ing.name} className="bg-white border border-gray-100 p-8 rounded-3xl hover:shadow-md transition-all group">
                <div className="flex justify-between items-start mb-4">
                   <h3 className="text-2xl font-serif">{ing.name}</h3>
                   <span className="px-3 py-1 bg-gray-50 text-[10px] font-bold text-gray-400 rounded-full">{ing.category}</span>
                </div>
                <p className="text-primary text-sm font-medium mb-4 flex items-center gap-2">
                  <Sparkles size={14} /> {ing.benefit}
                </p>
                <p className="text-xs text-gray-500 leading-relaxed italic border-l-2 border-primary/20 pl-4">{ing.science}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Ad Placeholder in Wiki */}
      <div className="mt-20 p-8 border border-dashed border-gray-200 rounded-3xl bg-gray-50/50 flex flex-col items-center gap-4">
        <span className="text-[10px] font-mono text-gray-300 uppercase tracking-[0.3em]">Scientific Partner Placement</span>
        <div className="text-center">
          <p className="text-sm italic text-gray-400 mb-4">"Advancing dermatology through research and innovation."</p>
          <button className="px-6 py-2 border border-gray-200 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-white transition-all text-gray-500">Visit Partner Site</button>
        </div>
      </div>
    </div>
  );
}

// --- Install Page ---
function InstallPage() {
  return (
    <div className="max-w-4xl mx-auto px-8 py-20 text-center">
      <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl">
        <Download size={40} />
      </div>
      <h2 className="text-5xl font-serif mb-6">Install SkinScience</h2>
      <p className="text-lg text-gray-500 max-w-lg mx-auto mb-12">
        Access your research-backed skincare guides and ingredients analysis tools directly from your home screen.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-xl font-serif mb-4 flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-[10px] font-bold">1</div>
            iOS / iPhone
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            Open this site in <strong>Safari</strong>, tap the <strong>Share</strong> button (box with an arrow), and select <strong>"Add to Home Screen"</strong>.
          </p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h3 className="text-xl font-serif mb-4 flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-[10px] font-bold">2</div>
            Android / Chrome
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed">
            Tap the <strong>three dots</strong> in the upper-right corner of Chrome and select <strong>"Install app"</strong> or <strong>"Add to Home screen"</strong>.
          </p>
        </div>
      </div>

      <div className="mt-16 p-8 bg-indigo-600 text-white rounded-[2.5rem] shadow-2xl">
        <h4 className="text-2xl font-serif mb-2 italic">Why install?</h4>
        <p className="text-indigo-100 text-sm max-w-md mx-auto">
          Installing allows you to quickly scan products while shopping and check routines without opening your browser every time.
        </p>
      </div>
    </div>
  );
}

// --- Routine Builder ---
function RoutinePage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const questions = [
    { id: 'type', q: "Skin State", desc: "What's your skin like most of the time?", options: ["Feeling Dry", "Feeling Oily", "Balanced", "Easily Flush/Sensitive"] },
    { id: 'concern', q: "Main Focus", desc: "Which area are you currently researching?", options: ["Spots/Marks", "Visible Fine Lines", "Pore Congestion", "Redness/Sensitivity"] },
  ];

  const handleAnswer = (ans: string) => {
    setAnswers({ ...answers, [questions[step].id]: ans });
    setStep(step + 1);
  };

  return (
    <div className="max-w-4xl mx-auto px-8 py-20">
      {step < questions.length ? (
        <div className="space-y-12">
          <div className="text-center md:text-left">
             <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block mb-4">Discovery {step + 1} of 2</span>
             <h2 className="text-5xl font-serif mb-4">{questions[step].q}</h2>
             <p className="text-gray-400 text-lg">{questions[step].desc}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {questions[step].options.map(opt => (
              <button 
                key={opt}
                onClick={() => handleAnswer(opt)}
                className="p-8 text-left bg-white border border-gray-100 rounded-3xl hover:border-indigo-400 hover:bg-indigo-50/30 transition-all text-xl font-medium shadow-sm flex items-center justify-between group"
              >
                {opt} <ChevronRight className="text-gray-200 group-hover:text-indigo-600 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center space-y-12 py-10">
          <Sparkles size={48} className="mx-auto text-yellow-400" />
          <h2 className="text-6xl font-serif">Your Research Guide</h2>
          <p className="text-gray-500 max-w-lg mx-auto">Based on common findings for "{answers.type}" skin with a focus on "{answers.concern}".</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
             <RoutineStep num="01" title="Cleanse" desc="A gentle, non-foaming wash to keep the surface calm." />
             <RoutineStep num="02" title="Focus" desc={`Try ingredients like ${answers.concern.includes('Spots') ? 'Vitamin C' : 'Niacinamide'} for targeted care.`} />
             <RoutineStep num="03" title="Shield" desc="Protect with SPF 50 - the most research-backed step in any routine." />
          </div>

          <div className="bg-yellow-50 p-6 rounded-2xl border border-yellow-100 max-w-xl mx-auto flex items-start gap-4 text-left">
             <InfoIcon size={20} className="text-yellow-600 shrink-0" />
             <p className="text-xs text-yellow-800 leading-relaxed italic">
               This is a research-informed guide, not a prescription. Individual skin biology varies. Please patch test all new products and consult with your healthcare provider for clinical advice.
             </p>
          </div>
        </div>
      )}
    </div>
  );
}

function RoutineStep({ num, title, desc }: { num: string, title: string, desc: string }) {
  return (
    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
      <span className="absolute -top-4 -right-4 text-gray-50 text-8xl font-serif font-bold italic group-hover:text-indigo-50 transition-colors">{num}</span>
      <div className="relative z-10">
        <h4 className="text-2xl font-serif mb-2">{title}</h4>
        <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
