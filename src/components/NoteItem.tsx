import React from 'react';
import { Note } from '../types/Note';
import { Edit2, Trash2, Calendar } from 'lucide-react';

// Props interface for individual note item
interface NoteItemProps {
  note: Note; // The note data to display
  onEdit: (note: Note) => void; // Function to handle edit action
  onDelete: (id: number) => void; // Function to handle delete action
  isDeleting: boolean; // Loading state for delete operation
}

// Component to display individual note with edit and delete actions
export const NoteItem: React.FC<NoteItemProps> = ({ 
  note, 
  onEdit, 
  onDelete, 
  isDeleting 
}) => {
  // Format the creation date to be more readable
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Handle delete with confirmation
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      onDelete(note.id);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
      {/* Note header with title and date */}
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-xl font-semibold text-gray-800 break-words flex-1">
          {note.title}
        </h3>
        
        {/* Creation date with calendar icon */}
        <div className="flex items-center text-sm text-gray-500 ml-4 flex-shrink-0">
          <Calendar size={14} className="mr-1" />
          <span>{formatDate(note.createdAt)}</span>
        </div>
      </div>

      {/* Note content */}
      <div className="mb-4">
        <p className="text-gray-700 whitespace-pre-wrap break-words">
          {note.content}
        </p>
      </div>

      {/* Action buttons */}
      <div className="flex space-x-3">
        {/* Edit button */}
        <button
          onClick={() => onEdit(note)}
          className="flex items-center space-x-2 bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors text-sm"
        >
          <Edit2 size={14} />
          <span>Edit</span>
        </button>

        {/* Delete button */}
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="flex items-center space-x-2 bg-red-600 text-white px-3 py-2 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
        >
          <Trash2 size={14} />
          <span>{isDeleting ? 'Deleting...' : 'Delete'}</span>
        </button>
      </div>
    </div>
  );
};