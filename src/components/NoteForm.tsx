import React, { useState, useEffect } from 'react';
import { Note, NoteRequest } from '../types/Note';
import { Save, X } from 'lucide-react';

// Props interface for the NoteForm component
interface NoteFormProps {
  editingNote: Note | null; // Note being edited, null if creating new note
  onSubmit: (noteData: NoteRequest) => Promise<void>; // Function to handle form submission
  onCancel: () => void; // Function to handle form cancellation
  isLoading: boolean; // Loading state from parent component
}

// Form component for creating and editing notes
export const NoteForm: React.FC<NoteFormProps> = ({
  editingNote,
  onSubmit,
  onCancel,
  isLoading,
}) => {
  // Form state - title and content of the note
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // Effect to populate form when editing an existing note
  useEffect(() => {
    if (editingNote) {
      // If we're editing, populate the form with existing data
      setTitle(editingNote.title);
      setContent(editingNote.content);
    } else {
      // If we're creating new, clear the form
      setTitle('');
      setContent('');
    }
  }, [editingNote]);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation - ensure both fields are filled
    if (!title.trim() || !content.trim()) {
      alert('Please fill in both title and content');
      return;
    }

    // Call the parent's submit handler with the form data
    await onSubmit({
      title: title.trim(),
      content: content.trim(),
    });

    // Clear form after successful submission (only if not editing)
    if (!editingNote) {
      setTitle('');
      setContent('');
    }
  };

  // Handle cancel action
  const handleCancel = () => {
    // Clear form and call parent's cancel handler
    setTitle('');
    setContent('');
    onCancel();
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      {/* Form header with dynamic title */}
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        {editingNote ? 'Edit Note' : 'Create New Note'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title input field */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
            Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter note title..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            disabled={isLoading}
          />
        </div>

        {/* Content textarea field */}
        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
            Content
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Enter note content..."
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-vertical"
            disabled={isLoading}
          />
        </div>

        {/* Action buttons */}
        <div className="flex space-x-3">
          {/* Submit button */}
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Save size={16} />
            <span>{isLoading ? 'Saving...' : editingNote ? 'Update Note' : 'Create Note'}</span>
          </button>

          {/* Cancel button - only show when editing */}
          {editingNote && (
            <button
              type="button"
              onClick={handleCancel}
              disabled={isLoading}
              className="flex items-center space-x-2 bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <X size={16} />
              <span>Cancel</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
};