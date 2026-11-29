import { create } from 'zustand';

interface UIStore {
  sidebarCollapsed: boolean;
  sidebarMobileOpen: boolean;
  theme: 'light' | 'dark' | 'system';
  academicYear: string;
  academicYearId: string;
  activePortal: string;
  activeBrandId: string;
  toggleSidebar: () => void;
  setSidebarMobileOpen: (open: boolean) => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setAcademicYear: (year: string) => void;
  setAcademicYearId: (id: string) => void;
  setActivePortal: (portal: string) => void;
  setActiveBrandId: (brandId: string) => void;
}

const applyThemeToDocument = (theme: 'light' | 'dark' | 'system') => {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (theme === 'system') {
    const sys = window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.classList.toggle('dark', sys);
  } else {
    root.classList.toggle('dark', theme === 'dark');
  }
};

const initialTheme = (localStorage.getItem('theme') as 'light' | 'dark' | 'system') || 'light';
applyThemeToDocument(initialTheme);

export const useUIStore = create<UIStore>((set) => ({
  sidebarCollapsed: false,
  sidebarMobileOpen: false,
  theme: initialTheme,
  academicYear: localStorage.getItem('academicYear') || '',
  academicYearId: localStorage.getItem('academicYearId') || '',
  activePortal: localStorage.getItem('activePortal') || '',
  activeBrandId: localStorage.getItem('activeBrandId') || 'UNIX',

  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setSidebarMobileOpen: (open) => set({ sidebarMobileOpen: open }),

  setTheme: (theme) => {
    localStorage.setItem('theme', theme);
    applyThemeToDocument(theme);
    set({ theme });
  },

  setAcademicYear: (year) => {
    localStorage.setItem('academicYear', year);
    set({ academicYear: year });
  },
  setAcademicYearId: (id) => {
    localStorage.setItem('academicYearId', id);
    set({ academicYearId: id });
  },
  setActivePortal: (portal) => {
    localStorage.setItem('activePortal', portal);
    set({ activePortal: portal });
  },
  setActiveBrandId: (brandId) => {
    localStorage.setItem('activeBrandId', brandId);
    set({ activeBrandId: brandId });
  },
}));
