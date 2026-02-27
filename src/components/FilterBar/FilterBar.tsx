import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { Platform } from '../../types/game';
import { TAG_CATEGORIES } from '../../utils/gameUtils';
import { strings } from '../../i18n/ptBR';
import styles from './FilterBar.module.css';

// ─── Props ────────────────────────────────────────────────────────────────────

interface FilterBarProps {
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

const PLATFORMS: { value: Platform; label: string }[] = [
  { value: 'all',     label: strings.platforms.all },
  { value: 'pc',      label: strings.platforms.pc },
  { value: 'browser', label: strings.platforms.browser },
];

const GENRES = TAG_CATEGORIES['Gênero'];

function formatLabel(tag: string) {
  return tag.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

// ─── GenreDropdown (interno) ──────────────────────────────────────────────────

interface GenreDropdownProps {
  selected: string[];
  onChange: (genres: string[]) => void;
  hasError: boolean;
}

function GenreDropdown({ selected, onChange, hasError }: GenreDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Fecha ao clicar fora
  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  function toggle(genre: string) {
    onChange(
      selected.includes(genre)
        ? selected.filter((g) => g !== genre)
        : [...selected, genre],
    );
  }

  const allSelected = selected.length === GENRES.length;

  const label =
    selected.length === 0 || allSelected
      ? strings.filterBar.genreAll
      : selected.length === 1
        ? formatLabel(selected[0])
        : strings.filterBar.genrePlural(selected.length);

  function handleSelectAll() {
    onChange(allSelected ? [] : [...GENRES]);
  }

  return (
    <div className={styles.genreDropdownWrapper} ref={ref}>
      <button
        type="button"
        className={`${styles.genreDropdownTrigger} ${open ? styles.genreDropdownTriggerOpen : ''} ${hasError ? styles.inputError : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className={styles.genreDropdownLabel}>{label}</span>
        <svg className={`${styles.chevron} ${open ? styles.chevronUp : ''}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
        {selected.length > 0 && (
          <span className={styles.genreBadge}>{selected.length}</span>
        )}
      </button>

      {open && (
        <div className={styles.genreDropdownMenu} role="listbox" aria-multiselectable="true">
          {/* Opção "Selecionar todos" */}
          <label
            className={`${styles.genreOption} ${styles.genreSelectAll} ${allSelected ? styles.genreOptionChecked : ''}`}
            role="option"
            aria-selected={allSelected}
          >
            <input
              type="checkbox"
              className={styles.srOnly}
              checked={allSelected}
              onChange={handleSelectAll}
            />
            <span className={styles.genreCheckmark} aria-hidden="true" />
            {strings.filterBar.selectAll}
          </label>

          {GENRES.map((genre) => {
            const checked = selected.includes(genre);
            return (
              <label
                key={genre}
                className={`${styles.genreOption} ${checked ? styles.genreOptionChecked : ''}`}
                role="option"
                aria-selected={checked}
              >
                <input
                  type="checkbox"
                  className={styles.srOnly}
                  checked={checked}
                  onChange={() => toggle(genre)}
                />
                <span className={styles.genreCheckmark} aria-hidden="true" />
                {formatLabel(genre)}
              </label>
            );
          })}
          {selected.length > 0 && (
            <button
              type="button"
              className={styles.clearGenresBtn}
              onClick={() => onChange([])}
            >
              {strings.filterBar.clearSelection}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ─── FilterBar ────────────────────────────────────────────────────────────────

export function FilterBar({
  platform,
  ram,
  selectedGenres,
  advancedOpen,
  activeTagCount,
  isLoading,
  errors,
  onPlatformChange,
  onRamChange,
  onGenresChange,
  onAdvancedToggle,
  onSubmit,
}: FilterBarProps) {
  return (
    <form
      className={styles.bar}
      onSubmit={onSubmit}
      noValidate
      aria-label={strings.filterBar.ariaForm}
    >
      {/* ── Plataforma (tabs) ──────────────────────────────────────────── */}
      <div className={styles.group}>
        <span className={styles.groupLabel}>{strings.filterBar.labelPlatform}</span>
        <div className={styles.platformTabs} role="group" aria-label={strings.filterBar.labelPlatform}>
          {PLATFORMS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={platform === value}
              className={`${styles.platformTab} ${platform === value ? styles.platformTabActive : ''}`}
              onClick={() => onPlatformChange(value)}
            >
              {label}
            </button>
          ))}
        </div>
        {/* Placeholder para igualar altura com grupos que têm erro */}
        <p className={styles.fieldErrorHidden} aria-hidden="true">&nbsp;</p>
      </div>

      <span className={styles.divider} aria-hidden="true" />

      {/* ── Gênero (dropdown) ─────────────────────────────────────────── */}
      <div className={styles.group}>
        <span className={styles.groupLabel}>{strings.filterBar.labelGenre}</span>
        <GenreDropdown
          selected={selectedGenres}
          onChange={onGenresChange}
          hasError={!!errors.genres}
        />
        <p
          className={errors.genres ? styles.fieldError : styles.fieldErrorHidden}
          role="alert"
          aria-hidden={!errors.genres}
        >
          {errors.genres ? `⚠ ${errors.genres}` : ' '}
        </p>
      </div>

      <span className={styles.divider} aria-hidden="true" />

      {/* ── RAM ───────────────────────────────────────────────────────── */}
      <div className={styles.group}>
        <label htmlFor="ram-bar" className={styles.groupLabel}>
          {strings.filterBar.labelRam}
        </label>
        <div className={styles.ramWrapper}>
          <input
            id="ram-bar"
            type="number"
            min="0.5"
            step="0.5"
            placeholder={strings.filterBar.ramPlaceholder}
            className={`${styles.ramInput} ${errors.ram ? styles.inputError : ''}`}
            value={ram}
            onChange={(e) => onRamChange(e.target.value)}
            aria-describedby={errors.ram ? 'bar-ram-error' : undefined}
          />
          <p
            id="bar-ram-error"
            className={errors.ram ? styles.fieldError : styles.fieldErrorHidden}
            role="alert"
            aria-hidden={!errors.ram}
          >
            {errors.ram ?? ' '}
          </p>
        </div>
      </div>

      <span className={styles.divider} aria-hidden="true" />

      {/* ── Advanced Filters toggle ────────────────────────────────────── */}
      <button
        type="button"
        className={`${styles.advancedBtn} ${advancedOpen ? styles.advancedBtnActive : ''}`}
        onClick={onAdvancedToggle}
        aria-expanded={advancedOpen}
        aria-controls="advanced-panel"
      >
        <svg
          className={styles.advancedIcon}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M3 4a1 1 0 011-1h12a1 1 0 010 2H4a1 1 0 01-1-1zm2 4a1 1 0 011-1h8a1 1 0 010 2H6a1 1 0 01-1-1zm3 4a1 1 0 011-1h2a1 1 0 010 2h-2a1 1 0 01-1-1z" />
        </svg>
        {strings.filterBar.advancedFilters}
        {activeTagCount > 0 && (
          <span className={styles.badge} aria-label={strings.filterBar.ariaFiltersActive(activeTagCount)}>
            {activeTagCount}
          </span>
        )}
      </button>


      {/* ── Submit ────────────────────────────────────────────────────── */}
      <button
        type="submit"
        className={styles.submitBtn}
        disabled={isLoading}
        aria-busy={isLoading}
      >
        {isLoading ? (
          <>
            <span className={styles.spinner} aria-hidden="true" />
            {strings.filterBar.submitting}
          </>
        ) : (
          strings.filterBar.submit
        )}
      </button>
    </form>
  );
}

