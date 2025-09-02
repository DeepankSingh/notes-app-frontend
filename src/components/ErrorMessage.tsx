import React from 'react';
import { AlertCircle, X } from 'lucide-react';

// Props interface for error message component
interface ErrorMessageProps {
  message: string; // Error message to display
  onDismiss: () => void; // Function to dismiss the error
}

// Reusable error message component
export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onDismiss }) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
      <div className="flex items-start">
        {/* Error icon */}
        <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
        
        {/* Error message */}
        <div className="ml-3 flex-1">
          <p className="text-sm text-red-800">{message}</p>
        </div>
        
        {/* Dismiss button */}
        <button
          onClick={onDismiss}
          className="ml-3 flex-shrink-0 text-red-600 hover:text-red-800 focus:outline-none"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};