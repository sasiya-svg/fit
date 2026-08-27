import { lazy, Suspense, useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { LockKeyhole, WifiOff } from 'lucide-react';
import { AppShell } from './components/AppShell';
import { Login } from './components/Login';
import { QuickAdd } from './components/QuickAdd';
import { useApp } from './store/AppContext';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Today = lazy(() => import('./pages/Today'));
const Body = lazy(() => import('./pages/Body'));
const Nutrition = lazy(() => import('./pages/Nutrition'));
const Training = lazy(() => import('./pages/Training'));
const Recovery = lazy(() => import('./pages/Recovery'));
const Health = lazy(() => import('./pages/Health'));
const Skin = lazy(() => import('./pages/Skin'));
const Grooming = lazy(() => import('./pages/Grooming'));
const HairBeard = lazy(() => import('./pages/HairBeard'));
const Dental = lazy(() => import('./pages/Dental'));
const Wardrobe = lazy(() => import('./pages/Wardrobe'));
const PublicImage = lazy(() => import('./pages/PublicImage'));
const Calendar = lazy(() => import('./pages/Calendar'));
const Progress = lazy(() => import('./pages/Progress'));
const Reports = lazy(() => import('./pages/Reports'));
const Specialists = lazy(() => import('./pages/Specialists'));
const Settings = lazy(() => import('./pages/Settings'));

function PageLoader(){return <div className="grid min-h-[60vh] place-items-center"><div className="text-center"><span className="mx-auto block h-8 w-8 animate-spin rounded-full border-2 border-forest/20 border-t-forest"/><p className="mt-3 text-xs font-semibold text-ink/40">Opening module…</p></div></div>}
export default function App(){const{mode,user,loading,data}=useApp();const[quick,setQuick]=useState(false);const[online,setOnline]=useState(navigator.onLine);const[locked,setLocked]=useState(false);useEffect(()=>{const yes=()=>setOnline(true),no=()=>setOnline(false);addEventListener('online',yes);addEventListener('offline',no);return()=>{removeEventListener('online',yes);removeEventListener('offline',no)}},[]);useEffect(()=>{if(!data.profile.privacy.blurOnResume)return;const handler=()=>{if(document.hidden)setLocked(true)};document.addEventListener('visibilitychange',handler);return()=>document.removeEventListener('visibilitychange',handler)},[data.profile.privacy.blurOnResume]);if(loading)return <PageLoader/>;if(mode==='production'&&!user)return <Login/>;return <AppShell onQuickAdd={()=>setQuick(true)}>{!online&&<div className="mb-5 flex items-center gap-2 rounded-xl bg-amber-50 p-3 text-xs font-medium text-amber-900"><WifiOff size={16}/>You are offline. Existing demo views remain available; production writes will resume when connected.</div>}<Suspense fallback={<PageLoader/>}><Routes><Route path="/" element={<Dashboard/>}/><Route path="/today" element={<Today/>}/><Route path="/body" element={<Body/>}/><Route path="/nutrition" element={<Nutrition/>}/><Route path="/training" element={<Training/>}/><Route path="/recovery" element={<Recovery/>}/><Route path="/health" element={<Health/>}/><Route path="/skin" element={<Skin/>}/><Route path="/grooming" element={<Grooming/>}/><Route path="/hair-beard" element={<HairBeard/>}/><Route path="/dental" element={<Dental/>}/><Route path="/wardrobe" element={<Wardrobe/>}/><Route path="/public-image" element={<PublicImage/>}/><Route path="/calendar" element={<Calendar/>}/><Route path="/progress" element={<Progress/>}/><Route path="/reports" element={<Reports/>}/><Route path="/specialists" element={<Specialists/>}/><Route path="/settings" element={<Settings/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></Suspense><QuickAdd open={quick} onClose={()=>setQuick(false)}/>{locked&&<div className="fixed inset-0 z-[100] grid place-items-center bg-ink/75 p-5 backdrop-blur-2xl"><section className="max-w-sm text-center text-white"><span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-white/10"><LockKeyhole size={28}/></span><h2 className="mt-5 font-display text-3xl font-bold">Private view protected</h2><p className="mt-3 text-sm leading-6 text-white/60">Sensitive dashboard values were hidden when the app left the foreground.</p><button className="btn mt-6 bg-white text-ink" onClick={()=>setLocked(false)}>Return to workspace</button></section></div>}</AppShell>}
