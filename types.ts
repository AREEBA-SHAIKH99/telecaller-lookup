export interface TelecallerRecord {
  name: string;
  category: string;
  phoneNumber: string;
  emailId: string;
}

export interface SearchState {
  isLoading: boolean;
  data: TelecallerRecord | null;
  error: string | null;
}