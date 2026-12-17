import axios from 'axios';
import type { Note, CreateNotePayload } from '@/types/note';
const BASE_URL = 'https://notehub-public.goit.study/api/notes';
const token = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;
const api = axios.create({
  baseURL: BASE_URL,
  headers: { Authorization: `Bearer ${token}` },
});
export async function fetchNotes(search = ''): Promise<Note[]> {
  const { data } = await api.get('', { params: { search } });
  return Array.isArray(data) ? data : (data?.notes ?? []);
}
export async function createNote(payload: CreateNotePayload): Promise<Note> {
  const { data } = await api.post('', payload);
  return data;
}
export async function deleteNote(id: string): Promise<void> {
  await api.delete(`/${id}`);
}
export async function fetchNoteById(id: string): Promise<Note> {
  const { data } = await api.get(`/${id}`);
  return data;
}
