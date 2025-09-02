import React from 'react';
import { Note } from '../types/Note';
import { NoteItem } from './NoteItem';
import { FileText } from 'lucide-react';

// Props interface for the notes list component
interface NoteListProps {
  notes: Note[]; // Array of notes to display
  onEditNote: (note: Note) => void; // Function to handle note editing
  onDeleteNote: (id: number) => void; // Function to handle note deletion
  deletingNoteId: number | null; // ID of note currently being deleted (for loading state)
  isLoading: boolean; // Loading state for fetching notes
}

// Component to display the list of all notes
export const NoteList: React.FC<NoteListProps> = ({
  notes,
  onEditNote,
  onDeleteNote,
  deletingNoteId,
  isLoading,
}) => {
  // Show loading state while fetching notes
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-3 text-gray-600">Loading notes...</span>
        </div>
      </div>
    );
  }

  // Show empty state when no notes exist
  if (notes.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="text-center">
          <FileText size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-800 mb-2">No notes yet</h3>
          <p className="text-gray-600">Create your first note using the form above.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* List header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Your Notes ({notes.length})
        </h2>
      </div>

      {/* Notes grid - responsive layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {notes.map((note) => (
          <NoteItem
            key={note.id}
            note={note}
            onEdit={onEditNote}
            onDelete={onDeleteNote}
            // Pass loading state to show spinner on the note being deleted
            isDeleting={deletingNoteId === note.id}
          />
        ))}
      </div>
    </div>
  );
};