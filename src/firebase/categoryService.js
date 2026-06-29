import { collection, addDoc, getDocs, serverTimestamp } from 'firebase/firestore';
import { db } from './config';

const customCatsRef = (userId) => collection(db, 'users', userId, 'customCategories');

export const getCustomCategories = async (userId) => {
  const snapshot = await getDocs(customCatsRef(userId));
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const addCustomCategory = async (userId, { mainCategory, name, type }) => {
  const ref = await addDoc(customCatsRef(userId), {
    mainCategory,
    name,
    type,
    userId,
    createdAt: serverTimestamp(),
  });
  return { id: ref.id, mainCategory, name, type };
};
