'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/utils/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function InputPage() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [gender, setGender] = useState('MALE');
  const [birthTime, setBirthTime] = useState('');
  const [timeUnknown, setTimeUnknown] = useState(false);
  const [birthPlace, setBirthPlace] = useState('');
  const [syncing, setSyncing] = useState(false);

  // Load existing inputs if available
  useEffect(() => {
    const saved = localStorage.getItem('saju_input');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setName(parsed.name || '');
        setBirthDate(parsed.birthDate || '');
        setGender(parsed.gender || 'MALE');
        setBirthTime(parsed.birthTime || '');
        setTimeUnknown(!!parsed.timeUnknown);
        setBirthPlace(parsed.birthPlace || '');
      } catch (e) {
        console.error('Failed to parse saved Saju inputs', e);
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      alert('Please enter your full name.');
      return;
    }
    if (!birthDate) {
      alert('Please enter your date of birth.');
      return;
    }
    if (!timeUnknown && !birthTime) {
      alert('Please enter your time of birth, or check "UNKNOWN".');
      return;
    }

    const payload = {
      name,
      birthDate,
      gender,
      birthTime: timeUnknown ? '00:00' : birthTime,
      timeUnknown,
      birthPlace: birthPlace || 'Seoul, South Korea',
    };

    // Save locally
    localStorage.setItem('saju_input', JSON.stringify(payload));

    // Save to Firestore if user is authenticated
    const currentUser = auth.currentUser;
    if (currentUser) {
      setSyncing(true);
      try {
        await addDoc(collection(db, 'users', currentUser.uid, 'profiles'), {
          ...payload,
          createdAt: serverTimestamp(),
        });
      } catch (e) {
        console.error('Failed to save Saju profile to Firebase', e);
        // Silently continue so the user still gets their chart computed locally
      } finally {
        setSyncing(false);
      }
    }

    router.push('/chart');
  };

  return (
    <main className="min-h-[calc(100vh-4rem)] pt-8 pb-16 px-margin-mobile flex flex-col items-center justify-center">
      <div className="w-full max-w-container-max flex flex-col md:flex-row gap-stack-lg items-center">
        
        {/* Left Side: Context/Visual */}
        <div className="w-full md:w-1/2 flex flex-col justify-center space-y-stack-md">
          <div className="space-y-stack-sm">
            <h1 className="font-headline-lg text-headline-lg text-on-background md:text-display-lg md:font-display-lg leading-tight">
              Enter Your Origin
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant/80 max-w-md">
              Precise data ensures a more accurate celestial mapping. Your pillars are determined by the exact alignment of the universe at your arrival.
            </p>
          </div>
          {/* Decorative Graphic */}
          <div className="hidden md:block relative h-64 w-64">
            <div className="absolute inset-0 border border-secondary/20 rounded-full animate-[spin_20s_linear_infinite]"></div>
            <div className="absolute inset-4 border border-tertiary/10 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary text-6xl opacity-40">auto_awesome</span>
            </div>
          </div>
        </div>

        {/* Right Side: Form Container */}
        <div className="w-full md:w-1/2">
          <div className="glass-panel p-8 rounded-xl space-y-stack-md">
            {/* Form Fields */}
            <form className="space-y-stack-md" onSubmit={handleSubmit}>
              {/* Full Name */}
              <div className="space-y-base">
                <label className="font-label-sm text-label-sm text-on-surface-variant block uppercase font-bold">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-transparent border-0 border-b border-outline py-3 text-body-lg font-body-lg text-on-surface placeholder:text-on-surface-variant/30 focus:ring-0 input-focus-glow transition-all"
                  placeholder="e.g. Julian Vane"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter">
                {/* Date of Birth */}
                <div className="space-y-base">
                  <label className="font-label-sm text-label-sm text-on-surface-variant block uppercase font-bold">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    required
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full bg-transparent border-0 border-b border-outline py-3 text-body-lg font-body-lg text-on-surface focus:ring-0 input-focus-glow transition-all [color-scheme:dark]"
                  />
                </div>

                {/* Gender Selection */}
                <div className="space-y-base">
                  <label className="font-label-sm text-label-sm text-on-surface-variant block uppercase font-bold">
                    Gender
                  </label>
                  <div className="flex border border-outline rounded-lg p-1 bg-surface-container-lowest/50 h-[50px]">
                    <button
                      type="button"
                      onClick={() => setGender('MALE')}
                      className={`flex-1 rounded font-label-sm text-label-sm transition-all font-bold ${
                        gender === 'MALE'
                          ? 'bg-secondary text-on-secondary-container'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      MALE
                    </button>
                    <button
                      type="button"
                      onClick={() => setGender('FEMALE')}
                      className={`flex-1 rounded font-label-sm text-label-sm transition-all font-bold ${
                        gender === 'FEMALE'
                          ? 'bg-secondary text-on-secondary-container'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      FEMALE
                    </button>
                  </div>
                </div>
              </div>

              {/* Time of Birth */}
              <div className="space-y-base">
                <div className="flex justify-between items-center">
                  <label className="font-label-sm text-label-sm text-on-surface-variant block uppercase font-bold">
                    Time of Birth
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={timeUnknown}
                      onChange={(e) => setTimeUnknown(e.target.checked)}
                      className="rounded border-outline bg-transparent text-secondary focus:ring-offset-background"
                      id="time-unknown"
                    />
                    <span className="font-label-sm text-label-sm text-on-surface-variant font-bold">UNKNOWN</span>
                  </label>
                </div>
                <input
                  type="time"
                  disabled={timeUnknown}
                  value={timeUnknown ? '' : birthTime}
                  onChange={(e) => setBirthTime(e.target.value)}
                  style={{ opacity: timeUnknown ? 0.3 : 1 }}
                  className="w-full bg-transparent border-0 border-b border-outline py-3 text-body-lg font-body-lg text-on-surface focus:ring-0 input-focus-glow transition-all [color-scheme:dark]"
                  id="birth-time"
                />
              </div>

              {/* Place of Birth */}
              <div className="space-y-base">
                <label className="font-label-sm text-label-sm text-on-surface-variant block uppercase font-bold">
                  Place of Birth
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-0 top-1/2 -translate-y-1/2 text-on-surface-variant/60 text-xl">
                    location_on
                  </span>
                  <input
                    type="text"
                    value={birthPlace}
                    onChange={(e) => setBirthPlace(e.target.value)}
                    className="w-full bg-transparent border-0 border-b border-outline pl-8 py-3 text-body-lg font-body-lg text-on-surface placeholder:text-on-surface-variant/30 focus:ring-0 input-focus-glow transition-all"
                    placeholder="Search City or Country"
                  />
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-stack-sm">
                <button
                  type="submit"
                  disabled={syncing}
                  className="w-full py-5 bg-secondary text-on-secondary-container font-label-sm text-label-sm uppercase tracking-widest hover:bg-secondary-fixed transition-all active:scale-95 flex items-center justify-center gap-3 font-bold cursor-pointer disabled:opacity-50"
                >
                  {syncing ? 'Syncing with Cosmos...' : 'Calculate My Chart'}
                  <span className="material-symbols-outlined text-xl">north_east</span>
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </main>
  );
}
