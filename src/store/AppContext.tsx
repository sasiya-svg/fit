import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from 'firebase/auth';
import { format } from 'date-fns';
import { auth, firebaseEnabled } from '../config/firebase';
import { createDemoData } from '../data/demoData';
import { loadPrincipalData, saveProfile, saveRecord } from '../services/dataService';
import type { AppData, Appointment, BodyMeasurement, NutritionLog, TaskCompletion, VitalReading, Workout, SleepEntry, GroomingEntry, SkinEntry } from '../types/models';

type CollectionKey = 'measurements' | 'vitals' | 'nutrition' | 'workouts' | 'sleep' | 'appointments' | 'grooming' | 'skin';
type RecordFor<K extends CollectionKey> = AppData[K][number];
interface AppContextValue {
  data: AppData; mode: 'demo' | 'production'; user: User | null; loading: boolean; error?: string; today: string;
  addRecord: <K extends CollectionKey>(collection: K, record: RecordFor<K>) => Promise<void>;
  setTaskStatus: (taskId: string, status: TaskCompletion['status'], note?: string) => Promise<void>;
  rescheduleTask: (taskId: string, time: string) => Promise<void>;
  updateProfile: (profile: AppData['profile']) => Promise<void>;
  revokeSpecialist: (specialistId: string) => Promise<void>;
  clearDemoData: () => void; resetDemoData: () => void;
  login: (email: string, password: string) => Promise<void>; logout: () => Promise<void>;
}

const fallback = createDemoData();
const AppContext = createContext<AppContextValue | undefined>(undefined);

