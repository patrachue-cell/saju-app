'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { auth } from '@/utils/firebase';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  
  const [user, setUser] = useState<User | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setDropdownOpen(false);
      router.push('/');
    } catch (e) {
      console.error('Logout failed', e);
    }
  };

  const navItems = [
    { label: 'Home', path: '/', icon: 'auto_awesome' },
    { label: 'Input', path: '/input', icon: 'architecture' },
    { label: 'Chart', path: '/chart', icon: 'bar_chart' },
    { label: 'Insights', path: '/insights', icon: 'menu_book' },
  ];

  if (user) {
    navItems.push({ label: 'Profiles', path: '/profiles', icon: 'folder_open' });
  }

  return (
    <>
      {/* Header Bar */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-margin-desktop h-16 bg-surface/80 backdrop-blur-xl border-b border-outline/10">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-primary cursor-pointer md:hidden">menu</span>
          <Link href="/" className="font-headline-lg-mobile text-headline-lg-mobile tracking-tighter text-secondary font-bold hover:opacity-90">
            CELESTIAL ARCHITECT
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-1.5 font-label-sm text-label-sm transition-all hover:text-secondary ${
                  isActive ? 'text-secondary font-bold' : 'text-on-surface-variant/80'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Account Dropdown */}
        <div className="relative" ref={dropdownRef}>
          {user ? (
            <button 
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="w-9 h-9 rounded-full overflow-hidden border border-secondary/30 flex items-center justify-center bg-primary/20 hover:border-secondary transition-all cursor-pointer"
            >
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.displayName || 'User'} className="w-full h-full object-cover" />
              ) : (
                <span className="text-secondary font-bold text-sm">
                  {(user.displayName || user.email || 'U')[0].toUpperCase()}
                </span>
              )}
            </button>
          ) : (
            <Link 
              href="/login"
              className="px-4 py-2 rounded-full border border-outline/30 font-label-sm text-label-sm hover:border-secondary hover:text-secondary transition-all flex items-center gap-1.5 font-bold"
            >
              <span className="material-symbols-outlined text-[18px]">login</span>
              Login
            </Link>
          )}

          {dropdownOpen && user && (
            <div className="absolute right-0 mt-3 w-56 glass-panel rounded-xl border border-outline/10 p-2 shadow-2xl z-50 text-left">
              <div className="px-3 py-2.5 border-b border-outline/10 text-label-sm font-bold text-on-surface-variant max-w-full overflow-hidden text-ellipsis">
                Welcome, {user.displayName || 'Architect'}!
                <div className="text-[10px] font-normal text-on-surface-variant/50 mt-0.5 max-w-full overflow-hidden text-ellipsis">
                  {user.email}
                </div>
              </div>
              <Link
                href="/profiles"
                onClick={() => setDropdownOpen(false)}
                className="flex items-center gap-2 px-3 py-2 text-body-md text-on-surface hover:text-secondary rounded-lg transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">folder_open</span>
                My Saved Profiles
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2 text-body-md text-error hover:bg-error/10 rounded-lg transition-all text-left bg-transparent border-0 cursor-pointer font-bold"
              >
                <span className="material-symbols-outlined text-[18px]">logout</span>
                Log Out
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-margin-mobile pb-6 pt-2 bg-surface-container-lowest/90 backdrop-blur-md border-t border-outline/10 rounded-t-3xl md:hidden">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex flex-col items-center justify-center transition-all ${
                isActive ? 'text-secondary font-bold scale-105' : 'text-on-surface-variant/60 hover:text-secondary/80'
              }`}
            >
              <span className={`material-symbols-outlined ${isActive ? 'fill-1' : ''}`}>
                {item.icon}
              </span>
              <span className="font-label-sm text-[10px] mt-0.5">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
