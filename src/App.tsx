/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Wifi, 
  Battery, 
  Signal, 
  Search, 
  Phone, 
  MessageSquare, 
  Camera, 
  Globe, 
  Play, 
  Settings, 
  GalleryVertical as Gallery, 
  Calendar, 
  Clock, 
  Mic, 
  LayoutGrid, 
  ChevronLeft, 
  Home as HomeIcon, 
  Square,
  Lock,
  Moon,
  Sun,
  Video,
  Music,
  MapPin,
  Mail,
  Fingerprint,
  User,
  Send
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const StatusBar = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-10 px-6 flex justify-between items-center z-50 text-[13px] font-medium tracking-tight pointer-events-none">
      <div className="flex items-center gap-1">
        <span>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      </div>
      <div className="flex items-center gap-2">
        <Signal size={14} />
        <div className="flex gap-0.5 items-center">
            <span className="text-[10px] font-bold">LTE</span>
            <Wifi size={14} />
        </div>
        <div className="flex items-center gap-1">
            <span>85%</span>
            <Battery size={16} strokeWidth={1.5} className="rotate-90" />
        </div>
      </div>
    </div>
  );
};

const NavigationBar = ({ onHome }: { onHome: () => void }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-14 flex justify-around items-center z-50 bg-transparent">
      <button className="p-4 active:scale-95 transition-transform">
        <Gallery size={20} className="text-white/80" />
      </button>
      <button onClick={onHome} className="p-4 active:scale-95 transition-transform">
        <HomeIcon size={20} className="text-white fill-white/20" />
      </button>
      <button className="p-4 active:scale-95 transition-transform">
        <ChevronLeft size={20} className="text-white/80" />
      </button>
    </div>
  );
};

const AppIcon = ({ 
  icon: Icon, 
  name, 
  color, 
  onClick 
}: { 
  icon: any, 
  name: string, 
  color: string, 
  onClick?: () => void 
}) => {
  return (
    <motion.div 
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className="flex flex-col items-center gap-1.5 cursor-pointer"
    >
      <div className={`w-[60px] h-[60px] ${color} rounded-[22%] flex items-center justify-center shadow-lg`}>
        <Icon size={32} className="text-white" strokeWidth={1.5} />
      </div>
      <span className="text-[12px] font-medium text-white shadow-sm">{name}</span>
    </motion.div>
  );
};

// --- Main Views ---

const LockScreen = ({ onUnlock }: { onUnlock: () => void }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
      className="absolute inset-0 flex flex-col items-center justify-between py-24 z-10"
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      onDragEnd={(_, info) => {
        if (info.offset.y < -100) onUnlock();
      }}
    >
      <div className="flex flex-col items-center text-center mt-12 animate-pulse-clock">
        <h1 className="text-7xl font-light tracking-tighter">
          {time.getHours().toString().padStart(2, '0')}
        </h1>
        <h1 className="text-7xl font-light tracking-tighter -mt-2">
          {time.getMinutes().toString().padStart(2, '0')}
        </h1>
        <p className="text-lg font-medium mt-4 text-white/90">
          {time.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </div>

      <div className="flex flex-col items-center gap-8 mb-12">
        <div className="flex gap-12 text-white/60">
            <Phone size={24} />
            <Camera size={24} />
        </div>
        <div className="flex flex-col items-center gap-2">
            <Fingerprint size={48} className="text-white/40 mb-2" strokeWidth={1} />
            <p className="text-sm font-light text-white/70">Swipe up to unlock</p>
        </div>
      </div>
    </motion.div>
  );
};

const HomeScreen = ({ onOpenApp, installedApps }: { onOpenApp: (name: string) => void, installedApps: any[] }) => {
    const systemApps = [
        { name: 'Phone', icon: Phone, color: 'bg-emerald-500' },
        { name: 'Messages', icon: MessageSquare, color: 'bg-sky-400' },
        { name: 'Chrome', icon: Globe, color: 'bg-white text-gray-800' },
        { name: 'Gallery', icon: Gallery, color: 'bg-rose-400' },
        { name: 'Camera', icon: Camera, color: 'bg-zinc-800' },
        { name: 'Settings', icon: Settings, color: 'bg-indigo-600' },
        { name: 'Smart Switch', icon: Gallery, color: 'bg-blue-500' },
        { name: 'Calendar', icon: Calendar, color: 'bg-orange-500' },
        { name: 'Clock', icon: Clock, color: 'bg-violet-500' },
        { name: 'Play Store', icon: Play, color: 'bg-white' },
        { name: 'Music', icon: Music, color: 'bg-pink-600' },
        { name: 'Email', icon: Mail, color: 'bg-red-600' },
        { name: 'Maps', icon: MapPin, color: 'bg-teal-500' },
        { name: 'Bixby', icon: Mic, color: 'bg-sky-300' },
        { name: 'Galaxy AI', icon: LayoutGrid, color: 'bg-gradient-to-br from-indigo-500 to-purple-600' },
    ];

    const allApps = [...systemApps, ...installedApps];

    return (
        <motion.div 
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute inset-0 pt-20 px-6 pb-26 flex flex-col h-full bg-transparent"
        >
            {/* AI Smart Widget */}
            <div className="glass-premium rounded-[2rem] p-5 flex flex-col gap-5 mb-8 shadow-2xl">
                <div className="flex justify-between items-center text-white/40">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Galaxy AI</span>
                    </div>
                    <Search size={14} className="hover:text-white transition-colors" />
                </div>
                <div className="flex items-end justify-between">
                    <div className="flex flex-col gap-1">
                        <h2 className="text-3xl font-light tracking-tight">Focusing.</h2>
                        <p className="text-[11px] text-white/50">Your next meeting arrives in 15m.</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="text-4xl font-light">24°</div>
                        <div className="text-[10px] uppercase font-bold text-blue-400">Clear</div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-4 gap-x-4 gap-y-7 overflow-y-auto no-scrollbar py-2">
                {allApps.map((app, idx) => (
                    <AppIcon 
                        key={idx} 
                        {...app} 
                        onClick={() => onOpenApp(app.name)} 
                    />
                ))}
            </div>

            {/* Floating Search Hub */}
            <div 
                onClick={() => onOpenApp('Galaxy Search')}
                className="mt-6 mx-auto w-full max-w-[200px] h-10 glass rounded-full flex items-center justify-center gap-3 text-white/30 hover:text-white/60 transition-all cursor-pointer hover:scale-105 active:scale-95"
            >
                <Search size={16} />
                <span className="text-xs font-medium">Search Galaxy</span>
            </div>

            {/* Bottom Dock */}
            <div className="mt-auto px-4 py-3 border-t border-white/5 flex justify-between items-center gap-3">
                <div className="w-14 h-14 bg-emerald-500 rounded-[24%] flex items-center justify-center shadow-xl">
                    <Phone size={28} className="text-white" />
                </div>
                <div className="w-14 h-14 bg-sky-400 rounded-[24%] flex items-center justify-center shadow-xl">
                    <MessageSquare size={28} className="text-white" />
                </div>
                <div className="w-14 h-14 bg-white rounded-[24%] flex items-center justify-center shadow-xl overflow-hidden">
                    <Globe size={28} className="text-[#4285F4]" />
                </div>
                <div className="w-14 h-14 bg-zinc-800 rounded-[24%] flex items-center justify-center shadow-xl" onClick={() => onOpenApp('Camera')}>
                    <Camera size={28} className="text-white" />
                </div>
            </div>
        </motion.div>
    );
};