const emptyFromProfile = (profile: AppData['profile']): AppData => ({ ...createDemoData(), profile, measurements: [], vitals: [], labs: [], nutrition: [], workouts: [], sleep: [], tasks: [], completions: [], appointments: [], grooming: [], skin: [], wardrobe: [], events: [], specialists: [], media: [], notifications: [], goals: [], audit: [] });

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(fallback);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(firebaseEnabled);
  const [error, setError] = useState<string>();
  const today = format(new Date(), 'yyyy-MM-dd');

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser); setError(undefined);
      if (!nextUser) { setLoading(false); return; }
      try {
        const loaded = await loadPrincipalData(nextUser.uid);
        const firstRun = !loaded.profile;
        const profile = loaded.profile || { ...fallback.profile, id: nextUser.uid, displayName: nextUser.displayName || 'Principal' };
        const templates = firstRun ? fallback.tasks.map((task) => ({ ...task, id: crypto.randomUUID(), principalId: nextUser.uid })) : (loaded.tasks || []);
        const goals = firstRun ? fallback.goals.map((goal) => ({ ...goal, id: crypto.randomUUID(), principalId: nextUser.uid })) : (loaded.goals || []);
        setData({ ...emptyFromProfile(profile), ...loaded, profile, tasks: templates, goals } as AppData);
        if (firstRun) {
          await saveProfile(profile);
          await Promise.all([...templates.map((task) => saveRecord(nextUser.uid, 'tasks', task)), ...goals.map((goal) => saveRecord(nextUser.uid, 'goals', goal))]);
        }
      } catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not load private records.'); }
      finally { setLoading(false); }
    });
  }, []);

  const addRecord = useCallback(async <K extends CollectionKey>(collection: K, record: RecordFor<K>) => {
    setData((current) => ({ ...current, [collection]: [...current[collection], record] }));
    if (firebaseEnabled) await saveRecord(data.profile.id, collection, record);
  }, [data.profile.id]);

  const setTaskStatus = useCallback(async (taskId: string, status: TaskCompletion['status'], note?: string) => {
    const previous = data.completions.find((item) => item.taskId === taskId && item.date === today);
    const completion: TaskCompletion = { id: previous?.id || crypto.randomUUID(), principalId: data.profile.id, taskId, date: today, status, completedAt: status === 'completed' ? new Date().toISOString() : undefined, skipReason: status === 'skipped' ? note : undefined, notes: status !== 'skipped' ? note : undefined };
    setData((current) => ({ ...current, completions: [...current.completions.filter((item) => !(item.taskId === taskId && item.date === today)), completion] }));
    if (firebaseEnabled) await saveRecord(data.profile.id, 'completions', completion);
  }, [data.completions, data.profile.id, today]);

  const rescheduleTask = useCallback(async (taskId: string, time: string) => {
    const source = data.tasks.find((task) => task.id === taskId);
    if (!source) return;
    const moved = { ...source, id: crypto.randomUUID(), time, recurrence: { type: 'once' as const, date: today }, startDate: today };
    setData((current) => ({ ...current, tasks: [...current.tasks, moved] }));
    await setTaskStatus(taskId, 'skipped', `Rescheduled to ${time}`);
    if (firebaseEnabled) await saveRecord(data.profile.id, 'tasks', moved);
  }, [data.profile.id, data.tasks, setTaskStatus, today]);

  const updateProfile = useCallback(async (profile: AppData['profile']) => {
    setData((current) => ({ ...current, profile }));
    if (firebaseEnabled) await saveProfile(profile);
  }, []);

  const revokeSpecialist = useCallback(async (specialistId: string) => {
    const specialist = data.specialists.find((item) => item.id === specialistId);
    if (!specialist) return;
    const revoked = { ...specialist, active: false };
    setData((current) => ({ ...current, specialists: current.specialists.map((item) => item.id === specialistId ? revoked : item) }));
    if (firebaseEnabled) await saveRecord(data.profile.id, 'specialists', revoked);
  }, [data.profile.id, data.specialists]);

  const value = useMemo<AppContextValue>(() => ({
    data, mode: firebaseEnabled ? 'production' : 'demo', user, loading, error, today, addRecord, setTaskStatus, rescheduleTask, updateProfile, revokeSpecialist,
    clearDemoData: () => setData({ ...createDemoData(), measurements: [], vitals: [], labs: [], nutrition: [], workouts: [], sleep: [], completions: [], appointments: [], grooming: [], skin: [], wardrobe: [], events: [], specialists: [], media: [], notifications: [], goals: [], audit: [] }),
    resetDemoData: () => setData(createDemoData()),
    login: async (email, password) => { if (!auth) return; setLoading(true); await signInWithEmailAndPassword(auth, email, password); },
    logout: async () => { if (auth) await signOut(auth); }
  }), [addRecord, data, error, loading, rescheduleTask, revokeSpecialist, setTaskStatus, today, updateProfile, user]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => { const value = useContext(AppContext); if (!value) throw new Error('useApp must be used inside AppProvider'); return value; };

export const makeMeasurement = (principalId: string, value: Omit<BodyMeasurement, 'id' | 'principalId'>): BodyMeasurement => ({ ...value, id: crypto.randomUUID(), principalId });
export const makeVital = (principalId: string, value: Omit<VitalReading, 'id' | 'principalId'>): VitalReading => ({ ...value, id: crypto.randomUUID(), principalId });
export const makeNutrition = (principalId: string, value: Omit<NutritionLog, 'id' | 'principalId'>): NutritionLog => ({ ...value, id: crypto.randomUUID(), principalId });
export const makeWorkout = (principalId: string, value: Omit<Workout, 'id' | 'principalId'>): Workout => ({ ...value, id: crypto.randomUUID(), principalId });
export const makeSleep = (principalId: string, value: Omit<SleepEntry, 'id' | 'principalId'>): SleepEntry => ({ ...value, id: crypto.randomUUID(), principalId });
export const makeAppointment = (principalId: string, value: Omit<Appointment, 'id' | 'principalId'>): Appointment => ({ ...value, id: crypto.randomUUID(), principalId });
export const makeGrooming = (principalId: string, value: Omit<GroomingEntry, 'id' | 'principalId'>): GroomingEntry => ({ ...value, id: crypto.randomUUID(), principalId });
export const makeSkin = (principalId: string, value: Omit<SkinEntry, 'id' | 'principalId'>): SkinEntry => ({ ...value, id: crypto.randomUUID(), principalId });
