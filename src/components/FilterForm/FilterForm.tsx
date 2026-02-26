import { useState, type FormEvent } from 'react';
import type { GameFilters, Platform } from '../../types/game';
import { AVAILABLE_GENRES } from '../../utils/gameUtils';
import styles from './FilterForm.module.css';

// ─── Props ────────────────────────────────────────────────────────────────────

interface FilterFormProps {
  onSubmit: (filters: GameFilters) => void;
  isLoading: boolean;
}

// ─── Validação (fora do JSX) ──────────────────────────────────────────────────

interface ValidationErrors {
  genres?: string;
  ram?: string;
}

function validate(genres: string[], ramRaw: string): ValidationErrors {
  const errors: ValidationErrors = {};

  if (genres.length === 0) {
    errors.genres = 'Selecione pelo menos um gênero.';
  }

  const parsed = parseFloat(ramRaw);
  if (ramRaw.trim() === '') {
    errors.ram = 'Informe a quantidade de RAM disponível.';
  } else if (isNaN(parsed) || parsed <= 0) {
    errors.ram = 'RAM deve ser um número positivo (ex: 4, 8, 16).';
  } else if (parsed > 512) {
    errors.ram = 'Valor de RAM improvável. Verifique (máx: 512 GB).';
  }

  return errors;
}

// ─── Componente ───────────────────────────────────────────────────────────────

export function FilterForm({ onSubmit, isLoading }: FilterFormProps) {
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [platform, setPlatform] = useState<Platform>('all');
  const [ramRaw, setRamRaw] = useState<string>('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState(false);

  function toggleGenre(genre: string) {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre],
    );
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched(true);

    const validationErrors = validate(selectedGenres, ramRaw);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    onSubmit({
      genres: selectedGenres,
      platform,
      ramGB: parseFloat(ramRaw),
    });
  }

  // Revalida em tempo real após primeiro submit tentado
  function handleGenreToggle(genre: string) {
    toggleGenre(genre);
    if (touched) {
      const updated = selectedGenres.includes(genre)
        ? selectedGenres.filter((g) => g !== genre)
        : [...selectedGenres, genre];
      setErrors((prev) => ({
        ...prev,
        genres: updated.length === 0 ? 'Selecione pelo menos um gênero.' : undefined,
      }));
    }
  }

  function handleRamChange(value: string) {
    setRamRaw(value);
    if (touched) {
      const { ram } = validate(selectedGenres, value);
      setErrors((prev) => ({ ...prev, ram }));
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h2 className={styles.formTitle}>Encontre seu próximo jogo</h2>

      {/* ── Gêneros ──────────────────────────────────────────────────────── */}
      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>
          Gêneros <span className={styles.required}>*</span>
        </legend>
        <div className={styles.genreGrid}>
          {AVAILABLE_GENRES.map((genre) => {
            const active = selectedGenres.includes(genre);
            return (
              <button
                key={genre}
                type="button"
                role="checkbox"
                aria-checked={active}
                className={`${styles.genreTag} ${active ? styles.genreTagActive : ''}`}
                onClick={() => handleGenreToggle(genre)}
              >
                {genre}
              </button>
            );
          })}
        </div>
        {errors.genres && (
          <p className={styles.errorMsg} role="alert">
            {errors.genres}
          </p>
        )}
      </fieldset>

      {/* ── Plataforma ───────────────────────────────────────────────────── */}
      <div className={styles.field}>
        <label htmlFor="platform" className={styles.label}>
          Plataforma
        </label>
        <select
          id="platform"
          className={styles.select}
          value={platform}
          onChange={(e) => setPlatform(e.target.value as Platform)}
        >
          <option value="all">PC + Navegador</option>
          <option value="pc">Somente PC</option>
          <option value="browser">Somente Navegador</option>
        </select>
      </div>

      {/* ── RAM ──────────────────────────────────────────────────────────── */}
      <div className={styles.field}>
        <label htmlFor="ram" className={styles.label}>
          RAM disponível (GB) <span className={styles.required}>*</span>
        </label>
        <input
          id="ram"
          type="number"
          min="0.5"
          step="0.5"
          placeholder="ex: 8"
          className={`${styles.input} ${errors.ram ? styles.inputError : ''}`}
          value={ramRaw}
          onChange={(e) => handleRamChange(e.target.value)}
          aria-describedby={errors.ram ? 'ram-error' : undefined}
        />
        {errors.ram && (
          <p id="ram-error" className={styles.errorMsg} role="alert">
            {errors.ram}
          </p>
        )}
      </div>

      {/* ── Submit ───────────────────────────────────────────────────────── */}
      <button
        type="submit"
        className={styles.submitBtn}
        disabled={isLoading}
        aria-busy={isLoading}
      >
        {isLoading ? (
          <>
            <span className={styles.spinner} aria-hidden="true" />
            Buscando…
          </>
        ) : (
          '🎮 Recomendar jogo'
        )}
      </button>
    </form>
  );
}