const CameraView = ({ onClose }: { onClose: () => void }) => {
    const videoRef = React.useRef<HTMLVideoElement>(null);

    useEffect(() => {
        let stream: MediaStream | null = null;
        async function startCamera() {
            try {
                stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (err) {
                console.error("Camera access denied:", err);
            }
        }
        startCamera();
        return () => {
            if (stream) stream.getTracks().forEach(track => track.stop());
        }
    }, []);

    return (
        <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute inset-0 z-[70] bg-black flex flex-col"
        >
            {/* Camera Viewfinder */}
            <div className="flex-[0.7] relative bg-zinc-900 overflow-hidden flex items-center justify-center">
                <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Overlay Controls */}
                <div className="absolute top-12 left-0 right-0 px-6 flex justify-between items-center text-white">
                    <Settings size={24} />
                    <div className="flex gap-6 text-sm font-bold tracking-widest uppercase">
                        <span className="text-yellow-400">12K</span>
                        <span>HDR+</span>
                    </div>
                    <Video size={24} />
                </div>

                <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center gap-4">
                    <div className="flex gap-4 p-1 glass-dark rounded-full">
                        {['0.6', '1.0', '3.0', '10', '100'].map((zoom) => (
                            <div key={zoom} className={`w-10 h-10 rounded-full flex items-center justify-center text-[10px] font-bold ${zoom === '1.0' ? 'bg-white text-black' : 'text-white/60'}`}>
                                {zoom}x
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Controls */}
            <div className="flex-[0.3] bg-black px-6 py-8 flex flex-col justify-between items-center">
                <div className="flex gap-8 text-white/50 text-xs font-bold uppercase tracking-widest">
                    <span>Portrait</span>
                    <span className="text-white border-b-2 border-yellow-500 pb-1">Photo</span>
                    <span>Video</span>
                    <span>More</span>
                </div>

                <div className="flex items-center justify-around w-full">
                    <div className="w-14 h-14 rounded-full border-2 border-white/20 overflow-hidden bg-cover bg-center" style={{ backgroundImage: 'linear-gradient(45deg, #222, #444)' }} />
                    <button className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center p-1 group">
                        <div className="w-full h-full bg-white rounded-full group-active:scale-90 transition-transform" />
                    </button>
                    <button 
                        onClick={onClose}
                        className="w-14 h-14 flex items-center justify-center text-white hover:bg-white/10 rounded-full transition-colors"
                    >
                        <ChevronLeft size={32} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

// --- App Screens ---

// --- App Screens ---

const SmartSwitchApp = ({ onImportPhotos, onImportContacts }: { onImportPhotos: (files: FileList) => void, onImportContacts: () => void }) => {
    return (
        <div className="flex flex-col gap-8 py-4">
            <div className="flex flex-col items-center text-center gap-4">
                <div className="w-20 h-20 rounded-3xl bg-blue-500 flex items-center justify-center shadow-2xl">
                    <Gallery size={40} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold tracking-tight">Smart Switch</h2>
                <p className="text-sm text-white/50 leading-relaxed">
                    Transfer your personal content to your new Galaxy S26 Ultra safely and easily.
                </p>
            </div>

            <div className="flex flex-col gap-4">
                <label className="glass rounded-3xl p-6 flex items-center gap-4 cursor-pointer hover:bg-white/10 transition-colors active:scale-95">
                    <div className="w-12 h-12 bg-rose-500 rounded-2xl flex items-center justify-center">
                        <Camera size={24} className="text-white" />
                    </div>
                    <div className="flex flex-col flex-1">
                        <span className="font-semibold text-white">Import Photos & Videos</span>
                        <span className="text-xs text-white/40">Select files from your device gallery</span>
                    </div>
                    <input 
                        type="file" 
                        multiple 
                        accept="image/*,video/*" 
                        className="hidden" 
                        onChange={(e) => e.target.files && onImportPhotos(e.target.files)}
                    />
                </label>

                <div 
                    onClick={onImportContacts}
                    className="glass rounded-3xl p-6 flex items-center gap-4 cursor-pointer hover:bg-white/10 transition-colors active:scale-95"
                >
                    <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center">
                        <Phone size={24} className="text-white" />
                    </div>
                    <div className="flex flex-col flex-1">
                        <span className="font-semibold text-white">Transfer Contacts</span>
                        <span className="text-xs text-white/40">Use secure Contact Picker API</span>
                    </div>
                </div>
            </div>

            <div className="glass rounded-3xl p-6 border-blue-500/30 border">
                <div className="flex items-center gap-3 mb-2">
                    <Fingerprint size={18} className="text-blue-400" />
                    <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Knox Secured</span>
                </div>
                <p className="text-[10px] text-white/40">
                    Your data is processed locally. We do not store or transmit your private files to any server.
                </p>
            </div>
        </div>
    );
};

const SetupWizard = ({ onComplete }: { onComplete: () => void }) => {
    const [step, setStep] = useState(0);

    const steps = [
        { 
            title: "Welcome to Galaxy", 
            description: "Let's set up your new S26 Ultra. Experience the most advanced One UI yet.",
            image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=400"
        },
        { 
            title: "Hardware Access", 
            description: "To experience the 200MP camera and Bixby Voice, we need your permission.",
            action: async () => {
                try {
                    await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
                } catch (e) { console.log(e); }
                setStep(2);
            },
            actionLabel: "Grant Permissions"
        },
        { 
            title: "All Set!", 
            description: "Your Galaxy S26 Ultra is ready. Dive into the future of mobile.",
            action: onComplete,
            actionLabel: "Start Experience"
        }
    ];

    const current = steps[step];

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-[200] bg-black flex flex-col items-center justify-center p-8 text-center"
        >
            <div className="w-24 h-2 text-white/10 rounded-full mb-12 flex gap-1 overflow-hidden">
                {steps.map((_, i) => (
                    <div key={i} className={`flex-1 h-full rounded-full transition-colors ${i <= step ? 'bg-blue-500' : 'bg-white/10'}`} />
                ))}
            </div>

            <AnimatePresence mode="wait">
                <motion.div 
                    key={step}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 1.1, opacity: 0 }}
                    className="flex flex-col items-center max-w-sm"
                >
                    <h1 className="text-4xl font-bold tracking-tighter mb-4 text-white">{current.title}</h1>
                    <p className="text-white/50 mb-12 text-sm leading-relaxed">{current.description}</p>
                    
                    {current.action ? (
                        <button 
                            onClick={current.action}
                            className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-12 rounded-full shadow-lg shadow-blue-600/20 transition-all active:scale-95"
                        >
                            {current.actionLabel}
                        </button>
                    ) : (
                        <button 
                            onClick={() => setStep(step + 1)}
                            className="bg-white text-black font-bold py-4 px-12 rounded-full transition-all active:scale-95"
                        >
                            Continue
                        </button>
                    )}
                </motion.div>
            </AnimatePresence>
        </motion.div>
    );
};

const PhoneApp = () => {
    const [number, setNumber] = useState('');
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];

    return (
        <div className="flex flex-col h-full gap-8 py-4">
            <div className="flex flex-col items-center gap-2 h-20 justify-center">
                <span className="text-4xl font-light tracking-widest text-white">{number}</span>
                <span className="text-xs text-blue-400 font-bold uppercase tracking-widest">Add to Contacts</span>
            </div>
            
            <div className="grid grid-cols-3 gap-6 px-4">
                {keys.map((key) => (
                    <button 
                        key={key}
                        onClick={() => setNumber(prev => (prev.length < 15 ? prev + key : prev))}
                        className="w-full aspect-square glass rounded-full flex flex-col items-center justify-center text-2xl font-medium active:bg-white/20 transition-all active:scale-90"
                    >
                        {key}
                        <span className="text-[10px] text-white/30 font-bold mt-1">
                            {key === '2' ? 'ABC' : key === '3' ? 'DEF' : key === '4' ? 'GHI' : key === '5' ? 'JKL' : key === '6' ? 'MNO' : key === '7' ? 'PQRS' : key === '8' ? 'TUV' : key === '9' ? 'WXYZ' : ''}
                        </span>
                    </button>
                ))}
            </div>

            <div className="mt-auto flex justify-center pb-8 gap-12 items-center">
                 <button className="w-14 h-14 glass rounded-full flex items-center justify-center text-white/40">
                    <User size={24} />
                </button>
                <button className="w-18 h-18 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20 active:scale-95 transition-transform">
                    <Phone size={32} className="text-white" />
                </button>
                <button 
                    onClick={() => setNumber(prev => prev.slice(0, -1))}
                    className="w-14 h-14 glass rounded-full flex items-center justify-center text-white/40"
                >
                    <ChevronLeft size={24} className="rotate-180" />
                </button>
            </div>
        </div>
    );
};

