import { TelecallerRecord } from '../types';
import { MOCK_DATABASE } from './mockData';

// Simulating the backend delay and lookup logic described in the prompt
export const lookupTelecaller = async (phoneNumber: string): Promise<TelecallerRecord> => {
  return new Promise((resolve, reject) => {
    // Simulate network latency
    setTimeout(() => {
      const cleanNumber = phoneNumber.trim();
      
      // Simulating the server-side Map lookup
      const record = MOCK_DATABASE.find(item => item.phoneNumber === cleanNumber);

      if (record) {
        resolve(record);
      } else {
        reject(new Error("Record not found"));
      }
    }, 600); // 600ms delay for realism
  });
};

export const getAllRecords = async (): Promise<TelecallerRecord[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_DATABASE), 400);
  });
};