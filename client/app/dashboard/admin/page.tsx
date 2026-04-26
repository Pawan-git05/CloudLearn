'use client';

import { useState, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, Users, Mail, Plus, Trash2, CheckCircle, XCircle,
  LogOut, GraduationCap, Search, UserPlus, ShieldCheck, 
  Activity, Loader2, RefreshCw
} from 'lucide-react';

interface VerifiedEmail {
  id: string;
  email: string;
  name: string | null;
  verified: boolean;
  createdAt: string;
}

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [facultyList, setFacultyList] = useState<VerifiedEmail[]>([]);
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');
  const [addLoading, setAddLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch verified faculty list
  const fetchFacultyList = async () => {
    setFetchLoading(true);
    try {
      const res = await fetch(`${BACKEND_URL}/api/auth/admin/faculty-list`);
      if (res.ok) {
        const data = await res.json();
        setFacultyList(data);
      }
    } catch (err) {
      console.error('Failed to fetch faculty list');
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    if (status === 'authenticated') {
      fetchFacultyList();
    }
  }, [status]);

  // Add new verified faculty email
  const handleAddFaculty = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail) return;
    
    setAddLoading(true);
    setError('');
    setSuccess('');

    try {
      const res = await fetch(`${BACKEND_URL}/api/auth/admin/verify-faculty`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newEmail, name: newName || null }),
      });
      
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to add');
      } else {
        setSuccess(`✅ ${newEmail} has been verified for faculty access`);
        setNewEmail('');
        setNewName('');
        fetchFacultyList();
      }
    } catch (err) {
      setError('Server error');
    } finally {
      setAddLoading(false);
    }
  };

  // Remove verified faculty email
  const handleRemoveFaculty = async (id: string, email: string) => {
    if (!confirm(`Remove faculty access for ${email}?`)) return;
    
    try {
      const res = await fetch(`${BACKEND_URL}/api/auth/admin/faculty/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setSuccess(`${email} removed from verified list`);
        fetchFacultyList();
      }
    } catch (err) {
      setError('Failed to remove');
    }
  };

  const filteredList = facultyList.filter(f => 
    f.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (f.name && f.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0" />
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }} 
        animate={{ opacity: 0.6, scale: [1, 1.1, 1] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute w-[500px] h-[500px] rounded-full bg-purple-600/5 blur-[120px] top-[-10%] right-[-10%] pointer-events-none" 
      />

      {/* Top Bar */}
      <header className="sticky top-0 z-50 h-16 border-b border-border bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 shadow-lg shadow-purple-500/30">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-black text-foreground">Admin Panel</h1>
            <p className="text-xs text-muted-foreground font-medium">CloudLearn Administration</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground font-medium hidden sm:block">
            {session?.user?.email}
          </span>
          <button
            onClick={() => signOut({ callbackUrl: '/login' })}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-red-500 hover:bg-red-500/10 border border-red-500/20 hover:border-red-500/40 transition-all"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Log Out</span>
          </button>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-8">
        
        {/* Stats Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
        >
          {[
            { label: 'Verified Faculty', value: facultyList.length, icon: Users, color: 'purple' },
            { label: 'Active OTPs', value: '—', icon: Activity, color: 'blue' },
            { label: 'System Status', value: 'Online', icon: ShieldCheck, color: 'green' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`bg-white dark:bg-zinc-900 border border-border rounded-2xl p-5 flex items-center gap-4 hover:shadow-lg transition-shadow`}
            >
              <div className={`h-12 w-12 rounded-xl flex items-center justify-center bg-${stat.color}-500/10 text-${stat.color}-500`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xl font-black">{stat.value}</div>
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Add Faculty Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-zinc-900 border border-border rounded-2xl p-6 mb-8"
        >
          <h2 className="text-lg font-black flex items-center gap-2 mb-4">
            <UserPlus className="w-5 h-5 text-purple-500" />
            Verify New Faculty Email
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Add an email address to allow faculty OTP login. Only verified emails can receive login OTPs.
          </p>
          
          <form onSubmit={handleAddFaculty} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="faculty@university.edu"
                className="w-full bg-background border border-border rounded-xl pl-9 pr-4 py-3 text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
                required
              />
            </div>
            <div className="relative flex-1">
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Faculty Name (optional)"
                className="w-full bg-background border border-border rounded-xl pl-9 pr-4 py-3 text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={addLoading}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-xl font-bold text-sm flex items-center gap-2 hover:scale-105 disabled:opacity-70 disabled:hover:scale-100 transition-all shadow-lg shadow-purple-500/20 whitespace-nowrap"
            >
              {addLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              Verify Email
            </button>
          </form>

          {/* Messages */}
          <AnimatePresence>
            {error && (
              <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="mt-3 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-600 dark:text-red-400 text-sm font-medium flex items-center gap-2">
                <XCircle className="w-4 h-4 shrink-0" /> {error}
              </motion.div>
            )}
            {success && (
              <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="mt-3 p-3 bg-green-500/10 border border-green-500/20 rounded-xl text-green-600 dark:text-green-400 text-sm font-medium flex items-center gap-2">
                <CheckCircle className="w-4 h-4 shrink-0" /> {success}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Faculty List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-zinc-900 border border-border rounded-2xl overflow-hidden"
        >
          <div className="p-6 border-b border-border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <h2 className="text-lg font-black flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-green-500" />
              Verified Faculty Emails
            </h2>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full bg-background border border-border rounded-lg pl-9 pr-4 py-2 text-sm focus:border-purple-500 outline-none transition-all"
                />
              </div>
              <button onClick={fetchFacultyList} className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground">
                <RefreshCw className={`w-4 h-4 ${fetchLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {fetchLoading ? (
            <div className="p-12 text-center">
              <Loader2 className="w-8 h-8 animate-spin text-purple-500 mx-auto mb-3" />
              <p className="text-sm text-muted-foreground font-medium">Loading faculty list...</p>
            </div>
          ) : filteredList.length === 0 ? (
            <div className="p-12 text-center">
              <Users className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-sm text-muted-foreground font-medium">
                {searchQuery ? 'No matching faculty found' : 'No verified faculty emails yet. Add one above.'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              <AnimatePresence>
                {filteredList.map((faculty, i) => (
                  <motion.div
                    key={faculty.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center justify-between px-6 py-4 hover:bg-secondary/30 transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
                        {(faculty.name || faculty.email).charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-sm text-foreground">{faculty.name || 'Unnamed Faculty'}</p>
                        <p className="text-xs text-muted-foreground">{faculty.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground hidden sm:block">
                        Added {new Date(faculty.createdAt).toLocaleDateString()}
                      </span>
                      <span className="px-2 py-1 rounded-full text-[10px] font-bold bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20">
                        VERIFIED
                      </span>
                      <button
                        onClick={() => handleRemoveFaculty(faculty.id, faculty.email)}
                        className="opacity-0 group-hover:opacity-100 p-2 rounded-lg hover:bg-red-500/10 text-red-500 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
