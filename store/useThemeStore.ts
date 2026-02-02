import { create } from "zustand";
import { persist } from "zustand/middleware";

type ThemeStoreType = {
  isDark: boolean;
  themeToggle: () => void;
};

const useThemeStore = create<ThemeStoreType>()(
  persist(
    (set) => ({
      isDark: false,
      themeToggle: () =>
        set((state) => ({
          isDark: !state.isDark,
        })),
    }),
    {
      name: "theme-storage",
    }
  )
);

export default useThemeStore;