const CalendarApp = () => {
    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    const date = new Date();
    const currentDay = date.getDate();

    return (
        <div className="flex flex-col gap-8">
            <div className="flex justify-between items-center px-2">
                <h2 className="text-2xl font-bold">{date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h2>
                <div className="flex gap-4">
                    <Search size={20} className="text-white/40" />
                    <LayoutGrid size={20} className="text-white/40" />
                </div>
            </div>

            <div className="grid grid-cols-7 gap-2">
                {days.map((d, i) => (
                    <div key={`${d}-${i}`} className="text-center text-[10px] font-bold text-white/30 pb-2">{d}</div>
                ))}
                {Array.from({ length: 31 }).map((_, i) => (
                    <div 
                        key={i} 
                        className={`aspect-square flex items-center justify-center text-sm rounded-full transition-colors ${i + 1 === currentDay ? 'bg-orange-500 text-white font-bold' : 'hover:bg-white/5'}`}
                    >
                        {i + 1}
                    </div>
                ))}
            </div>

            <div className="glass rounded-[2rem] p-6 flex flex-col gap-4">
                <span className="text-[10px] font-bold text-orange-400 uppercase tracking-widest">Upcoming Events</span>
                <div className="flex items-center gap-4">
                    <div className="w-1 h-8 bg-orange-500 rounded-full" />
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold">Galaxy Unpacked 2026</span>
                        <span className="text-xs text-white/40">10:00 AM - 12:00 PM</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

const PlayStoreApp = ({ onInstall, installedApps }: { onInstall: (app: any) => void, installedApps: string[] }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const fullAppLibrary = [
        { name: 'Instagram', cat: 'Social', color: 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600', icon: LayoutGrid },
        { name: 'WhatsApp', cat: 'Communication', color: 'bg-emerald-500', icon: MessageSquare },
        { name: 'Spotify', cat: 'Music', color: 'bg-green-600', icon: Music },
        { name: 'Netflix', cat: 'Entertainment', color: 'bg-red-700', icon: Video },
        { name: 'YouTube', cat: 'Video', color: 'bg-red-600', icon: Play },
        { name: 'Facebook', cat: 'Social', color: 'bg-blue-700', icon: LayoutGrid },
        { name: 'Twitter', cat: 'News', color: 'bg-zinc-900', icon: MessageSquare },
        { name: 'TikTok', cat: 'Entertainment', color: 'bg-black', icon: Video },
        { name: 'Snapchat', cat: 'Social', color: 'bg-yellow-400', icon: Camera },
        { name: 'Pinterest', cat: 'Design', color: 'bg-red-500', icon: Gallery },
        { name: 'LinkedIn', cat: 'Professional', color: 'bg-blue-800', icon: User },
        { name: 'Discord', cat: 'Gaming', color: 'bg-indigo-500', icon: MessageSquare },
    ];

    const filteredApps = fullAppLibrary.filter(app => 
        app.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Dynamic result for "any app" requested by user
    const showGenericResult = searchTerm !== '' && !fullAppLibrary.some(a => a.name.toLowerCase() === searchTerm.toLowerCase());
    const genericApp = showGenericResult ? {
        name: searchTerm.charAt(0).toUpperCase() + searchTerm.slice(1),
        cat: 'Galaxy App',
        color: 'bg-zinc-700',
        icon: LayoutGrid,
        isGeneric: true
    } : null;

    return (
        <div className="flex flex-col gap-8 h-full">
            <div className="glass rounded-full px-4 py-2 flex items-center gap-3 text-white/40 focus-within:text-white transition-colors focus-within:ring-2 ring-blue-500/50">
                <Search size={16} />
                <input 
                    type="text"
                    placeholder="Search apps & games"
                    className="bg-transparent border-none outline-none text-xs flex-1 text-white placeholder:text-white/30"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Mic size={16} className="ml-auto cursor-pointer" />
            </div>

            <div className="flex-1 flex flex-col gap-6 overflow-y-auto no-scrollbar">
                {searchTerm === '' ? (
                    <>
                        <div className="flex justify-between items-end px-1">
                            <h3 className="font-bold text-xl">Top Rated</h3>
                            <span className="text-xs text-blue-400 font-bold uppercase tracking-widest">See all</span>
                        </div>
                        
                        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                            {fullAppLibrary.slice(0, 4).map((app, i) => {
                                const isInstalled = installedApps.includes(app.name);
                                return (
                                    <div key={i} className="flex flex-col gap-3 min-w-[120px]">
                                        <div className={`w-28 h-28 ${app.color} rounded-2xl shadow-xl active:scale-95 transition-transform cursor-pointer overflow-hidden flex items-center justify-center`}>
                                            <app.icon size={40} className="text-white/90" />
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className="text-xs font-semibold">{app.name}</span>
                                            <span className="text-[10px] text-white/40">{app.cat}</span>
                                        </div>
                                        <button 
                                            onClick={() => !isInstalled && onInstall(app)}
                                            className={`w-full py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${isInstalled ? 'bg-white/10 text-white/40 flex items-center justify-center gap-1 cursor-default' : 'bg-blue-600 text-white active:scale-95'}`}
                                        >
                                            {isInstalled ? 'Installed' : 'Install'}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </>
                ) : (
                    <div className="grid grid-cols-1 gap-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-white/30">Search Results</span>
                        
                        {/* Predefined Matches */}
                        {filteredApps.map((app, i) => {
                            const isInstalled = installedApps.includes(app.name);
                            return (
                                <div key={i} className="glass rounded-2xl p-4 flex items-center gap-4">
                                    <div className={`w-12 h-12 ${app.color} rounded-xl flex items-center justify-center`}>
                                        <app.icon size={20} className="text-white" />
                                    </div>
                                    <div className="flex flex-col flex-1">
                                        <span className="text-sm font-semibold">{app.name}</span>
                                        <span className="text-[10px] text-white/40">{app.cat}</span>
                                    </div>
                                    <button 
                                        onClick={() => !isInstalled && onInstall(app)}
                                        className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${isInstalled ? 'border-white/10 text-white/40' : 'bg-blue-600 border-blue-600 text-white'}`}
                                    >
                                        {isInstalled ? 'Installed' : 'Install'}
                                    </button>
                                </div>
                            );
                        })}

                        {/* Generic Dynamic Match */}
                        {genericApp && (
                            <div className="glass rounded-2xl p-4 flex items-center gap-4 border border-blue-500/20">
                                <div className="w-12 h-12 bg-gradient-to-br from-zinc-700 to-zinc-900 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                                    {genericApp.name[0]}
                                </div>
                                <div className="flex flex-col flex-1">
                                    <span className="text-sm font-semibold">{genericApp.name}</span>
                                    <span className="text-[10px] text-blue-400 font-bold uppercase">Pro App Listing</span>
                                </div>
                                <button 
                                    onClick={() => !installedApps.includes(genericApp.name) && onInstall(genericApp)}
                                    className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${installedApps.includes(genericApp.name) ? 'border-white/10 text-white/40' : 'bg-blue-600 border-blue-600 text-white'}`}
                                >
                                    {installedApps.includes(genericApp.name) ? 'Installed' : 'Get Free'}
                                </button>
                            </div>
                        )}

                        {filteredApps.length === 0 && !genericApp && (
                            <div className="flex flex-col items-center justify-center py-12 text-white/20 italic">
                                Search for any app to download...
                            </div>
                        )}
                    </div>
                )}

                <div className="mt-auto glass rounded-3xl p-5 border border-white/5 flex gap-4 items-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/30">
                        <Play size={32} fill="white" />
                    </div>
                    <div className="flex-1 flex flex-col gap-1">
                        <span className="font-bold text-sm">Play Protect</span>
                        <p className="text-[10px] text-white/40 leading-relaxed">Verified safe download. Galaxy AI is scanning your network.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const GalaxyAIApp = () => {
    const [activeFeature, setActiveFeature] = useState<string | null>(null);

    const features = [
        { id: 'rewrite', title: 'Generative Rewrite', desc: 'Rewrite your sentences in professional or playful tones.', icon: MessageSquare },
        { id: 'edit', title: 'Generative Edit', desc: 'Relocate or remove objects from your photos seamlessly.', icon: Camera },
        { id: 'summarize', title: 'AI Web Summary', desc: 'Get concise summaries of long articles in Chrome.', icon: Globe },
        { id: 'live', title: 'Live Translate', desc: 'Real-time translation for your phone calls.', icon: Phone },
    ];

    return (
        <div className="flex flex-col h-full gap-8">
            <div className="flex flex-col items-center text-center gap-4 mt-4">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-[0_0_50px_rgba(99,102,241,0.4)] animate-pulse">
                    <div className="w-full h-full rounded-full flex items-center justify-center bg-black/20 backdrop-blur-sm">
                        <LayoutGrid size={48} className="text-white" />
                    </div>
                </div>
                <h2 className="text-3xl font-bold tracking-tight">Galaxy AI</h2>
                <p className="text-sm text-white/40 max-w-xs">Intelligent assistance across your entire S26 Ultra experience.</p>
            </div>

            <div className="grid grid-cols-1 gap-4 pb-12">
                {features.map((f, i) => (
                    <motion.div 
                        key={i} 
                        whileTap={{ scale: 0.98 }}
                        className="glass rounded-3xl p-6 flex flex-col gap-3 group cursor-pointer border border-white/5 hover:border-indigo-500/30 transition-all"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                                <f.icon size={20} className="text-indigo-400 group-hover:text-white" />
                            </div>
                            <span className="font-bold">{f.title}</span>
                        </div>
                        <p className="text-xs text-white/40 leading-relaxed">{f.desc}</p>
                    </motion.div>
                ))}
            </div>

            <div className="mt-auto glass rounded-3xl p-6 border-indigo-500/30 border">
                <div className="flex items-center gap-3 mb-2">
                    <Settings size={18} className="text-indigo-400" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">AI Privacy Mode</span>
                </div>
                <p className="text-[10px] text-white/40">
                    Your AI data is processed on-device for maximum privacy and speed.
                </p>
            </div>
        </div>
    );
};

const MessagesApp = () => {
    const [selectedChat, setSelectedChat] = useState<any>(null);
    const chats = [
        { name: 'Samsung Support', text: 'Galaxy S26 Ultra update is ready!', time: '10:45 AM', unread: true, color: 'from-blue-400 to-indigo-600' },
        { name: 'John Doe', text: 'Hey, did you check the new 200MP camera?', time: 'Yesterday', unread: false, color: 'from-emerald-400 to-teal-600' },
        { name: 'Tech Insider', text: 'One UI 8.0 rollout schedule leaked!', time: 'Mon', unread: false, color: 'from-orange-400 to-rose-500' },
        { name: 'Alex', text: 'Let\'s test the S-Pen features later.', time: 'Sun', unread: false, color: 'from-purple-400 to-indigo-600' },
    ];

    if (selectedChat) {
        return (
            <div className="flex flex-col h-full gap-4 relative">
                <button onClick={() => setSelectedChat(null)} className="flex items-center gap-2 text-white/50 mb-2">
                    <ChevronLeft size={20} />
                    <span className="text-sm font-medium">Back</span>
                </button>
                <div className="flex items-center gap-4 mb-6">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${selectedChat.color} flex items-center justify-center text-white font-bold text-xl`}>
                        {selectedChat.name[0]}
                    </div>
                    <div className="flex flex-col">
                        <span className="font-bold">{selectedChat.name}</span>
                        <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Online</span>
                    </div>
                </div>
                <div className="flex-1 flex flex-col gap-4 overflow-y-auto no-scrollbar pb-32">
                    <div className="bg-white/5 rounded-2xl p-4 self-start max-w-[80%] text-sm">
                        {selectedChat.text}
                    </div>
                    <div className="bg-blue-600 rounded-2xl p-4 self-end max-w-[80%] text-sm text-white">
                        Thanks for the update! The camera is insane on this S26 Ultra.
                    </div>
                </div>
                <div className="absolute bottom-4 left-0 right-0 glass rounded-full px-6 py-3 flex items-center gap-4">
                    <input type="text" placeholder="Type a message..." className="bg-transparent border-none outline-none flex-1 text-sm text-white" />
                    <button className="text-blue-400"><Send size={20} /></button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold px-2 mb-2">Conversations</h2>
            {chats.map((msg, i) => (
                <div 
                    key={i} 
                    onClick={() => setSelectedChat(msg)}
                    className="flex items-center gap-4 group cursor-pointer active:scale-95 transition-transform p-2 rounded-2xl hover:bg-white/5"
                >
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${msg.color} flex items-center justify-center text-white font-bold`}>
                        {msg.name[0]}
                    </div>
                    <div className="flex-1 border-b border-white/5 pb-4">
                        <div className="flex justify-between items-center mb-1">
                            <span className="font-semibold text-white/90">{msg.name}</span>
                            <span className="text-[10px] text-white/30">{msg.time}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <p className="text-sm text-white/50 truncate w-48">{msg.text}</p>
                            {msg.unread && <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

const AppWindow = ({ name, color, children, onClose }: { name: string, color: string, children: React.ReactNode, onClose: () => void }) => {
    return (
        <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="absolute inset-0 z-[70] bg-zinc-950 flex flex-col"
        >
            <div className={`h-32 ${color} p-6 flex items-end justify-between`}>
                <h1 className="text-3xl font-medium tracking-tight text-white">{name}</h1>
                <button onClick={onClose} className="p-2 -mr-2 text-white/50 hover:text-white transition-colors">
                    <ChevronLeft size={24} />
                </button>
            </div>
            <div className="flex-1 overflow-y-auto no-scrollbar bg-black/40 backdrop-blur-3xl rounded-t-[2.5rem] mt-[-1rem] border-t border-white/10 p-6">
                {children}
            </div>
        </motion.div>
    );
};

const MusicApp = () => (
    <div className="flex flex-col gap-8 py-4">
        <div className="flex flex-col items-center gap-6 text-center">
            <div className="w-56 h-56 rounded-[2.5rem] bg-gradient-to-br from-pink-500 to-rose-700 p-1 shadow-2xl shadow-rose-500/20">
                <div className="w-full h-full bg-black/20 backdrop-blur-sm rounded-[2.3rem] flex items-center justify-center">
                    <Music size={100} className="text-white/90" strokeWidth={1} />
                </div>
            </div>
            <div className="flex flex-col gap-1">
                <h2 className="text-2xl font-bold">Midnight Dreams</h2>
                <p className="text-sm text-white/40">Galaxy Ambient Beats • Ultra Audio</p>
            </div>
        </div>

        <div className="flex flex-col gap-6 px-4">
            <div className="h-1 bg-white/10 rounded-full overflow-hidden relative">
                <div className="absolute top-0 bottom-0 left-0 w-1/3 bg-white" />
                <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg" />
            </div>
            <div className="flex justify-between text-[10px] text-white/30 font-bold uppercase tracking-widest">
                <span>1:24</span>
                <span>4:10</span>
            </div>
        </div>

        <div className="flex justify-around items-center px-4">
             <button className="text-white/30"><Square size={20} className="fill-current" /></button>
             <button className="text-white active:scale-90 transition-transform"><ChevronLeft size={40} /></button>
             <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center active:scale-95 transition-transform">
                <div className="w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-l-[15px] border-l-black ml-1" />
             </button>
             <button className="text-white active:scale-90 transition-transform rotate-180"><ChevronLeft size={40} /></button>
             <button className="text-white/30"><LayoutGrid size={20} /></button>
        </div>
    </div>
);

const BixbyApp = () => {
    const [input, setInput] = useState('');
    const [reply, setReply] = useState<string | null>(null);
    const [isTalking, setIsTalking] = useState(false);

    const askBixby = async () => {
        if (!input.trim()) return;
        setIsTalking(true);
        try {
            const resp = await fetch('/api/search', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query: `Analyze as Bixby: ${input}` })
            });
            const data = await resp.json();
            setReply(data.result);
        } catch (e) {
            setReply("I'm having trouble connecting to the network right now.");
        } finally {
            setIsTalking(false);
        }
    };

    return (
        <div className="flex flex-col h-full gap-8">
            <div className="flex flex-col items-center gap-4 text-center mt-12">
                <div className="w-24 h-24 rounded-full bg-sky-300 flex items-center justify-center shadow-[0_0_50px_rgba(125,211,252,0.3)] animate-pulse">
                    <Mic size={48} className="text-white" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight">Hi, I'm Bixby</h2>
                <p className="text-sm text-white/40 max-w-[200px]">How can I help you today on your Galaxy S26 Ultra?</p>
            </div>

            <div className="mt-auto mb-12 flex flex-col gap-6">
                {reply && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass rounded-3xl p-6 text-sm text-white/80 leading-relaxed italic"
                    >
                        "{reply}"
                    </motion.div>
                )}
                <div className="glass rounded-full px-6 py-4 flex items-center gap-4 border border-sky-300/20">
                    <input 
                        type="text" 
                        placeholder="Talk to Bixby..." 
                        className="bg-transparent border-none outline-none flex-1 text-white placeholder:text-white/30"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && askBixby()}
                    />
                    <button onClick={askBixby} disabled={isTalking}>
                        <Search size={22} className={isTalking ? 'text-blue-400 animate-spin' : 'text-sky-300'} />
                    </button>
                </div>
            </div>
        </div>
    );
};

const EmailApp = () => (
    <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center px-2">
            <h2 className="text-2xl font-bold tracking-tight">Inbox</h2>
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <User size={16} />
            </div>
        </div>
        {[
            { from: 'Samsung Galaxy', sub: 'Welcome to your S26 Ultra', body: 'Discover the power of Galaxy AI and the new...', time: 'Now' },
            { from: 'Google Photos', sub: 'Your memory from 2 years ago', body: 'Look back at your favorite moments from July...', time: '2h' },
            { from: 'Travel Hub', sub: 'Flight confirmation: DXA-901', body: 'Your flight to Seoul is confirmed for tomorrow...', time: '6h' },
        ].map((mail, i) => (
            <div key={i} className="glass rounded-3xl p-5 border border-white/5 flex flex-col gap-2 active:scale-95 transition-transform cursor-pointer">
                <div className="flex justify-between items-center">
                    <span className="font-bold text-sm">{mail.from}</span>
                    <span className="text-[10px] text-white/30">{mail.time}</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-xs font-semibold text-white/80">{mail.sub}</span>
                    <p className="text-[11px] text-white/40 line-clamp-1">{mail.body}</p>
                </div>
            </div>
        ))}
        <button className="fixed bottom-10 right-10 w-14 h-14 bg-red-500 rounded-2xl shadow-xl flex items-center justify-center text-white active:scale-90 transition-transform">
            <Mail size={24} />
        </button>
    </div>
);

const MapsApp = () => (
    <div className="flex flex-col h-full -m-6">
        <div className="absolute top-10 left-6 right-6 z-10 glass rounded-full p-3 flex items-center gap-3">
             <Search size={18} className="text-white/40" />
             <span className="text-xs font-medium text-white/60">Search here...</span>
             <Mic size={18} className="ml-auto text-white/40" />
        </div>
        <div className="flex-1 bg-zinc-900 relative overflow-hidden flex items-center justify-center">
            {/* Mock Map Grid */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
            <div className="w-full h-full p-20 flex flex-wrap gap-4 opacity-20">
                {Array.from({ length: 40 }).map((_, i) => (
                    <div key={i} className="w-12 h-1 bg-white/20 rounded-full rotate-45" />
                ))}
            </div>
            <div className="z-10 flex flex-col items-center gap-4 animate-float">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center border-4 border-white shadow-2xl relative">
                    <div className="absolute inset-0 bg-blue-500 animate-ping rounded-full opacity-40" />
                </div>
                <span className="text-[10px] font-bold text-white uppercase tracking-[0.3em] bg-black/40 backdrop-blur-md px-3 py-1 rounded-full">Your Location</span>
            </div>
        </div>
    </div>
);

const SecurityPrivacyApp = ({ onBack }: { onBack: () => void }) => {
    const sections = [
        { title: 'Security', items: ['Fingerprint', 'Face recognition', 'Knox protection', 'Private Share'] },
        { title: 'Privacy', items: ['Permission manager', 'Microphone access', 'Camera access', 'Alert when clipboard accessed'] },
        { title: 'Biometrics', items: ['Fingerprints', 'Face recognition'] },
    ];

    return (
        <div className="flex flex-col gap-8">
            <button onClick={onBack} className="flex items-center gap-2 text-white/50 mb-2">
                <ChevronLeft size={20} />
                <span className="text-sm font-medium">Settings</span>
            </button>
            <div className="flex flex-col gap-6 pb-12">
                <h3 className="text-xl font-bold">Security and Privacy</h3>
                
                <div className="glass rounded-[2rem] p-6 flex items-center gap-6 border border-emerald-500/20">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                        <Lock size={32} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-emerald-400">Looks good</span>
                        <span className="text-[11px] text-white/40">Last scan: Just now</span>
                    </div>
                </div>

                {sections.map((section, idx) => (
                    <div key={idx} className="flex flex-col gap-4">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-white/30 px-2">{section.title}</span>
                        <div className="glass rounded-3xl p-2 flex flex-col gap-1">
                            {section.items.map((item, i) => (
                                <div key={i} className="px-4 py-4 flex justify-between items-center hover:bg-white/5 rounded-2xl transition-colors cursor-pointer group">
                                    <span className="text-sm text-white/80 group-hover:text-white">{item}</span>
                                    <ChevronLeft size={16} className="text-white/20 rotate-180" />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const SettingsApp = ({ settings, onUpdateSettings }: { settings: any, onUpdateSettings: (key: string, val: any) => void }) => {
    const [view, setView] = useState('main');

    const menu = [
        { id: 'display', icon: Moon, title: 'Display', sub: 'Brightness, Eye comfort shield', color: 'bg-green-500' },
        { id: 'privacy', icon: Lock, title: 'Security and Privacy', sub: 'Biometrics, Knox protection', color: 'bg-purple-500' },
        { id: 'advanced', icon: MessageSquare, title: 'Advanced features', sub: 'S Pen, Multi window', color: 'bg-orange-500' },
        { id: 'battery', icon: Battery, title: 'Battery and device care', sub: 'Storage, Memory', color: 'bg-teal-500' },
    ];

    if (view === 'display') {
        return (
            <div className="flex flex-col gap-8">
                <button onClick={() => setView('main')} className="flex items-center gap-2 text-white/50 mb-2">
                    <ChevronLeft size={20} />
                    <span className="text-sm font-medium">Settings</span>
                </button>
                <div className="flex flex-col gap-6">
                    <h3 className="text-xl font-bold">Display</h3>
                    <div className="glass rounded-3xl p-6 flex flex-col gap-6">
                        <div className="flex flex-col gap-4">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-medium">Brightness</span>
                                <span className="text-xs text-white/40">{settings.brightness}%</span>
                            </div>
                            <input 
                                type="range" 
                                value={settings.brightness} 
                                onChange={(e) => onUpdateSettings('brightness', parseInt(e.target.value))}
                                className="w-full h-1.5 bg-white/10 rounded-full appearance-none accent-blue-500"
                            />
                        </div>
                        <div className="h-[1px] bg-white/5 w-full" />
                        <div className="flex justify-between items-center">
                            <div className="flex flex-col">
                                <span className="text-sm font-medium">Dark mode</span>
                                <span className="text-[10px] text-white/40">Use dark color palette</span>
                            </div>
                            <button 
                                onClick={() => onUpdateSettings('darkMode', !settings.darkMode)}
                                className={`w-12 h-6 rounded-full transition-colors relative ${settings.darkMode ? 'bg-blue-600' : 'bg-white/10'}`}
                            >
                                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.darkMode ? 'right-1' : 'left-1'}`} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (view === 'privacy') {
        return <SecurityPrivacyApp onBack={() => setView('main')} />;
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="glass rounded-[2rem] p-6 mb-4 flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center">
                    <User size={32} className="text-white/40" />
                </div>
                <div className="flex flex-col">
                    <span className="text-lg font-bold">Galaxy User</span>
                    <span className="text-xs text-white/40">Samsung account</span>
                </div>
            </div>
            {menu.map((item, i) => (
                <div 
                    key={i} 
                    onClick={() => setView(item.id)}
                    className="glass rounded-[1.5rem] p-4 flex items-center gap-4 active:scale-[0.98] transition-transform cursor-pointer"
                >
                    <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center`}>
                        <item.icon size={20} className="text-white" />
                    </div>
                    <div className="flex flex-col flex-1">
                        <span className="text-sm font-medium">{item.title}</span>
                        <span className="text-[11px] text-white/40">{item.sub}</span>
                    </div>
                    <ChevronLeft size={16} className="text-white/20 rotate-180" />
                </div>
            ))}
        </div>
    );
};

const GalleryApp = ({ importedImages }: { importedImages: string[] }) => (
    <div className="grid grid-cols-3 gap-1">
        {importedImages.map((src, i) => (
            <div key={`imported-${i}`} className="aspect-square bg-zinc-900 overflow-hidden">
                <img src={src} alt="" className="w-full h-full object-cover" />
            </div>
        ))}
        {Array.from({ length: 15 }).map((_, i) => (
            <div 
                key={i} 
                className="aspect-square bg-white/5 rounded-sm overflow-hidden"
                style={{ 
                    backgroundImage: `linear-gradient(45deg, hsl(${i * 40}, 70%, 50%), hsl(${(i+1) * 40}, 70%, 50%))`,
                    backgroundBlendMode: 'overlay',
                    opacity: 0.1
                }}
            />
        ))}
    </div>
);

const ChromeApp = () => {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;
        
        setIsLoading(true);
        setResult(null);
        try {
            const resp = await fetch('/api/search', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query })
            });
            const data = await resp.json();
            setResult(data.result);
        } catch (err) {
            setResult("Search service unavailable. Please check connectivity.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full -m-6 bg-zinc-950">
            <div className="bg-zinc-900 px-4 py-3 border-b border-white/10 flex items-center gap-3">
                <form onSubmit={handleSearch} className="flex-1">
                    <div className="bg-zinc-800 rounded-full py-2 px-4 flex items-center gap-2 text-white/40 focus-within:text-white transition-colors">
                        <Lock size={12} className="text-emerald-500" />
                        <input 
                            type="text" 
                            className="bg-transparent border-none outline-none text-xs flex-1 text-white placeholder:text-white/30"
                            placeholder="google.com"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                        {isLoading && <div className="w-3 h-3 border-2 border-white/20 border-t-blue-500 rounded-full animate-spin" />}
                    </div>
                </form>
                <button onClick={() => { setQuery(''); setResult(null); }}>
                    <Search size={18} className="text-white/60" />
                </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
                {!result && !isLoading && (
                    <div className="flex flex-col items-center justify-center pt-24 gap-6 text-center">
                        <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center p-5 shadow-2xl shadow-blue-500/10">
                            <Globe size={60} className="text-[#4285F4]" />
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight text-white">Google</h2>
                        <p className="text-sm text-white/40 max-w-xs">Search anything and get answers powered by Gemini Pro.</p>
                    </div>
                )}
                
                {isLoading && (
                    <div className="space-y-6 pt-12">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="animate-pulse space-y-3">
                                <div className="h-4 bg-white/10 rounded-full w-2/3" />
                                <div className="h-2.5 bg-white/5 rounded-full w-full" />
                                <div className="h-2.5 bg-white/5 rounded-full w-4/5" />
                            </div>
                        ))}
                    </div>
                )}

                {result && (
                    <div className="space-y-6 animate-in fade-in transition-all">
                        <div className="glass rounded-[2rem] p-6 border border-blue-500/10">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400">AI Result</span>
                            </div>
                            <div className="text-sm leading-relaxed text-white/80 whitespace-pre-wrap">
                                {result}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const ClockApp = () => (
    <div className="flex flex-col items-center gap-12 pt-8">
        <div className="w-64 h-64 rounded-full border border-white/5 flex items-center justify-center relative">
            <div className="absolute inset-0 bg-blue-500/5 blur-[50px] rounded-full" />
            <div className="text-6xl font-light tracking-tighter">
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
        </div>
        <div className="flex gap-4 w-full">
            <div className="flex-1 glass rounded-3xl p-6 flex flex-col items-center gap-2">
                <span className="text-[10px] uppercase font-bold text-blue-400">Alarm</span>
                <span className="text-xl font-medium">07:00</span>
            </div>
            <div className="flex-1 glass rounded-3xl p-6 flex flex-col items-center gap-2">
                <span className="text-[10px] uppercase font-bold text-orange-400">Timer</span>
                <span className="text-xl font-medium">15:00</span>
            </div>
        </div>
    </div>
);

const ControlCenter = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
    const controls = [
        { icon: Wifi, name: 'Wi-Fi', active: true },
        { icon: Moon, name: 'Dark mode', active: true },
        { icon: Battery, name: 'Power saving', active: false },
        { icon: MapPin, name: 'Location', active: true },
        { icon: Sun, name: 'Eye comfort', active: false },
        { icon: Mic, name: 'Record', active: false },
    ];

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ y: '-100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '-100%' }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="absolute inset-0 z-[60] glass-dark pt-12 px-6 flex flex-col gap-8"
                >
                    <div className="flex justify-between items-center text-white/50 px-2">
                        <span className="text-xs uppercase tracking-[0.2em] font-semibold">Settings</span>
                        <div className="flex gap-4">
                            <Search size={18} />
                            <Settings size={18} />
                        </div>
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                        {controls.map((ctrl, idx) => (
                            <div key={idx} className="flex flex-col items-center gap-2">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${ctrl.active ? 'bg-blue-500 text-white' : 'bg-white/10 text-white/60'}`}>
                                    <ctrl.icon size={20} />
                                </div>
                                <span className={`text-[10px] text-center font-medium ${ctrl.active ? 'text-white' : 'text-white/40'}`}>
                                    {ctrl.name}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col gap-4">
                        <div className="glass rounded-2xl p-4 flex flex-col gap-4">
                            <div className="flex items-center gap-3">
                                <Sun size={16} className="text-white/50" />
                                <div className="h-1 flex-1 bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full w-3/4 bg-blue-500" />
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Music size={16} className="text-white/50" />
                                <div className="h-1 flex-1 bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full w-1/2 bg-blue-500" />
                                </div>
                            </div>
                        </div>

                        <div className="glass rounded-2xl p-4 flex flex-col gap-3">
                            <span className="text-[10px] text-white/30 uppercase font-bold tracking-widest">Notifications</span>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-blue-400 flex items-center justify-center">
                                    <Mail size={20} />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-semibold">Samsung Support</span>
                                    <span className="text-xs text-white/60">New update available for your device...</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div 
                        onClick={onClose}
                        className="mt-auto mb-8 mx-auto w-12 h-1.5 bg-white/20 rounded-full cursor-pointer hover:bg-white/30 transition-colors" 
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default function App() {
  const [isLocked, setIsLocked] = useState(true);
  const [isControlCenterOpen, setIsControlCenterOpen] = useState(false);
  const [activeApp, setActiveApp] = useState<string | null>(null);
  const [isSetupComplete, setIsSetupComplete] = useState(false);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);
  const [installedApps, setInstalledApps] = useState<any[]>([]);
  const [settings, setSettings] = useState({
      brightness: 85,
      darkMode: true,
      performance: 'balanced'
  });

  const handleUpdateSettings = (key: string, val: any) => {
      setSettings(prev => ({ ...prev, [key]: val }));
  };

  const handleInstallApp = (app: any) => {
    setInstalledApps((prev) => [...prev, app]);
  };

  const handleImportPhotos = (files: FileList) => {
    const urls = Array.from(files).map(file => URL.createObjectURL(file));
    setGalleryImages(prev => [...urls, ...prev]);
    setActiveApp('Gallery');
  };

  const handleImportContacts = async () => {
    try {
        const props = ['name', 'tel'];
        const opts = { multiple: true };
        const supported = 'contacts' in navigator && 'ContactsManager' in window;
        
        if (supported) {
            // @ts-ignore
            const selection = await navigator.contacts.select(props, opts);
            setContacts(selection);
            setActiveApp('Phone');
        } else {
            alert("Contact Picker API is not supported on this browser/device, but Smart Switch is ready!");
        }
    } catch (e) {
        console.error(e);
    }
  };

  const handleUnlock = () => {
    setIsLocked(false);
    setIsControlCenterOpen(false);
    setActiveApp(null);
  };

  const handleHome = () => {
    if (activeApp) {
        setActiveApp(null);
    } else if (isControlCenterOpen) {
        setIsControlCenterOpen(false);
    } else {
        setIsLocked(true);
    }
  };

  const openApp = (name: string) => {
    setActiveApp(name);
    setIsControlCenterOpen(false);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-zinc-950 overflow-hidden font-sans">
      {/* Galaxy S26 Ultra Frame - Sharper corners for Ultra series */}
      <div className="relative w-full h-full max-w-[460px] max-h-[920px] md:max-h-[880px] md:rounded-[2rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)] border-[1px] border-zinc-800/50 bg-black flex flex-col">
        
        {/* Immersive Background */}
        <div 
            className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
            style={{ 
                backgroundImage: settings.darkMode 
                    ? 'linear-gradient(160deg, #020b16 0%, #0a192f 40%, #1c3d5a 70%, #020b16 100%)'
                    : 'linear-gradient(160deg, #f0faff 0%, #eef6ff 40%, #dae9ff 70%, #f0faff 100%)',
                filter: isLocked ? 'none' : `brightness(${settings.brightness / 100}) contrast(1.1)`
            }}
        >
            {/* Ultra-premium dynamic lighting */}
            <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[50%] bg-gradient-to-b from-blue-500/10 to-transparent blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[20%] right-[-10%] w-[80%] h-[40%] bg-purple-500/5 blur-[100px] pointer-events-none" />
        </div>

        {/* System Interaction - Status Bar & Control Center Trigger */}
        <div 
            className="absolute top-0 left-0 right-0 h-12 z-[100] cursor-ns-resize" 
            onMouseDown={() => !isLocked && setIsControlCenterOpen(true)}
            onTouchStart={() => !isLocked && setIsControlCenterOpen(true)}
        >
            <StatusBar />
        </div>
        
        <div className="flex-1 relative overflow-hidden">
            {!isSetupComplete && <SetupWizard onComplete={() => setIsSetupComplete(true)} />}

            <AnimatePresence mode="wait">
              {isLocked ? (
                <LockScreen key="lock" onUnlock={handleUnlock} />
              ) : (
                <HomeScreen key="home" onOpenApp={openApp} installedApps={installedApps} />
              )}
            </AnimatePresence>

            <AnimatePresence>
                {activeApp === 'Camera' && (
                    <CameraView key="camera-app" onClose={() => setActiveApp(null)} />
                )}
                {activeApp === 'Messages' && (
                    <AppWindow key="msg-app" name="Messages" color="bg-sky-500" onClose={() => setActiveApp(null)}>
                        <MessagesApp />
                    </AppWindow>
                )}
                {activeApp === 'Settings' && (
                    <AppWindow key="settings-app" name="Settings" color="bg-indigo-600" onClose={() => setActiveApp(null)}>
                        <SettingsApp settings={settings} onUpdateSettings={handleUpdateSettings} />
                    </AppWindow>
                )}
                {activeApp === 'Gallery' && (
                    <AppWindow key="gallery-app" name="Gallery" color="bg-rose-500" onClose={() => setActiveApp(null)}>
                        <GalleryApp importedImages={galleryImages} />
                    </AppWindow>
                )}
                {activeApp === 'Music' && (
                    <AppWindow key="music-app" name="Music" color="bg-pink-600" onClose={() => setActiveApp(null)}>
                        <MusicApp />
                    </AppWindow>
                )}
                {activeApp === 'Email' && (
                    <AppWindow key="email-app" name="Email" color="bg-red-600" onClose={() => setActiveApp(null)}>
                        <EmailApp />
                    </AppWindow>
                )}
                {activeApp === 'Smart Switch' && (
                    <AppWindow key="switch-app" name="Smart Switch" color="bg-blue-600" onClose={() => setActiveApp(null)}>
                        <SmartSwitchApp 
                            onImportPhotos={handleImportPhotos}
                            onImportContacts={handleImportContacts}
                        />
                    </AppWindow>
                )}
                {activeApp === 'Chrome' && (
                    <AppWindow key="chrome-app" name="Chrome" color="bg-white/10" onClose={() => setActiveApp(null)}>
                        <ChromeApp />
                    </AppWindow>
                )}
                {activeApp === 'Clock' && (
                    <AppWindow key="clock-app" name="Clock" color="bg-violet-600" onClose={() => setActiveApp(null)}>
                        <ClockApp />
                    </AppWindow>
                )}
                {activeApp === 'Phone' && (
                    <AppWindow key="phone-app" name="Phone" color="bg-emerald-600" onClose={() => setActiveApp(null)}>
                        <PhoneApp />
                    </AppWindow>
                )}
                {activeApp === 'Calendar' && (
                    <AppWindow key="calendar-app" name="Calendar" color="bg-orange-600" onClose={() => setActiveApp(null)}>
                        <CalendarApp />
                    </AppWindow>
                )}
                {activeApp === 'Play Store' && (
                    <AppWindow key="play-app" name="Play Store" color="bg-zinc-800" onClose={() => setActiveApp(null)}>
                        <PlayStoreApp 
                            onInstall={handleInstallApp} 
                            installedApps={installedApps.map(a => a.name)} 
                        />
                    </AppWindow>
                )}
                {activeApp === 'Maps' && (
                    <AppWindow key="maps-app" name="Maps" color="bg-zinc-900" onClose={() => setActiveApp(null)}>
                        <MapsApp />
                    </AppWindow>
                )}
                {activeApp === 'Galaxy AI' && (
                    <AppWindow key="ai-app" name="Galaxy AI" color="bg-indigo-600" onClose={() => setActiveApp(null)}>
                        <GalaxyAIApp />
                    </AppWindow>
                )}
                {activeApp === 'Galaxy Search' && (
                    <AppWindow key="search-app" name="Search Galaxy" color="bg-zinc-800" onClose={() => setActiveApp(null)}>
                        <ChromeApp />
                    </AppWindow>
                )}
                {/* Fallback for other apps */}
                {activeApp === 'Bixby' && (
                    <AppWindow key="bixby-app" name="Bixby" color="bg-sky-400" onClose={() => setActiveApp(null)}>
                        <BixbyApp />
                    </AppWindow>
                )}
                {activeApp && !['Camera', 'Messages', 'Settings', 'Gallery', 'Chrome', 'Clock', 'Phone', 'Calendar', 'Play Store', 'Maps', 'Smart Switch', 'Music', 'Email', 'Bixby', 'Galaxy AI'].includes(activeApp) && (
                    <AppWindow key="generic-app" name={activeApp} color="bg-blue-600" onClose={() => setActiveApp(null)}>
                        <div className="flex flex-col items-center justify-center h-full text-white/30 italic">
                            {activeApp} feature coming soon in One UI 8.0
                        </div>
                    </AppWindow>
                )}
            </AnimatePresence>

            {/* S-Pen Hub Shortcut (Ultra Exclusive) */}
            {!isLocked && !activeApp && (
                <motion.button
                    initial={{ x: 100 }}
                    animate={{ x: 0 }}
                    whileHover={{ scale: 1.1 }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-24 bg-white/10 backdrop-blur-md rounded-l-xl border border-white/5 flex items-center justify-center group z-40"
                >
                    <div className="w-1 h-8 bg-white/20 rounded-full group-hover:bg-white/40 transition-colors" />
                </motion.button>
            )}

            <ControlCenter 
                isOpen={isControlCenterOpen} 
                onClose={() => setIsControlCenterOpen(false)} 
            />
        </div>

        {(!isLocked || activeApp) && (
            <div className="pb-2 bg-transparent z-[100]">
                <NavigationBar onHome={handleHome} />
            </div>
        )}

        {/* Ultra Display - Under-display camera look (very subtle) */}
        {!activeApp && <div className="absolute top-4 left-1/2 -translate-x-1/2 w-8 h-1 bg-black/40 rounded-full blur-[2px] z-[101]" />}

        {/* Edge Panel Trigger Indicator */}
        {!isLocked && !activeApp && (
            <div className="absolute right-0 top-1/3 w-1 h-12 bg-white/30 rounded-l-full z-[110]" />
        )}

        {/* Physical Desktop Visuals (Sides) */}
        <div className="hidden md:block absolute -right-[4px] top-40 w-1.5 h-12 bg-zinc-800 rounded-r-md z-0" />
        <div className="hidden md:block absolute -right-[4px] top-60 w-1.5 h-24 bg-zinc-800 rounded-r-md z-0" />
      </div>
      
      {/* Desktop Branding Side Panel */}
      <div className="hidden lg:flex fixed left-12 top-1/2 -translate-y-1/2 flex-col gap-12 max-w-xs transition-all duration-500 hover:translate-x-2">
        <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                    <LayoutGrid size={20} className="text-white" />
                </div>
                <h3 className="text-white text-2xl font-bold tracking-tight">Galaxy S26 Ultra</h3>
            </div>
            <p className="text-white/40 text-sm leading-relaxed font-light">
                Experience the next generation of mobile computing. Powered by Galaxy AI.
            </p>
        </div>

        <div className="glass-premium rounded-3xl p-6 flex flex-col gap-6">
            <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                    <Fingerprint size={16} className="text-blue-400" />
                </div>
                <span className="text-xs font-semibold text-white/70 uppercase tracking-widest leading-none">Security</span>
            </div>
            <p className="text-xs text-white/40 leading-relaxed">
                Biometric authentication & Knox Matrix protection active on this session.
            </p>
        </div>

        <div className="flex flex-col gap-3">
            {[
                { label: 'Pro Discovery Camera', icon: Camera },
                { label: 'S-Pen Professional', icon: ChevronLeft },
                { label: 'Circle to Search', icon: Search }
            ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3 text-white/30 group cursor-default">
                    <feature.icon size={14} className="group-hover:text-blue-400 transition-colors" />
                    <span className="text-[10px] font-bold uppercase tracking-widest group-hover:text-white/50 transition-colors">{feature.label}</span>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}

