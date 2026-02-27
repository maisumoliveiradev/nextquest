import type { FormEvent } from 'react';
import type { Platform } from '../../types/filters';

export interface FilterFormProps {
  platform: Platform;
  ram: string;
  selectedGenres: string[];
  advancedOpen: boolean;
  activeTagCount: number;
  isLoading: boolean;
  errors: { genres?: string; ram?: string };
  onPlatformChange: (p: Platform) => void;
  onRamChange: (v: string) => void;
  onGenresChange: (genres: string[]) => void;
  onAdvancedToggle: () => void;
  onSubmit: (e: FormEvent) => void;
}
