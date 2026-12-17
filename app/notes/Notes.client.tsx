'use client';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api';
import NoteList from '@/components/NoteList/NoteList';
import NoteForm from '@/components/NoteForm/NoteForm';
export default function NotesClient() {
  const [search, setSearch] = useState('');
  const { data, isLoading, error } = useQuery({
    queryKey: ['notes', search],
    queryFn: () => fetchNotes(search),
  });
  if (isLoading) return <p>Loading, please wait...</p>;
  if (error) return <p>Could not fetch the list of notes. {(error as Error).message}</p>;
  const notes = Array.isArray(data) ? data : (data?.notes ?? []);
  return (
    <div>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" />
      <NoteForm />
      <NoteList notes={notes} />
    </div>
  );
}
