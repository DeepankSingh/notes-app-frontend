// Define the Note interface to ensure type safety throughout the app
export interface Note {
  id: number;
  title: string;
  content: string;
  createdAt: string; // ISO date string from backend
}

// Define the request payload for creating/updating notes (no id or createdAt)
export interface NoteRequest {
  title: string;
  content: string;
}