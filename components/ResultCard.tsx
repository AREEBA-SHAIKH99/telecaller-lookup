import React from 'react';
import { User, Tag, Phone, Mail, CheckCircle } from 'lucide-react';
import { TelecallerRecord } from '../types';

interface ResultCardProps {
  data: TelecallerRecord;
}

const ResultCard: React.FC<ResultCardProps> = ({ data }) => {
  return (
    <div className="w-full max-w-xl mx-auto mt-8 px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        {/* Card Header */}
        <div className="bg-green-50 px-6 py-4 border-b border-green-100 flex items-center justify-between">
          <div className="flex items-center gap-2 text-green-700 font-medium">
            <CheckCircle className="w-5 h-5" />
            <span>Record Found</span>
          </div>
          <span className="text-xs font-mono text-green-600 bg-green-100 px-2 py-1 rounded-full">
            ID: {data.phoneNumber}
          </span>
        </div>

        {/* Card Body */}
        <div className="p-6 md:p-8 space-y-6">
          
          {/* Name Field */}
          <div className="flex items-start gap-4">
            <div className="mt-1 p-2 bg-blue-50 text-blue-600 rounded-lg">
              <User className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-500 mb-1">Full Name</p>
              <h3 className="text-xl font-bold text-gray-900">{data.name}</h3>
            </div>
          </div>

          <div className="h-px bg-gray-100 w-full" />

          {/* Category Field */}
          <div className="flex items-start gap-4">
            <div className="mt-1 p-2 bg-purple-50 text-purple-600 rounded-lg">
              <Tag className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-500 mb-1">Category</p>
              <p className="text-lg text-gray-800 font-medium">{data.category}</p>
            </div>
          </div>

          <div className="h-px bg-gray-100 w-full" />

          {/* Phone Field */}
          <div className="flex items-start gap-4">
            <div className="mt-1 p-2 bg-indigo-50 text-indigo-600 rounded-lg">
              <Phone className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-500 mb-1">Phone Number</p>
              <p className="text-lg text-gray-800 font-mono tracking-wide">{data.phoneNumber}</p>
            </div>
          </div>

          <div className="h-px bg-gray-100 w-full" />

          {/* Email Field */}
          <div className="flex items-start gap-4">
            <div className="mt-1 p-2 bg-orange-50 text-orange-600 rounded-lg">
              <Mail className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-500 mb-1">Email ID</p>
              <p className="text-lg text-gray-800 break-all">{data.emailId}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ResultCard;