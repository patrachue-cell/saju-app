'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, googleProvider } from '@/utils/firebase';
import { 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';

export default function LoginPage() {
  const router = useRouter();
  
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      router.push('/');
    } catch (e: any) {
      console.error(e);
      setError(e.message || 'Failed to sign in with Google.');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isRegister) {
        if (!name.trim()) {
          setError('Name is required.');
          setLoading(false);
          return;
        }
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: name });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      router.push('/');
    } catch (e: any) {
      console.error(e);
      setError(e.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-margin-mobile">
      {/* Background Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-secondary/5 blur-[100px] pointer-events-none z-0"></div>

      <div className="glass-panel w-full max-w-md p-8 rounded-2xl relative z-10 border border-outline/10 shadow-2xl">
        <div className="text-center mb-8">
          <span className="material-symbols-outlined text-secondary text-5xl mb-2">auto_awesome</span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">
            {isRegister ? 'Create Cosmic Account' : 'Access Your Map'}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant/80 mt-2">
            {isRegister ? 'Join the guild of Celestial Architects' : 'Log in to view and sync your Saju profile'}
          </p>
        </div>

        {error && (
          <div className="bg-error/10 border border-error/20 text-error text-body-md p-3 rounded-lg mb-6 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleEmailAuth} className="space-y-4">
          {isRegister && (
            <div className="space-y-1">
              <label className="font-label-sm text-label-sm text-on-surface-variant block uppercase font-bold">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-outline py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/30 focus:ring-0 input-focus-glow transition-all"
                placeholder="Julian Vane"
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="font-label-sm text-label-sm text-on-surface-variant block uppercase font-bold">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-0 border-b border-outline py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/30 focus:ring-0 input-focus-glow transition-all"
              placeholder="name@domain.com"
            />
          </div>

          <div className="space-y-1">
            <label className="font-label-sm text-label-sm text-on-surface-variant block uppercase font-bold">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-0 border-b border-outline py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/30 focus:ring-0 input-focus-glow transition-all"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 py-4 bg-secondary text-on-secondary-container font-label-sm text-label-sm uppercase tracking-widest hover:brightness-110 transition-all active:scale-95 flex items-center justify-center font-bold disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Processing...' : isRegister ? 'Register' : 'Log In'}
          </button>
        </form>

        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-outline/10"></div>
          </div>
          <span className="relative px-3 bg-background text-outline text-label-sm uppercase">Or Connect With</span>
        </div>

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full py-4 border border-outline/20 rounded-lg text-on-surface font-label-sm text-label-sm uppercase hover:bg-white/5 transition-all flex items-center justify-center gap-3 font-bold disabled:opacity-50 cursor-pointer"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.48 15.02.75 12 .75c-4.93 0-9.11 2.82-11.12 6.94l3.78 2.93C5.52 7.27 8.5 5.04 12 5.04z"
            />
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.82-.07-1.61-.21-2.38H12v4.51h6.44c-.28 1.48-1.11 2.73-2.37 3.58l3.69 2.86c2.16-1.99 3.73-4.91 3.73-8.57z"
            />
            <path
              fill="#FBBC05"
              d="M5.55 14.82c-.25-.74-.39-1.54-.39-2.37s.14-1.63.39-2.37l-3.78-2.93C.66 9.17 0 10.74 0 12.45s.66 3.28 1.77 5.3l3.78-2.93z"
            />
            <path
              fill="#34A853"
              d="M12 23.25c3.24 0 5.97-1.07 7.96-2.91l-3.69-2.86c-1.02.68-2.33 1.09-3.96 1.09-3.5 0-6.48-2.23-7.54-5.58l-3.78 2.93c2.01 4.12 6.19 6.94 11.12 6.94z"
            />
          </svg>
          Google Account
        </button>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-secondary hover:underline font-label-sm text-label-sm font-bold uppercase tracking-wider bg-transparent border-0 cursor-pointer"
          >
            {isRegister ? 'Already have an account? Log In' : 'Need an account? Register'}
          </button>
        </div>
      </div>
    </main>
  );
}
