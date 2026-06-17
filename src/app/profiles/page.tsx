'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth, db } from '@/utils/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { 
  collection, 
  getDocs, 
  deleteDoc, 
  doc, 
  query, 
  orderBy 
} from 'firebase/firestore';
import { calculateSaju, SajuResult } from '@/utils/saju';

interface SajuProfileDoc {
  id: string;
  name: string;
  birthDate: string;
  birthTime: string;
  gender: string;
  birthPlace: string;
  timeUnknown: boolean;
  createdAt: any;
}

export default function ProfilesPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [profiles, setProfiles] = useState<SajuProfileDoc[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push('/login');
      } else {
        setUser(currentUser);
        fetchProfiles(currentUser.uid);
      }
    });
    return () => unsubscribe();
  }, [router]);

  const fetchProfiles = async (uid: string) => {
    setLoading(true);
    try {
      const q = query(
        collection(db, 'users', uid, 'profiles'),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const loaded: SajuProfileDoc[] = [];
      querySnapshot.forEach((docSnap) => {
        loaded.push({
          id: docSnap.id,
          ...docSnap.data()
        } as SajuProfileDoc);
      });
      setProfiles(loaded);
    } catch (e) {
      console.error('Failed to load Saju profiles', e);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (profileId: string) => {
    if (!user || !confirm('Are you sure you want to delete this profile?')) return;
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'profiles', profileId));
      setProfiles(profiles.filter(p => p.id !== profileId));
    } catch (e) {
      console.error('Failed to delete Saju profile', e);
      alert('Delete failed. Please try again.');
    }
  };

  const handleLoad = (profile: SajuProfileDoc) => {
    const payload = {
      name: profile.name,
      birthDate: profile.birthDate,
      gender: profile.gender,
      birthTime: profile.birthTime,
      timeUnknown: profile.timeUnknown,
      birthPlace: profile.birthPlace,
    };
    localStorage.setItem('saju_input', JSON.stringify(payload));
    router.push('/chart');
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="text-secondary font-bold animate-pulse">
          Retrieving Saved Blueprints...
        </div>
      </div>
    );
  }

  return (
    <main className="pt-8 pb-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto min-h-screen relative">
      {/* Background Aura */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none z-0"></div>

      {/* Page Header */}
      <section className="mb-stack-lg flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 text-center sm:text-left relative z-10">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-primary mb-2 font-medium">
            Saved Blueprints
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Manage your Saju profiles for quick charting.
          </p>
        </div>
        <div>
          <button 
            onClick={() => router.push('/input')}
            className="px-6 py-3 bg-secondary text-on-secondary-container rounded-full font-label-sm text-label-sm uppercase tracking-widest hover:brightness-110 transition-all font-bold active:scale-95 flex items-center gap-2 mx-auto cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm font-bold">add</span>
            New Profile
          </button>
        </div>
      </section>

      {profiles.length === 0 ? (
        <section className="glass-panel p-12 rounded-xl text-center relative z-10 border border-outline/10">
          <span className="material-symbols-outlined text-outline text-6xl mb-4">folder_open</span>
          <h3 className="font-title-md text-title-md text-on-surface font-bold">No blueprints saved yet</h3>
          <p className="font-body-md text-body-md text-on-surface-variant/80 mt-2 max-w-md mx-auto">
            You can save your birth details and the charts of your family and friends to view their cosmic blueprint anytime.
          </p>
          <button 
            onClick={() => router.push('/input')}
            className="mt-6 px-8 py-3.5 border border-secondary text-secondary rounded-full font-label-sm text-label-sm uppercase tracking-widest hover:bg-secondary/10 transition-all font-bold active:scale-95 cursor-pointer"
          >
            Calculate Saju
          </button>
        </section>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter relative z-10">
          {profiles.map((profile) => {
            // Compute Saju summary for each card to show the pillars visual preview!
            const saju = calculateSaju(
              profile.name,
              profile.birthDate,
              profile.birthTime,
              profile.gender,
              profile.birthPlace,
              profile.timeUnknown
            );

            return (
              <div key={profile.id} className="glass-panel rounded-xl p-6 border border-outline/10 flex flex-col justify-between hover:bg-surface-container/30 transition-all">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-title-md text-title-md text-on-surface font-bold">
                        {profile.name}
                      </h4>
                      <span className="text-[10px] text-outline font-label-sm uppercase font-bold bg-surface-container-high border border-outline/10 px-2.5 py-0.5 rounded-full mt-1.5 inline-block">
                        {profile.gender}
                      </span>
                    </div>
                    <button 
                      onClick={() => handleDelete(profile.id)}
                      className="text-on-surface-variant/40 hover:text-error transition-all bg-transparent border-0 cursor-pointer"
                      title="Delete profile"
                    >
                      <span className="material-symbols-outlined text-[20px]">delete</span>
                    </button>
                  </div>

                  <div className="space-y-1.5 text-body-md text-on-surface-variant/80 border-b border-outline/10 pb-4 mb-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-outline font-medium">Born:</span>
                      <span>{profile.birthDate} ({profile.timeUnknown ? 'Unknown Time' : profile.birthTime})</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-outline font-medium">Place:</span>
                      <span className="max-w-[70%] overflow-hidden text-ellipsis whitespace-nowrap" title={profile.birthPlace}>
                        {profile.birthPlace}
                      </span>
                    </div>
                  </div>

                  {/* Saju Pillars Preview */}
                  <div className="grid grid-cols-4 gap-2 mb-6">
                    <div className="flex flex-col items-center p-1.5 bg-surface/40 rounded border border-outline/5">
                      <span className="text-[9px] text-outline uppercase font-bold">Hour</span>
                      <div className="font-bold text-sm mt-1" style={{ color: saju.hourPillar.color.includes('bg-') ? '' : saju.hourPillar.color }}>
                        {saju.hourPillar.stem}{saju.hourPillar.branch}
                      </div>
                    </div>
                    <div className="flex flex-col items-center p-1.5 bg-surface/40 rounded border border-outline/5 border-secondary/20">
                      <span className="text-[9px] text-secondary uppercase font-bold">Day (You)</span>
                      <div className="font-bold text-sm mt-1" style={{ color: saju.dayPillar.color.includes('bg-') ? '' : saju.dayPillar.color }}>
                        {saju.dayPillar.stem}{saju.dayPillar.branch}
                      </div>
                    </div>
                    <div className="flex flex-col items-center p-1.5 bg-surface/40 rounded border border-outline/5">
                      <span className="text-[9px] text-outline uppercase font-bold">Month</span>
                      <div className="font-bold text-sm mt-1" style={{ color: saju.monthPillar.color.includes('bg-') ? '' : saju.monthPillar.color }}>
                        {saju.monthPillar.stem}{saju.monthPillar.branch}
                      </div>
                    </div>
                    <div className="flex flex-col items-center p-1.5 bg-surface/40 rounded border border-outline/5">
                      <span className="text-[9px] text-outline uppercase font-bold">Year</span>
                      <div className="font-bold text-sm mt-1" style={{ color: saju.yearPillar.color.includes('bg-') ? '' : saju.yearPillar.color }}>
                        {saju.yearPillar.stem}{saju.yearPillar.branch}
                      </div>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => handleLoad(profile)}
                  className="w-full py-3 border border-secondary/40 text-secondary hover:bg-secondary hover:text-on-secondary-container rounded font-label-sm text-label-sm font-bold uppercase tracking-wider transition-all cursor-pointer active:scale-98"
                >
                  View Celestial Map
                </button>
              </div>
            );
          })}
        </section>
      )}
    </main>
  );
}
