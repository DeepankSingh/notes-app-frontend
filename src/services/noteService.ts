import axios from 'axios';
import { Note, NoteRequest } from '../types/Note';

// Base URL for all API calls - change this to match your backend
const API_BASE_URL = 'https://notes-app-backend-1-934u.onrender.com/api/notes';

// Configure axios with default settings
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // Timeout after 10 seconds
});

// Note Service - Contains all API calls for note management
export const noteService = {
  /**
   * Fetch all notes from the backend
   * GET /api/notes
   */
  async getAllNotes(): Promise<Note[]> {
    try {
      const response = await apiClient.get<Note[]>('');
      return response.data;
    } catch (error) {
      console.error('Error fetching notes:', error);
      throw new Error('Failed to fetch notes. Please check if the backend is running.');
    }
  },

  /**
   * Create a new note
   * POST /api/notes
   * @param noteData - The data for the new note
   */
  async createNote(noteData: NoteRequest): Promise<Note> {
    try {
      const response = await apiClient.post<Note>('', noteData);
      return response.data;
    } catch (error) {
      console.error('Error creating note:', error);
      throw new Error('Failed to create note.');
    }
  },

  /**
   * Update an existing note by ID
   * PUT /api/notes/{id}
   * @param id - The ID of the note to update
   * @param noteData - The updated note data
   */
  async updateNote(id: number, noteData: NoteRequest): Promise<Note> {
    try {
      const response = await apiClient.put<Note>(`/${id}`, noteData);
      return response.data;
    } catch (error) {
      console.error(`Error updating note with ID ${id}:`, error);
      throw new Error(`Failed to update note with ID ${id}.`);
    }
  },

  /**
   * Delete a note by ID
   * DELETE /api/notes/{id}
   * @param id - The ID of the note to delete
   */
  async deleteNote(id: number): Promise<void> {
    try {
      await apiClient.delete(`/${id}`);
    } catch (error) {
      console.error(`Error deleting note with ID ${id}:`, error);
      throw new Error(`Failed to delete note with ID ${id}.`);
    }
  },
};




// import axios from 'axios';
// import { Note, NoteRequest } from '../types/Note';

// // Base URL for all API calls
// const API_BASE_URL = 'https://task-manager-backend-ftod.onrender.com/api/notes';

// // Create axios instance with default configuration
// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// // Service functions for all note-related API operations
// export const noteService = {
//   // Fetch all notes from the backend
//   getAllNotes: async (): Promise<Note[]> => {
//     const response = await api.get<Note[]>('');
//     return response.data;
//   },

//   // Create a new note
//   createNote: async (noteData: NoteRequest): Promise<Note> => {
//     const response = await api.post<Note>('', noteData);
//     return response.data;
//   },

//   // Update an existing note by ID
//   updateNote: async (id: number, noteData: NoteRequest): Promise<Note> => {
//     const response = await api.put<Note>(`/${id}`, noteData);
//     return response.data;
//   },

//   // Delete a note by ID
//   deleteNote: async (id: number): Promise<void> => {
//     await api.delete(`/${id}`);
//   },
// };