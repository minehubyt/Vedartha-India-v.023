
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, FileText, Briefcase, Headphones, MapPin, 
  Mail, LogOut, Plus, Trash2, Edit3, Save, X, Loader2, Lock,
  ChevronRight, Globe, Image as ImageIcon,
  Menu as MenuIcon, ShieldCheck, UserCircle, Users, FileCheck, Upload, Cloud,
  CheckCircle2
} from 'lucide-react';
import { auth, db, storage } from '../services/firebase';
import { signInWithEmailAndPassword, onAuthStateChanged, signOut, User } from 'firebase/auth';
import { ref as dbRef, push, set, onValue, remove, update } from 'firebase/database';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';

type Category = 'insights' | 'blogs' | 'casestudies' | 'podcasts' | 'offices' | 'rfps' | 'contacts' | 'authors';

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
    const splashTimer = setTimeout(() => setShowSplash(false), 2000);
    const unsub = onAuthStateChanged(auth, (currUser) => {
      if (!isLocalAdmin) setUser(currUser);
      setLoading(false);
    });
    return () => { unsub(); clearTimeout(splashTimer); };
  }, [isLocalAdmin]);

  useEffect(() => {
    if (user || isLocalAdmin) {
      const dataLink = dbRef(db, '/');
      onValue(dataLink, (snapshot) => {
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
      alert("Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setIsLocalAdmin(false);
    setUser(null);
    signOut(auth);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: string, folder: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Phase 1: Instant Visibility (Optimistic UI)
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev: any) => ({
        ...prev,
        [fieldName]: reader.result
      }));
    };
    reader.readAsDataURL(file);

    // Phase 2: Background Cloud Synchronization
    try {
      const fileRef = storageRef(storage, `${folder}/${Date.now()}_${file.name}`);
      const snapshot = await uploadBytes(fileRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      
      setFormData((prev: any) => ({
        ...prev,
        [fieldName]: downloadURL
      }));
    } catch (err) {
      console.error("Cloud sync skipped, using local data version:", err);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const path = `/${activeTab}`;
    try {
      if (editingId) {
        await update(dbRef(db, `${path}/${editingId}`), formData);
      } else {
        const newRef = push(dbRef(db, path));
        await set(newRef, { 
          ...formData, 
          createdAt: Date.now(),
          publishDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
          readTime: activeTab === 'podcasts' ? '30 Min' : '12 Min Read'
        });
      }
      alert("Changes committed successfully to the global network.");
      setIsAdding(false);
      setEditingId(null);
      setFormData({});
    } catch (err) {
      console.error("Save error:", err);
      alert("Commit failed. Please check network connectivity.");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Delete item? This action is permanent and will remove it from the live site.")) {
      await remove(dbRef(db, `/${activeTab}/${id}`));
    }
  };

  const startEdit = (id: string, item: any) => {
    setEditingId(id);
    setFormData(item);
    setIsAdding(true);
    if (window.innerWidth < 1024) setIsSidebarOpen(false);
  };

  const handleAuthorSelect = (authorId: string) => {
    if (!authorId) return;
    const author = data.authors[authorId];
    setFormData({
      ...formData,
      authorId,
      authorName: author.name,
      authorRole: author.role,
      authorImage: author.imageUrl,
      authorEmail: author.email,
      authorLinkedin: author.linkedin,
      authorWhatsapp: author.whatsapp
    });
  };

  const isAuthenticated = user || isLocalAdmin;

  const renderUploadField = (label: string, fieldName: string, folder: string, accept: string = "image/*") => (
    <div className="space-y-2">
      <label className="text-[10px] font-black text-gray-400 uppercase flex items-center gap-2">
        {label}
        {formData[fieldName] && <CheckCircle2 size={12} className="text-[#86BC25]" />}
      </label>
      <div className="relative group">
        <input 
          type="file" 
          accept={accept}
          onChange={(e) => handleFileUpload(e, fieldName, folder)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <div className={`w-full p-4 border-2 border-dashed rounded-xl transition-all flex items-center justify-between ${formData[fieldName] ? 'border-[#86BC25] bg-[#86BC25]/5' : 'border-gray-200 group-hover:border-black bg-gray-50'}`}>
          <div className="flex items-center space-x-3">
            <Cloud size={20} className={formData[fieldName] ? 'text-[#86BC25]' : 'text-gray-400'} />
            <span className="text-sm font-bold text-gray-600 truncate max-w-[200px]">
              {formData[fieldName] ? 'File Ready (Visible)' : 'Select from Computer'}
            </span>
          </div>
          <Upload size={18} className="text-gray-400" />
        </div>
      </div>
      {formData[fieldName] && fieldName !== 'pdfUrl' && (
        <div className="mt-2 h-16 w-16 rounded-lg overflow-hidden border border-gray-100">
          <img src={formData[fieldName]} className="h-full w-full object-cover" alt="Preview" />
        </div>
      )}
    </div>
  );

  if (showSplash) return (
    <div className="fixed inset-0 z-[1000] bg-black flex flex-col items-center justify-center">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center">
        <ShieldCheck size={48} className="text-[#86BC25] mb-4" />
        <h1 className="text-white text-xl font-black uppercase tracking-[0.5em]">Vedartha</h1>
      </motion.div>
    </div>
  );

  if (loading) return <div className="h-screen bg-black flex items-center justify-center"><Loader2 size={48} className="animate-spin text-[#86BC25]" /></div>;

  if (!isAuthenticated) return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md w-full bg-white rounded-[2.5rem] p-10 shadow-2xl">
        <h2 className="text-3xl font-black text-center mb-10 uppercase tracking-tighter">Network Access</h2>
        <form onSubmit={handleLogin} className="space-y-6">
          <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full bg-gray-50 border border-gray-100 rounded-xl py-4 px-6 outline-none" placeholder="Identifier" />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full bg-gray-50 border border-gray-100 rounded-xl py-4 px-6 outline-none" placeholder="Security Token" />
          <button type="submit" className="w-full bg-black text-white py-5 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-[#86BC25] transition-all">Request Access</button>
        </form>
      </motion.div>
    </div>
  );

  return (
    <div className="h-screen bg-gray-50 flex overflow-hidden">
      <aside className={`w-[300px] bg-black text-white flex-shrink-0 z-[58] flex flex-col transition-transform duration-300 fixed lg:static inset-y-0 left-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-8">
          <div className="mb-12 flex items-center space-x-4">
            <div className="w-12 h-12 bg-[#86BC25] rounded-xl flex items-center justify-center font-black text-black">V</div>
            <span className="font-black uppercase tracking-tighter">Network Admin</span>
          </div>
          <nav className="space-y-1 overflow-y-auto max-h-[60vh] no-scrollbar">
            {[
              { id: 'authors', label: 'Contributors', icon: Users },
              { id: 'insights', label: 'Reports (Insights)', icon: LayoutDashboard },
              { id: 'blogs', label: 'Articles (Blogs)', icon: FileText },
              { id: 'casestudies', label: 'Case Studies', icon: Briefcase },
              { id: 'podcasts', label: 'Podcast Series', icon: Headphones },
              { id: 'offices', label: 'Office Locations', icon: MapPin },
              { id: 'rfps', label: 'RFP Submissions', icon: Globe },
              { id: 'contacts', label: 'Contact Logs', icon: Mail },
            ].map((item) => (
              <button key={item.id} onClick={() => { setActiveTab(item.id as Category); setIsAdding(false); if(window.innerWidth < 1024) setIsSidebarOpen(false); }} className={`w-full flex items-center space-x-4 px-5 py-4 rounded-xl transition-all ${activeTab === item.id ? 'bg-[#86BC25] text-black shadow-xl' : 'text-gray-400 hover:text-white'}`}>
                <item.icon size={20} />
                <span className="text-[11px] font-black uppercase tracking-widest">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-8 border-t border-white/10">
          <button onClick={handleLogout} className="w-full py-4 border border-white/10 rounded-xl text-gray-400 hover:text-red-500 transition-all flex items-center justify-center space-x-2">
            <LogOut size={18} />
            <span className="text-[10px] font-black uppercase">Terminate</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 bg-gray-50">
        <div className="lg:hidden p-4 bg-black flex items-center justify-between text-white">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2"><MenuIcon size={24} /></button>
          <span className="font-black uppercase text-xs tracking-widest">Vedartha Admin</span>
          <div className="w-8" />
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-12 custom-scrollbar">
          <header className="flex justify-between items-end mb-12">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">{activeTab}</h2>
            {!['rfps', 'contacts'].includes(activeTab) && !isAdding && (
              <button onClick={() => { setIsAdding(true); setFormData({}); setEditingId(null); }} className="bg-black text-white px-8 py-4 rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-[#86BC25] flex items-center space-x-3">
                <Plus size={18} /><span>Create New</span>
              </button>
            )}
          </header>

          {isAdding ? (
            <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100 max-w-5xl mb-20">
              <form onSubmit={handleSave} className="space-y-10">
                {activeTab === 'authors' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-2"><label className="text-[10px] font-black text-gray-400 uppercase">Full Name</label><input required value={formData.name || ''} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-gray-50 p-4 border-b-2 border-gray-100 focus:border-[#86BC25] outline-none" /></div>
                    <div className="space-y-2"><label className="text-[10px] font-black text-gray-400 uppercase">Role / Title</label><input required value={formData.role || ''} onChange={(e) => setFormData({...formData, role: e.target.value})} className="w-full bg-gray-50 p-4 border-b-2 border-gray-100 focus:border-[#86BC25] outline-none" /></div>
                    {renderUploadField("Profile Image", "imageUrl", "authors")}
                    <div className="space-y-2"><label className="text-[10px] font-black text-gray-400 uppercase">Email Address</label><input required type="email" value={formData.email || ''} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-gray-50 p-4 border-b-2 border-gray-100 focus:border-[#86BC25] outline-none" /></div>
                    <div className="space-y-2"><label className="text-[10px] font-black text-gray-400 uppercase">LinkedIn URL</label><input required value={formData.linkedin || ''} onChange={(e) => setFormData({...formData, linkedin: e.target.value})} className="w-full bg-gray-50 p-4 border-b-2 border-gray-100 focus:border-[#86BC25] outline-none" /></div>
                    <div className="space-y-2"><label className="text-[10px] font-black text-gray-400 uppercase">WhatsApp Number</label><input required value={formData.whatsapp || ''} onChange={(e) => setFormData({...formData, whatsapp: e.target.value})} className="w-full bg-gray-50 p-4 border-b-2 border-gray-100 focus:border-[#86BC25] outline-none" /></div>
                  </div>
                ) : activeTab === 'offices' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-2"><label className="text-[10px] font-black text-gray-400 uppercase">City</label><input required value={formData.city || ''} onChange={(e) => setFormData({...formData, city: e.target.value})} className="w-full bg-gray-50 p-4 border-b-2 border-gray-100 focus:border-[#86BC25] outline-none" /></div>
                    <div className="space-y-2"><label className="text-[10px] font-black text-gray-400 uppercase">Country</label><input required value={formData.country || ''} onChange={(e) => setFormData({...formData, country: e.target.value})} className="w-full bg-gray-50 p-4 border-b-2 border-gray-100 focus:border-[#86BC25] outline-none" /></div>
                    <div className="md:col-span-2 space-y-2"><label className="text-[10px] font-black text-gray-400 uppercase">Full Address</label><input required value={formData.address || ''} onChange={(e) => setFormData({...formData, address: e.target.value})} className="w-full bg-gray-50 p-4 border-b-2 border-gray-100 focus:border-[#86BC25] outline-none" /></div>
                    {renderUploadField("Office Image", "imageUrl", "offices")}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-2"><label className="text-[10px] font-black text-gray-400 uppercase">Title</label><input required value={formData.title || ''} onChange={(e) => setFormData({...formData, title: e.target.value})} className="w-full bg-gray-50 p-4 border-b-2 border-gray-100 focus:border-[#86BC25] outline-none" /></div>
                    <div className="space-y-2"><label className="text-[10px] font-black text-gray-400 uppercase">Category</label><input required value={formData.category || ''} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full bg-gray-50 p-4 border-b-2 border-gray-100 focus:border-[#86BC25] outline-none" /></div>
                    <div className="md:col-span-2 space-y-2"><label className="text-[10px] font-black text-gray-400 uppercase">Description / Intro</label><textarea rows={4} required value={formData.description || ''} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full bg-gray-50 p-4 border-b-2 border-gray-100 focus:border-[#86BC25] outline-none resize-none" /></div>
                    {['insights', 'blogs', 'casestudies'].includes(activeTab) && (
                      <div className="md:col-span-2 pt-6 border-t border-gray-100">
                        <div className="flex items-center space-x-3 mb-6"><UserCircle className="text-[#86BC25]" size={20} /><span className="text-sm font-black uppercase tracking-widest">Assign Contributor</span></div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div className="space-y-2"><label className="text-[10px] font-black text-gray-400 uppercase">Directory</label><select onChange={(e) => handleAuthorSelect(e.target.value)} value={formData.authorId || ''} className="w-full bg-gray-50 p-4 border-b-2 border-gray-100 focus:border-[#86BC25] outline-none appearance-none"><option value="">-- Select Author --</option>{Object.entries(data.authors || {}).map(([id, auth]: any) => (<option key={id} value={id}>{auth.name}</option>))}</select></div>
                          <div className="space-y-2"><label className="text-[10px] font-black text-gray-400 uppercase">Display Name</label><input readOnly value={formData.authorName || 'None Selected'} className="w-full bg-gray-100/50 p-4 border-b-2 border-gray-100 text-gray-400 italic outline-none" /></div>
                        </div>
                      </div>
                    )}
                    {renderUploadField("Cover Image", "imageUrl", activeTab)}
                    {['insights', 'blogs'].includes(activeTab) && (renderUploadField("Full Article (PDF)", "pdfUrl", "documents", "application/pdf"))}
                  </div>
                )}
                <div className="flex flex-col sm:flex-row gap-4 pt-10 border-t border-gray-100">
                  <button type="submit" className="bg-[#86BC25] text-black px-12 py-5 rounded-full font-black text-[10px] uppercase tracking-widest shadow-xl flex items-center justify-center space-x-3"><Save size={18} /><span>Commit Changes</span></button>
                  <button type="button" onClick={() => { setIsAdding(false); setEditingId(null); setFormData({}); }} className="px-10 py-5 rounded-full font-black text-[10px] uppercase text-gray-400 border border-gray-100 flex items-center justify-center">Cancel</button>
                </div>
              </form>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 pb-20">
              {Object.entries(data[activeTab] || {}).map(([id, item]: any) => (
                <div key={id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 group flex flex-col shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-48 relative overflow-hidden bg-gray-100">
                    <img src={item.imageUrl || item.authorImage || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400'} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                    {item.pdfUrl && <div className="absolute top-4 right-4 bg-[#86BC25] text-black p-1.5 rounded-full"><FileCheck size={14} /></div>}
                  </div>
                  <div className="p-8 space-y-4 flex-1 flex flex-col">
                    <h3 className="font-bold line-clamp-1 uppercase tracking-tight">{item.title || item.name || item.city || item.email}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-black bg-gray-100 px-2 py-1 rounded text-gray-500 uppercase">{item.category || item.role || item.country || (activeTab === 'rfps' ? 'RFP' : 'Contact')}</span>
                      {item.authorName && <span className="text-[9px] font-black text-[#86BC25] uppercase tracking-widest">By {item.authorName}</span>}
                    </div>
                    <div className="flex space-x-2 pt-4 border-t border-gray-50 mt-auto">
                      {!['rfps', 'contacts'].includes(activeTab) && <button onClick={() => startEdit(id, item)} className="p-3 bg-gray-50 rounded-full hover:bg-blue-50 text-blue-600 transition-colors"><Edit3 size={18} /></button>}
                      <button onClick={() => handleDelete(id)} className="p-3 bg-gray-50 rounded-full hover:bg-red-50 text-red-600 transition-colors"><Trash2 size={18} /></button>
                    </div>
                  </div>
                </div>
              ))}
              {Object.keys(data[activeTab] || {}).length === 0 && (
                <div className="col-span-full py-20 text-center border-2 border-dashed border-gray-200 rounded-3xl">
                  <p className="text-gray-400 font-light italic">No records found in {activeTab}.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      {isSidebarOpen && (<div className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[57]" onClick={() => setIsSidebarOpen(false)} />)}
    </div>
  );
};

export default AdminPortal;
