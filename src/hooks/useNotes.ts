import { useState, useEffect } from 'react';
import { Note, NoteRequest } from '../types/Note';
import { noteService } from '../services/noteService';

// Custom hook to manage notes state and operations
export const useNotes = () => {
  // State for storing all notes
  const [notes, setNotes] = useState<Note[]>([]);
  
  // Loading states for different operations
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingNoteId, setDeletingNoteId] = useState<number | null>(null);
  
  // Error state for user feedback
  const [error, setError] = useState<string | null>(null);

  // Function to fetch all notes from the backend
  const fetchNotes = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const fetchedNotes = await noteService.getAllNotes();
      setNotes(fetchedNotes);
    } catch (err) {
      console.error('Error fetching notes:', err);
      setError('Failed to load notes. Please check if the backend server is running.');
    } finally {
      setIsLoading(false);
    }
  };

  // Function to create a new note
  const createNote = async (noteData: NoteRequest) => {
    try {
      setIsSubmitting(true);
      setError(null);
      const newNote = await noteService.createNote(noteData);
      
      // Add the new note to the beginning of the list
      setNotes(prevNotes => [newNote, ...prevNotes]);
    } catch (err) {
      console.error('Error creating note:', err);
      setError('Failed to create note. Please try again.');
      throw err; // Re-throw to let the form handle it
    } finally {
      setIsSubmitting(false);
    }
  };

  // Function to update an existing note
  const updateNote = async (id: number, noteData: NoteRequest) => {
    try {
      setIsSubmitting(true);
      setError(null);
      const updatedNote = await noteService.updateNote(id, noteData);
      
      // Update the note in the list
      setNotes(prevNotes =>
        prevNotes.map(note => note.id === id ? updatedNote : note)
      );
    } catch (err) {
      console.error('Error updating note:', err);
      setError('Failed to update note. Please try again.');
      throw err; // Re-throw to let the form handle it
    } finally {
      setIsSubmitting(false);
    }
  };

  // Function to delete a note
  const deleteNote = async (id: number) => {
    try {
      setDeletingNoteId(id);
      setError(null);
      await noteService.deleteNote(id);
      
      // Remove the note from the list
      setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
    } catch (err) {
      console.error('Error deleting note:', err);
      setError('Failed to delete note. Please try again.');
    } finally {
      setDeletingNoteId(null);
    }
  };

  // Fetch notes when the hook is first used
  useEffect(() => {
    fetchNotes();
  }, []);

  // Return all state and functions for use in components
  return {
    notes,
    isLoading,
    isSubmitting,
    deletingNoteId,
    error,
    fetchNotes,
    createNote,
    updateNote,
    deleteNote,
    setError, // Allow components to clear errors
  };
};