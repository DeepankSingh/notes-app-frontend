import React, { useState } from 'react';
import { Note, NoteRequest } from './types/Note';
import { NoteForm } from './components/NoteForm';
import { NoteList } from './components/NoteList';
import { ErrorMessage } from './components/ErrorMessage';
import { useNotes } from './hooks/useNotes';
import { StickyNote } from 'lucide-react';

// Main App component that orchestrates the entire Notes application
function App() {
  // Use our custom hook to manage notes state and operations
  const {
    notes,
    isLoading,
    isSubmitting,
    deletingNoteId,
    error,
    createNote,
    updateNote,
    deleteNote,
    setError,
  } = useNotes();

  // State for tracking which note is being edited (null = creating new note)
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  // Handle form submission - either create new note or update existing one
  const handleFormSubmit = async (noteData: NoteRequest) => {
    try {
      if (editingNote) {
        // If we're editing, update the existing note
        await updateNote(editingNote.id, noteData);
        // Clear editing state after successful update
        setEditingNote(null);
      } else {
        // If we're not editing, create a new note
        await createNote(noteData);
      }
    } catch (err) {
      // Error is already handled in the hook, no need to do anything here
      // The error state will be displayed to the user
    }
  };

  // Handle starting to edit a note
  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    // Scroll to top so user can see the form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle canceling edit mode
  const handleCancelEdit = () => {
    setEditingNote(null);
  };

  // Handle deleting a note
  const handleDeleteNote = async (id: number) => {
    await deleteNote(id);
  };

  // Handle dismissing error messages
  const handleDismissError = () => {
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* App header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-3">
            <StickyNote className="h-8 w-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">SimpleNotes App</h1>
          </div>
        </div>
      </header>

      {/* Main content area */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Error message display */}
        {error && (
          <ErrorMessage message={error} onDismiss={handleDismissError} />
        )}

        {/* Note form for creating/editing */}
        <NoteForm
          editingNote={editingNote}
          onSubmit={handleFormSubmit}
          onCancel={handleCancelEdit}
          isLoading={isSubmitting}
        />

        {/* Notes list */}
        <NoteList
          notes={notes}
          onEditNote={handleEditNote}
          onDeleteNote={handleDeleteNote}
          deletingNoteId={deletingNoteId}
          isLoading={isLoading}
        />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <p className="text-center text-gray-600 text-sm">
            Notes App - Built with React, TypeScript, and Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;