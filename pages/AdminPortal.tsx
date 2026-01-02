
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, FileText, Briefcase, Headphones, MapPin, 
  Mail, LogOut, Plus, Trash2, Edit3, Save, X, Loader2, Lock,
  ChevronRight, ArrowLeft, Globe, Zap, Image as ImageIcon,
  Menu as MenuIcon, ShieldCheck
} from 'lucide-react';
import { auth, db } from '../services/firebase';
import { signInWithEmailAndPassword, onAuthStateChanged, signOut, User } from 'firebase/auth';
import { ref, push, set, onValue, remove, update } from 'firebase/database';

type Category = 'insights' | 'blogs' | 'casestudies' | 'podcasts' | 'offices' | 'rfps' | 'contacts';

const AdminPortal: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLocalAdmin, setIsLocalAdmin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(true);
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<Category>('insights');
  const [data, setData] = useState<any>({});
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>({});
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    // Flash/Splash screen timer
    const splashTimer = setTimeout(() => setShowSplash(false), 2000);
    
    const unsub = onAuthStateChanged(auth, (currUser) => {
      if (!isLocalAdmin) {
        setUser(currUser);
      }
      setLoading(false);
    });
    
    return () => {
      unsub();
      clearTimeout(splashTimer);
    };
  }, [isLocalAdmin]);

  useEffect(() => {
    if (user || isLocalAdmin) {
      const dataRef = ref(db, '/');
      onValue(dataRef, (snapshot) => {
        setData(snapshot.val() || {});
      });
    }
  }, [user, isLocalAdmin]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (email === 'admin' && password === 'admin') {
      setIsLocalAdmin(true);
      setLoading(false);
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      setIsLocalAdmin(false);
    } catch (err) {
      alert("Authentication failed: " + (err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setIsLocalAdmin(false);
    setUser(null);
    signOut(auth);
  };

  const exitPortal = () => {
    window.location.hash = '';
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const path = `/${activeTab}`;
    try {
      if (editingId) {
        await update(ref(db, `${path}/${editingId}`), formData);
      } else {
        const newRef = push(ref(db, path));
        await set(newRef, { ...formData, createdAt: Date.now() });
      }
      setIsAdding(false);
      setEditingId(null);
      setFormData({});
    } catch (err) {
      alert("Commit failed. Check your Firebase security rules.");
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        await remove(ref(db, `/${activeTab}/${id}`));
      } catch (err) {
        alert("Removal failed: " + (err as Error).message);
      }
    }
  };

  const startEdit = (id: string, item: any) => {
    setEditingId(id);
    setFormData(item);
    setIsAdding(true);
    if (window.innerWidth < 1024) setIsSidebarOpen(false);
  };

  const isAuthenticated = user || isLocalAdmin;

  // 1. Flash Screen
  if (showSplash) return (
    <div className="fixed inset-0 z-[1000] bg-black flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.1 }}
        className="flex flex-col items-center"
      >
        <div className="w-24 h-24 bg-[#86BC25] rounded-3xl flex items-center justify-center mb-8 shadow-2xl shadow-[#86BC25]/20 overflow-hidden">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
             <ShieldCheck size={48} className="text-black" />
          </motion.div>
        </div>
        <h1 className="text-white text-xl font-black uppercase tracking-[0.5em] mb-4">Vedartha</h1>
        <div className="w-32 h-[1px] bg-white/10 relative overflow-hidden">
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-[#86BC25]"
          />
        </div>
        <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mt-6">Establishing Secure Uplink</p>
      </motion.div>
    </div>
  );

  // 2. Loading State (Auth Check)
  if (loading) return (
    <div className="h-screen bg-black flex items-center justify-center">
      <Loader2 size={48} className="animate-spin text-[#86BC25]" />
    </div>
  );

  // 3. Login Screen
  if (!isAuthenticated) return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#86BC25]/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#86BC25]/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-[2.5rem] p-10 shadow-2xl relative z-10"
      >
        {/* Close Button */}
        <button 
          onClick={exitPortal}
          className="absolute top-6 right-6 p-2 bg-gray-50 rounded-full text-gray-400 hover:text-black hover:bg-gray-100 transition-all"
        >
          <X size={20} />
        </button>

        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center shadow-xl shadow-black/10">
            <Lock size={28} className="text-[#86BC25]" />
          </div>
        </div>
        
        <h2 className="text-3xl font-black text-center mb-2 uppercase tracking-tighter">Network Access</h2>
        <p className="text-gray-500 text-center mb-10 text-xs font-light uppercase tracking-widest">Global Admin Gateway</p>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Identifier</label>
            <input 
              type="text" value={email} onChange={(e) => setEmail(e.target.value)} required
              className="w-full bg-gray-50 border border-gray-100 rounded-xl py-4 px-6 outline-none focus:border-[#86BC25] transition-all text-sm"
              placeholder="Username or Email"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 px-1">Security Token</label>
            <input 
              type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
              className="w-full bg-gray-50 border border-gray-100 rounded-xl py-4 px-6 outline-none focus:border-[#86BC25] transition-all text-sm"
              placeholder="Key Phrase"
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-black text-white py-5 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-[#86BC25] hover:text-black transition-all shadow-xl mt-4"
          >
            Request Access
          </button>
        </form>
      </motion.div>
    </div>
  );

  // 4. Main Admin Interface
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row">
      {/* Mobile Header Bar */}
      <div className="lg:hidden bg-black text-white p-4 flex items-center justify-between sticky top-0 z-[60] border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-[#86BC25] rounded-lg flex items-center justify-center font-black text-black text-xs">V</div>
          <span className="font-black uppercase tracking-tighter text-sm">Network Admin</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-white">
          {isSidebarOpen ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {/* Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 z-[55] lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Nav */}
      <aside className={`
        w-[300px] bg-black text-white fixed lg:sticky top-0 bottom-0 h-screen z-[58] flex flex-col p-8 transition-transform duration-300
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="mb-12 hidden lg:flex items-center space-x-4">
          <div className="w-12 h-12 bg-[#86BC25] rounded-xl flex items-center justify-center font-black text-black">V</div>
          <div>
            <h1 className="font-black uppercase tracking-tighter leading-none">Network</h1>
            <span className="text-[10px] text-gray-500 uppercase font-bold tracking-[0.2em]">Management</span>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar pr-2">
          {[
            { id: 'insights', label: 'Insights & Trends', icon: LayoutDashboard },
            { id: 'blogs', label: 'Editorial Blogs', icon: FileText },
            { id: 'casestudies', label: 'Case Studies', icon: Briefcase },
            { id: 'podcasts', label: 'Podcast Series', icon: Headphones },
            { id: 'offices', label: 'Office Locations', icon: MapPin },
            { id: 'rfps', label: 'RFP Submissions', icon: Globe },
            { id: 'contacts', label: 'Contact Logs', icon: Mail },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => { 
                setActiveTab(item.id as Category); 
                setIsAdding(false); 
                setEditingId(null);
                if (window.innerWidth < 1024) setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center space-x-4 px-5 py-4 rounded-xl transition-all duration-300 group ${activeTab === item.id ? 'bg-[#86BC25] text-black shadow-xl shadow-[#86BC25]/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              <item.icon size={20} />
              <span className="text-[11px] font-black uppercase tracking-widest">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="pt-8 border-t border-white/10 shrink-0">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-10 h-10 rounded-full bg-gray-800 flex-shrink-0" />
            <div className="flex flex-col overflow-hidden">
              <span className="text-xs font-bold truncate">{isLocalAdmin ? 'admin (Bypass)' : user?.email}</span>
              <span className="text-[10px] text-[#86BC25] uppercase font-black tracking-widest">Access Granted</span>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 py-4 border border-white/10 rounded-xl text-gray-400 hover:text-red-500 hover:bg-red-500/5 transition-all"
          >
            <LogOut size={18} />
            <span className="text-[10px] font-black uppercase tracking-widest">Terminate</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-12 overflow-x-hidden">
        <header className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-2">{activeTab.replace(/([A-Z])/g, ' $1')}</h2>
            <p className="text-gray-400 font-light text-sm md:text-lg">Manage real-time content delivery across the global network.</p>
          </div>
          {!['rfps', 'contacts'].includes(activeTab) && !isAdding && (
            <button 
              onClick={() => { setIsAdding(true); setFormData({}); }}
              className="bg-black text-white px-8 md:px-10 py-4 rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-[#86BC25] hover:text-black transition-all flex items-center justify-center space-x-3 shadow-xl w-full md:w-auto"
            >
              <Plus size={18} />
              <span>Create New</span>
            </button>
          )}
        </header>

        {isAdding ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-6 md:p-12 shadow-sm border border-gray-100 max-w-4xl"
          >
            <form onSubmit={handleSave} className="space-y-8 md:space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Title / Headline</label>
                  <input required value={formData.title || ''} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full bg-gray-50 border-b-2 border-gray-100 p-4 text-lg md:text-xl outline-none focus:border-[#86BC25] transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Category / Tag</label>
                  <input required value={formData.category || ''} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full bg-gray-50 border-b-2 border-gray-100 p-4 text-lg md:text-xl outline-none focus:border-[#86BC25] transition-all" />
                </div>
                {activeTab !== 'offices' && (
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Summary / Description</label>
                    <textarea rows={4} required value={formData.description || ''} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full bg-gray-50 border-b-2 border-gray-100 p-4 text-lg md:text-xl outline-none focus:border-[#86BC25] transition-all resize-none" />
                  </div>
                )}
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Media Asset URL</label>
                  <div className="relative">
                    <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
                    <input required value={formData.imageUrl || ''} onChange={(e) => setFormData({...formData, imageUrl: e.target.value})} className="w-full bg-gray-50 border-b-2 border-gray-100 py-4 pl-12 pr-4 text-lg outline-none focus:border-[#86BC25] transition-all" placeholder="https://..." />
                  </div>
                </div>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-4 pt-6">
                <button type="submit" className="w-full md:w-auto bg-[#86BC25] text-black px-12 py-5 rounded-full font-black uppercase tracking-widest text-[10px] hover:brightness-110 shadow-xl flex items-center justify-center space-x-3">
                  <Save size={18} />
                  <span>Commit Changes</span>
                </button>
                <button type="button" onClick={() => { setIsAdding(false); setEditingId(null); }} className="w-full md:w-auto px-10 py-5 rounded-full font-black uppercase tracking-widest text-[10px] text-gray-400 border border-gray-100 hover:text-black">Cancel</button>
              </div>
            </form>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
            {Object.entries(data[activeTab] || {}).map(([id, item]: any) => (
              <motion.div 
                layout
                key={id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 group hover:shadow-xl transition-all duration-500"
              >
                <div className="h-40 md:h-48 relative bg-gray-200 overflow-hidden">
                  <img src={item.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute top-4 left-4"><span className="bg-black text-[#86BC25] text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-sm">{item.category}</span></div>
                </div>
                <div className="p-6 md:p-8 space-y-6">
                  <h3 className="text-lg md:text-xl font-bold line-clamp-1">{item.title}</h3>
                  <div className="flex items-center justify-between border-t border-gray-50 pt-6">
                    <div className="flex items-center space-x-2">
                       <button onClick={() => startEdit(id, item)} className="p-3 bg-gray-50 rounded-full hover:bg-blue-50 hover:text-blue-600 transition-all"><Edit3 size={18} /></button>
                       <button onClick={() => handleDelete(id)} className="p-3 bg-gray-50 rounded-full hover:bg-red-50 hover:text-red-600 transition-all"><Trash2 size={18} /></button>
                    </div>
                    <ChevronRight size={18} className="text-gray-200" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {['rfps', 'contacts'].includes(activeTab) && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-x-auto custom-scrollbar">
             <table className="w-full text-left min-w-[800px]">
                <thead className="bg-gray-50 border-b border-gray-100">
                   <tr>
                      <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Timestamp</th>
                      <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Sender</th>
                      <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Category</th>
                      <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
                      <th className="p-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Action</th>
                   </tr>
                </thead>
                <tbody>
                   {Object.entries(data[activeTab] || {}).map(([id, item]: any) => (
                      <tr key={id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors text-sm">
                         <td className="p-6 font-mono text-gray-400">{new Date(item.createdAt).toLocaleString()}</td>
                         <td className="p-6">
                            <div className="font-bold">{item.firstName} {item.lastName}</div>
                            <div className="text-[10px] text-gray-400">{item.email}</div>
                         </td>
                         <td className="p-6"><span className="bg-gray-100 px-3 py-1 rounded text-[10px] font-bold uppercase">{item.serviceLine || item.inquiryType}</span></td>
                         <td className="p-6"><span className="flex items-center text-[#86BC25] text-[10px] font-black uppercase tracking-widest"><Zap size={12} className="mr-2" /> Active</span></td>
                         <td className="p-6"><button onClick={() => handleDelete(id)} className="text-red-400 hover:text-red-600 transition-colors"><Trash2 size={18} /></button></td>
                      </tr>
                   ))}
                </tbody>
             </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminPortal;
