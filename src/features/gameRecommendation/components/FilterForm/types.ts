import type { FormEvent, ReactNode } from "react";
import type { Platform } from "../../types/filters";

export interface GenreDropdownProps {
  selected: string[];
  onChange: (genres: string[]) => void;
  hasError: boolean;
}

export interface PlatformEntry {
  value: Platform;
  label: ReactNode;
}

export interface FilterFormProps {
  platform: Platform;
  ram: string;
  selectedGenres: string[];
  advancedOpen: boolean;
  activeTagCount: number;
  isLoading: boolean;
  hasResults: boolean;
  errors: { genres?: string; ram?: string };
  onPlatformChange: (p: Platform) => void;
  onRamChange: (v: string) => void;
  onGenresChange: (genres: string[]) => void;
  onAdvancedToggle: () => void;
  onSubmit: (e: FormEvent) => void;
  onReset: () => void;
}
