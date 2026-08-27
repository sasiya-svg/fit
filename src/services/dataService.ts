import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, setDoc } from 'firebase/firestore';
import { deleteObject, getBlob, ref, uploadBytes } from 'firebase/storage';
import { db, storage } from '../config/firebase';
import type { AppData, MediaRecord, PrincipalProfile } from '../types/models';

const collectionNames: (keyof Pick<AppData, 'measurements' | 'vitals' | 'labs' | 'nutrition' | 'workouts' | 'sleep' | 'tasks' | 'completions' | 'appointments' | 'grooming' | 'skin' | 'wardrobe' | 'events' | 'specialists' | 'media' | 'notifications' | 'goals' | 'audit'>)[] = ['measurements', 'vitals', 'labs', 'nutrition', 'workouts', 'sleep', 'tasks', 'completions', 'appointments', 'grooming', 'skin', 'wardrobe', 'events', 'specialists', 'media', 'notifications', 'goals', 'audit'];

export async function loadPrincipalData(principalId: string): Promise<Partial<AppData>> {
  if (!db) throw new Error('Firebase is not configured');
  const profileSnapshot = await getDoc(doc(db, 'principals', principalId, 'profile', 'main'));
  const result: Partial<AppData> = {};
  if (profileSnapshot.exists()) result.profile = profileSnapshot.data() as PrincipalProfile;
  await Promise.all(collectionNames.map(async (name) => {
    const snapshot = await getDocs(collection(db!, 'principals', principalId, name));
    (result as Record<string, unknown>)[name] = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
  }));
  return result;
}

export async function saveRecord<T extends { id: string; principalId: string }>(principalId: string, collectionName: string, value: T) {
  if (!db) throw new Error('Firebase is not configured');
  await setDoc(doc(db, 'principals', principalId, collectionName, value.id), value, { merge: true });
}

export async function addAudit(principalId: string, value: Omit<AppData['audit'][number], 'id'>) {
  if (!db) return;
  await addDoc(collection(db, 'principals', principalId, 'audit'), value);
}

export async function removeRecord(principalId: string, collectionName: string, recordId: string) {
  if (!db) throw new Error('Firebase is not configured');
  await deleteDoc(doc(db, 'principals', principalId, collectionName, recordId));
}

export async function saveProfile(profile: PrincipalProfile) {
  if (!db) throw new Error('Firebase is not configured');
  await setDoc(doc(db, 'principals', profile.id, 'profile', 'main'), profile, { merge: true });
}

export async function uploadPrivateMedia(principalId: string, file: File, meta: Omit<MediaRecord, 'id' | 'storagePath' | 'principalId'>): Promise<MediaRecord> {
  if (!storage || !db) throw new Error('Private media storage is not configured');
  if (!file.type.startsWith('image/') && file.type !== 'application/pdf') throw new Error('Only supported images and PDF documents are accepted');
  if (file.size > 15 * 1024 * 1024) throw new Error('File must be 15 MB or smaller');
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const mediaId = crypto.randomUUID();
  const storagePath = `principals/${principalId}/private/${mediaId}/${safeName}`;
  await uploadBytes(ref(storage, storagePath), file, { contentType: file.type, customMetadata: { principalId } });
  const record: MediaRecord = { ...meta, id: mediaId, principalId, storagePath };
  await saveRecord(principalId, 'media', record);
  return record;
}

export async function fetchPrivateMedia(storagePath: string): Promise<string> {
  if (!storage) throw new Error('Private media storage is not configured');
  const blob = await getBlob(ref(storage, storagePath), 15 * 1024 * 1024);
  return URL.createObjectURL(blob);
}

export async function deletePrivateMedia(principalId: string, record: MediaRecord) {
  if (!storage) throw new Error('Private media storage is not configured');
  await deleteObject(ref(storage, record.storagePath));
  await removeRecord(principalId, 'media', record.id);
}
