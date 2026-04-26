'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Users, ArrowRight, ArrowLeft, KeyRound, Mail, ShieldCheck, Loader2, CheckCircle, Send, Shield, ShieldAlert } from 'lucide-react';

const GoogleIcon = () => (
  <svg className="h-5 w-5 flex-shrink-0" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12.0003 4.75C13.7703 4.75 15.3553 5.36002 16.6053 6.54998L20.0303 3.125C17.9502 1.19 15.2353 0 12.0003 0C7.31028 0 3.25527 2.69 1.28027 6.60998L5.27028 9.70498C6.21525 6.86002 8.87028 4.75 12.0003 4.75Z" fill="#EA4335" />
    <path d="M23.49 12.275C23.49 11.49 23.415 10.73 23.3 10H12V14.51H18.47C18.18 15.99 17.34 17.25 16.08 18.1L19.945 21.1C22.2 19.01 23.49 15.92 23.49 12.275Z" fill="#4285F4" />
    <path d="M5.26498 14.2949C5.02498 13.5699 4.88501 12.7999 4.88501 11.9999C4.88501 11.1999 5.01998 10.4299 5.26498 9.7049L1.275 6.60986C0.46 8.22986 0 10.0599 0 11.9999C0 13.9399 0.46 15.7699 1.28 17.3899L5.26498 14.2949Z" fill="#FBBC05" />
    <path d="M12.0004 24.0001C15.2404 24.0001 17.9654 22.935 19.9454 21.095L16.0804 18.095C15.0054 18.82 13.6204 19.245 12.0004 19.245C8.8704 19.245 6.21537 17.135 5.26538 14.29L1.27539 17.385C3.25539 21.31 7.3104 24.0001 12.0004 24.0001Z" fill="#34A853" />
  </svg>
);

// Floating ambient shapes
const FloatingBlob = ({ delay, className }: { delay: number, className: string }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: [1, 1.1, 1], rotate: [0, 90, 0] }}
    transition={{ duration: 20, delay, repeat: Infinity, ease: 'linear' }}
    className={`absolute rounded-full mix-blend-screen filter blur-[100px] pointer-events-none z-0 ${className}`}
  />
);

type LoginRole = 'student' | 'faculty' | 'admin';

