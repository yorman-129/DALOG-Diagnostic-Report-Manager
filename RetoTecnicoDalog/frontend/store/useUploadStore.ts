import { create } from 'zustand';


interface UploadState {
  progress: number;
  status: 'idle' | 'loading' | 'success' | 'error';
  currentFile: File | null;
  setProgress: (progress: number) => void;
  setStatus: (status: 'idle' | 'loading' | 'success' | 'error') => void;
  setCurrentFile: (file: File | null) => void;
  reset: () => void;
}

export const useUploadStore = create<UploadState>((set) => ({
  progress: 0,
  status: 'idle',
  currentFile: null,
  setProgress: (progress) => set({ progress }),
  setStatus: (status) => set({ status }),
  setCurrentFile: (currentFile) => set({ currentFile }),
  reset: () => set({ progress: 0, status: 'idle', currentFile: null }),
}));