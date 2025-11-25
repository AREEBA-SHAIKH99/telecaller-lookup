import React from 'react';
import { AlertTriangle, XCircle } from 'lucide-react';

interface ErrorCardProps {
  message: string;
}

const ErrorCard: React.FC<ErrorCardProps> = ({ message }) => {
  return (
    <div className="w-full max-w-xl mx-auto mt-8 px-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="bg-white rounded-2xl shadow-lg border border-red-100 overflow-hidden">
        <div className="bg-red-50 px-6 py-8 flex flex-col items-center text-center">
          <div className="bg-red-100 p-4 rounded-full mb-4">
            <AlertTriangle className="w-10 h-10 text-red-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Search Failed</h3>
          <p className="text-gray-600 max-w-xs mx-auto">
            {message === 'Record not found' 
              ? "We couldn't find any telecaller record associated with this phone number." 
              : message}
          </p>
        </div>
        
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <XCircle className="w-4 h-4 text-red-400" />
            <p>Please verify the number and try again.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorCard;