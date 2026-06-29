import {
  collection, addDoc, updateDoc, deleteDoc, doc,
  getDocs, query, orderBy, serverTimestamp,
} from 'firebase/firestore';
import { db } from './config';

const expensesRef = (userId) => collection(db, 'users', userId, 'expenses');

export const addExpense = async (userId, data) => {
  const ref = await addDoc(expensesRef(userId), {
    ...data,
    userId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
};

export const updateExpense = async (userId, expenseId, data) => {
  const ref = doc(db, 'users', userId, 'expenses', expenseId);
  await updateDoc(ref, { ...data, updatedAt: serverTimestamp() });
};

export const deleteExpense = async (userId, expenseId) => {
  const ref = doc(db, 'users', userId, 'expenses', expenseId);
  await deleteDoc(ref);
};

export const getAllExpenses = async (userId) => {
  const q = query(expensesRef(userId), orderBy('date', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};