export default function LoginPage() {
  const router = useRouter();
  
  // State
  const [role, setRole] = useState<LoginRole>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpSending, setOtpSending] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Reset state when switching tabs
  useEffect(() => {
    setEmail('');
    setPassword('');
    setOtp('');
    setOtpSent(false);
    setError('');
    setSuccess('');
  }, [role]);

  const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

  // ─── STUDENT LOGIN ──────────────────────────────────────────────────────────
  const handleStudentLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const res = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });
    
    setLoading(false);
    
    if (res?.error) {
      setError('Invalid credentials. Please verify your email and password.');
    } else {
      router.push('/dashboard/student');
    }
  };

  // ─── FACULTY: REQUEST OTP ───────────────────────────────────────────────────
  const handleRequestOTP = async () => {
    if (!email || !password) { setError('Please enter your email and password'); return; }
    setOtpSending(true);
    setError('');
    setSuccess('');

    try {
      const res = await fetch(`${BACKEND_URL}/api/auth/faculty/request-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to send OTP');
      } else {
        setOtpSent(true);
        setSuccess('OTP sent to your email! Check your inbox.');
      }
    } catch (err) {
      setError('Server error. Please try again.');
    } finally {
      setOtpSending(false);
    }
  };

  // ─── FACULTY: VERIFY OTP & LOGIN ───────────────────────────────────────────
  const handleFacultyOTPLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await signIn('faculty-otp', {
        email,
        password,
        otp,
        redirect: false,
      });

      if (res?.error) {
        setError('Invalid or expired OTP. Please request a new one.');
      } else {
        router.push('/dashboard/instructor');
      }
    } catch (err) {
      setError('Verification failed.');
    } finally {
      setLoading(false);
    }
  };

  // ─── ADMIN LOGIN ────────────────────────────────────────────────────────────
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const res = await signIn('admin-login', {
      email,
      password,
      redirect: false,
    });
    
    setLoading(false);
    
    if (res?.error) {
      setError('Invalid admin credentials.');
    } else {
      router.push('/dashboard/admin');
    }
  };

  if (!mounted) return null;

  const tabs = [
    { id: 'student' as LoginRole, label: 'Student', icon: GraduationCap },
    { id: 'faculty' as LoginRole, label: 'Faculty', icon: Users },
    { id: 'admin' as LoginRole, label: 'Admin', icon: Shield },
  ];

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background text-foreground relative overflow-hidden selection:bg-primary/30">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0" />
      <FloatingBlob delay={0} className="w-[500px] h-[500px] bg-red-600/10 top-[-10%] left-[-10%]" />
      <FloatingBlob delay={2} className="w-[400px] h-[400px] bg-blue-600/10 bottom-[-10%] right-[-10%]" />
      {role === 'admin' && <FloatingBlob delay={1} className="w-[300px] h-[300px] bg-purple-600/15 top-[20%] right-[10%]" />}

      <motion.div 
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-[460px] px-6 relative z-10 py-12"
      >
        <Link href="/" className="absolute -top-6 left-6 flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors z-20">
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>
        <Link href="/" className="flex items-center justify-center gap-2 mb-8 group w-fit mx-auto cursor-pointer">
          <motion.div 
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-rose-600 shadow-lg shadow-red-500/30 group-hover:shadow-red-500/50 transition-all duration-300"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <GraduationCap className="h-5 w-5 text-white" />
          </motion.div>
          <span className="text-2xl font-bold tracking-tight text-foreground">
            Cloud<span className="text-primary">Learn</span>
          </span>
        </Link>

        {/* Form Card */}
        <motion.div 
          layout
          className="bg-white/70 dark:bg-zinc-950/70 backdrop-blur-2xl border border-border/50 dark:border-white/10 rounded-[2rem] p-8 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_60px_-15px_rgba(225,29,72,0.1)] relative z-20"
        >
          
          <motion.div layout className="text-center mb-6">
            <h1 className="text-2xl font-black text-foreground mb-2">
              {role === 'admin' ? 'Admin Portal' : role === 'faculty' ? 'Faculty Login' : 'Welcome Back'}
            </h1>
            <p className="text-muted-foreground text-sm font-medium">
              {role === 'admin' ? 'Restricted access for administrators' : role === 'faculty' ? 'Login with OTP verification' : 'Log in to continue your learning journey'}
            </p>
          </motion.div>

          {/* 3-Tab Toggle */}
          <div className="relative flex p-1 bg-secondary/50 rounded-xl mb-6 border border-border">
            <motion.div 
              className="absolute top-1 bottom-1 bg-background rounded-lg shadow-md border border-border/50 z-0"
              animate={{ 
                left: role === 'student' ? '4px' : role === 'faculty' ? 'calc(33.33%)' : 'calc(66.66%)',
                width: 'calc(33.33% - 4px)'
              }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
            
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRole(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm font-bold z-10 transition-colors ${
                    role === tab.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {/* ═══ STUDENT LOGIN FORM ═══ */}
            {role === 'student' && (
              <motion.form
                key="student"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
                onSubmit={handleStudentLogin}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input 
                      type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full bg-background dark:bg-zinc-900/50 border border-border rounded-xl pl-10 pr-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      required 
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center pr-1">
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-1">Password</label>
                    <Link href="#" className="text-xs text-primary hover:underline font-semibold">Forgot?</Link>
                  </div>
                  <div className="relative">
                    <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input 
                      type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-background dark:bg-zinc-900/50 border border-border rounded-xl pl-10 pr-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      required minLength={6}
                    />
                  </div>
                </div>

                <SubmitButton loading={loading} label="Sign In" />
              </motion.form>
            )}

            {/* ═══ FACULTY OTP LOGIN ═══ */}
            {role === 'faculty' && (
              <motion.div
                key="faculty"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
              >
                {!otpSent ? (
                  // Step 1: Enter email and request OTP
                  <div className="space-y-4">
                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center">
                      <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
                        🔐 Faculty Access Code will be sent only to admin-verified emails
                      </p>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-1">Faculty Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input 
                          type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                          placeholder="faculty@university.edu"
                          className="w-full bg-background dark:bg-zinc-900/50 border border-border rounded-xl pl-10 pr-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                          required 
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-1">Password</label>
                      <div className="relative">
                        <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input 
                          type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full bg-background dark:bg-zinc-900/50 border border-border rounded-xl pl-10 pr-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                          required 
                        />
                      </div>
                    </div>
                    
                    <button
                      type="button"
                      onClick={handleRequestOTP}
                      disabled={otpSending}
                      className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100 shadow-xl shadow-blue-500/20"
                    >
                      {otpSending ? (
                        <span className="flex items-center gap-2">
                          <Loader2 className="w-4 h-4 animate-spin" /> Sending Code...
                        </span>
                      ) : (
                        <><Send className="w-4 h-4" /> Get Faculty Access Code</>
                      )}
                    </button>
                  </div>
                ) : (
                  // Step 2: Enter OTP
                  <form onSubmit={handleFacultyOTPLogin} className="space-y-4">
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="p-3 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center gap-2 justify-center"
                    >
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <p className="text-xs font-medium text-green-700 dark:text-green-400">
                        OTP sent to {email}
                      </p>
                    </motion.div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center pr-1">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-1 flex items-center gap-1">
                          Faculty Access Code <ShieldAlert className="w-3 h-3 text-primary" />
                        </label>
                        <button type="button" onClick={() => alert('The access code was just sent to your email. Please check your inbox.')} className="text-xs text-primary hover:underline font-semibold">How to get?</button>
                      </div>
                      <div className="relative">
                        <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <input 
                          type="text" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                          placeholder="e.g. 123456"
                          className="w-full bg-background dark:bg-zinc-900/50 border border-border rounded-xl pl-10 pr-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-center tracking-[0.5em] font-bold text-lg"
                          required maxLength={6}
                          autoFocus
                        />
                      </div>
                    </div>
                    
                    <SubmitButton loading={loading} label="Verify & Login" />
                    
                    <div className="flex justify-between items-center pt-1">
                      <button type="button" onClick={() => { setOtpSent(false); setOtp(''); setError(''); setSuccess(''); }}
                        className="text-xs text-muted-foreground hover:text-foreground font-medium transition-colors">
                        ← Change Email
                      </button>
                      <button type="button" onClick={handleRequestOTP} disabled={otpSending}
                        className="text-xs text-primary hover:underline font-bold">
                        {otpSending ? 'Sending...' : 'Resend Code'}
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            )}

            {/* ═══ ADMIN LOGIN ═══ */}
            {role === 'admin' && (
              <motion.form
                key="admin"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
                onSubmit={handleAdminLogin}
                className="space-y-4"
              >
                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-center">
                  <p className="text-xs font-medium text-purple-700 dark:text-purple-400">
                    🛡️ Authorized administrators only
                  </p>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-1">Admin Email</label>
                  <div className="relative">
                    <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input 
                      type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@cloudlearn.com"
                      className="w-full bg-background dark:bg-zinc-900/50 border border-border rounded-xl pl-10 pr-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      required 
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-1">Admin Password</label>
                  <div className="relative">
                    <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <input 
                      type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-background dark:bg-zinc-900/50 border border-border rounded-xl pl-10 pr-4 py-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <button 
                  type="submit" disabled={loading}
                  className="w-full h-12 bg-gradient-to-r from-purple-600 to-violet-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100 shadow-xl shadow-purple-500/20"
                >
                  {loading ? (
                    <span className="flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Authenticating...</span>
                  ) : (
                    <>Admin Login <ArrowRight className="w-5 h-5" /></>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Error / Success Messages */}
          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="p-3 mt-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-600 dark:text-red-400 text-sm font-medium text-center"
              >
                {error}
              </motion.div>
            )}
            {success && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="p-3 mt-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-600 dark:text-green-400 text-sm font-medium text-center"
              >
                {success}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Google Login (student only) */}
          {role === 'student' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              <div className="flex items-center gap-3 py-6 relative z-10">
                <div className="flex-1 h-px bg-border" />
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Or continue with</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              <button
                type="button"
                onClick={() => signIn('google', { callbackUrl: '/dashboard/student' })}
                className="w-full h-12 bg-background border border-border hover:bg-secondary rounded-xl flex items-center justify-center gap-3 text-sm font-bold text-foreground transition-all hover:-translate-y-0.5 shadow-sm relative z-10"
              >
                <GoogleIcon />
                Google
              </button>
            </motion.div>
          )}

          <p className="text-center text-sm font-medium text-muted-foreground mt-8 relative z-10">
            {role === 'admin' ? (
              <span className="text-xs text-muted-foreground/60">Admin access is restricted</span>
            ) : (
              <>
                New to CloudLearn?{' '}
                <Link href="/register" className="text-primary hover:underline font-bold">
                  Create an account
                </Link>
              </>
            )}
          </p>

        </motion.div>
      </motion.div>
    </div>
  );
}

// ─── Shared Submit Button ─────────────────────────────────────────────────────
function SubmitButton({ loading, label }: { loading: boolean; label: string }) {
  return (
    <div className="pt-2">
      <button 
        type="submit" disabled={loading}
        className="w-full h-12 bg-foreground text-background hover:bg-foreground/90 font-bold rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100 shadow-xl shadow-foreground/10 z-10 relative"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" /> Authenticating...
          </span>
        ) : (
          <>{label} <ArrowRight className="w-5 h-5 ml-1" /></>
        )}
      </button>
    </div>
  );
}
