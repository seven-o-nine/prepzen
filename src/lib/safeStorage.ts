import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from './firebase';

export function safeLocalGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

export function safeLocalSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota/private mode errors
  }
}

export async function loadUserDoc<T>(uid: string | null, path: string, fallback: T): Promise<T> {
  const localKey = `prepzen_${uid || 'guest'}_${path}`;
  if (!uid) return safeLocalGet(localKey, fallback);
  try {
    const snap = await getDoc(doc(db, 'users', uid, ...path.split('/')));
    if (snap.exists()) {
      const merged = { ...fallback, ...(snap.data() as Partial<T>) };
      safeLocalSet(localKey, merged);
      return merged;
    }
    return safeLocalGet(localKey, fallback);
  } catch {
    return safeLocalGet(localKey, fallback);
  }
}

export async function saveUserDoc<T extends Record<string, unknown>>(uid: string | null, path: string, data: T): Promise<void> {
  const localKey = `prepzen_${uid || 'guest'}_${path}`;
  safeLocalSet(localKey, data);
  if (!uid) return;
  try {
    await setDoc(doc(db, 'users', uid, ...path.split('/')), data, { merge: true });
  } catch {
    // Offline fallback already saved to localStorage
  }
}
