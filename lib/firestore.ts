import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "./firebase";
import type { Client, Expense, Income, IncomeType } from "./types";

const clientsCol = collection(db, "clients");
const incomeCol = collection(db, "income");
const expensesCol = collection(db, "expenses");

// ---------- Clients ----------

export async function getClients(): Promise<Client[]> {
  const snap = await getDocs(query(clientsCol, orderBy("name")));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Client);
}

export async function addClient(data: Omit<Client, "id" | "createdAt">) {
  await addDoc(clientsCol, { ...data, createdAt: new Date().toISOString() });
}

export async function updateClient(id: string, data: Partial<Omit<Client, "id">>) {
  await updateDoc(doc(db, "clients", id), data);
}

export async function deleteClient(id: string) {
  await deleteDoc(doc(db, "clients", id));
}

// ---------- Income ----------

export async function getAllIncome(): Promise<Income[]> {
  const snap = await getDocs(query(incomeCol, orderBy("date", "desc")));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Income);
}

export async function getIncomeByType(type: IncomeType): Promise<Income[]> {
  const snap = await getDocs(
    query(incomeCol, where("type", "==", type), orderBy("date", "desc"))
  );
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Income);
}

export async function getIncomeByMonth(monthRef: string): Promise<Income[]> {
  const snap = await getDocs(query(incomeCol, where("monthRef", "==", monthRef)));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Income);
}

export async function addIncome(data: Omit<Income, "id" | "createdAt">) {
  await addDoc(incomeCol, { ...data, createdAt: new Date().toISOString() });
}

export async function deleteIncome(id: string) {
  await deleteDoc(doc(db, "income", id));
}

// ---------- Expenses ----------

export async function getAllExpenses(): Promise<Expense[]> {
  const snap = await getDocs(query(expensesCol, orderBy("date", "desc")));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Expense);
}

export async function addExpense(data: Omit<Expense, "id" | "createdAt">) {
  await addDoc(expensesCol, { ...data, createdAt: new Date().toISOString() });
}

export async function deleteExpense(id: string) {
  await deleteDoc(doc(db, "expenses", id));
}
