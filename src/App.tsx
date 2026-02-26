import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import type { Platform } from './types/game';
import { useGameRecommendation } from './hooks/useGameRecommendation';
import { FilterBar } from './components/FilterBar/FilterBar';
import { AdvancedPanel } from './components/AdvancedPanel/AdvancedPanel';
import { GameCard } from './components/GameCard/GameCard';
import { LoadingState, ErrorState, EmptyState } from './components/States/States';
import { TAG_CATEGORIES } from './utils/gameUtils';
import { strings } from './i18n/ptBR';
import styles from './App.module.css';

const GENRE_TAGS = new Set(TAG_CATEGORIES['Gênero']);

// ─── Validação (lógica de negócio fora do JSX) ────────────────────────────────

interface ValidationErrors {
  genres?: string;
  ram?: string;
}

function validate(tags: string[], ramRaw: string): ValidationErrors {
  const errors: ValidationErrors = {};

  if (tags.length === 0) {
    errors.genres = strings.validation.genresRequired;
  }

  const parsed = parseFloat(ramRaw);
  if (ramRaw.trim() === '') {
    errors.ram = strings.validation.ramRequired;
  } else if (isNaN(parsed) || parsed <= 0) {
    errors.ram = strings.validation.ramInvalid;
  } else if (parsed > 512) {
    errors.ram = strings.validation.ramMax;
  }

  return errors;
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  // ── Form state (lifted para coordenar FilterBar + AdvancedPanel) ───────────
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [platform, setPlatform] = useState<Platform>('all');
  const [ram, setRam] = useState<string>('');
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState(false);

  // ── Recommendation state ───────────────────────────────────────────────────
  const { status, games, error, hasMore, isLoadingMore, recommend, loadMore } =
    useGameRecommendation();

  // ── Infinite scroll (IntersectionObserver no sentinel no fim da lista) ─────
  const sentinelRef = useRef<HTMLDivElement>(null);

  const handleIntersect = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      if (entries[0].isIntersecting && hasMore && !isLoadingMore) {
        loadMore();
      }
    },
    [hasMore, isLoadingMore, loadMore],
  );

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(handleIntersect, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [handleIntersect]);

  // ── Handlers ──────────────────────────────────────────────────────────────

  // Gêneros selecionados na barra (subset de selectedTags)
  const selectedGenres = useMemo(
    () => selectedTags.filter((t) => GENRE_TAGS.has(t)),
    [selectedTags],
  );

  // Atualiza apenas os gêneros dentro do selectedTags unificado
  function handleGenresChange(genres: string[]) {
    const nonGenreTags = selectedTags.filter((t) => !GENRE_TAGS.has(t));
    handleTagsChange([...genres, ...nonGenreTags]);
  }

  function handleRamChange(value: string) {
    setRam(value);
    if (touched) {
      const { ram: ramErr } = validate(selectedTags, value);
      setErrors((prev) => ({ ...prev, ram: ramErr }));
    }
  }

  function handleTagsChange(tags: string[]) {
    setSelectedTags(tags);
    if (touched) {
      const { genres } = validate(tags, ram);
      setErrors((prev) => ({ ...prev, genres }));
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched(true);

    const validationErrors = validate(selectedTags, ram);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    recommend({ genres: selectedTags, platform, ramGB: parseFloat(ram) });
  }

  return (
    <div className={styles.appShell}>
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.logo} aria-hidden="true">🎮</span>
          <div>
            <h1 className={styles.siteTitle}>{strings.app.title}</h1>
            <p className={styles.siteSubtitle}>{strings.app.subtitle}</p>
          </div>
        </div>
      </header>

      {/* ── Filter bar (sticky) ─────────────────────────────────────────────── */}
      <FilterBar
        platform={platform}
        ram={ram}
        selectedGenres={selectedGenres}
        advancedOpen={advancedOpen}
        activeTagCount={selectedTags.filter((t) => !GENRE_TAGS.has(t)).length}
        isLoading={status === 'loading'}
        errors={errors}
        onPlatformChange={setPlatform}
        onRamChange={handleRamChange}
        onGenresChange={handleGenresChange}
        onAdvancedToggle={() => setAdvancedOpen((o) => !o)}
        onSubmit={handleSubmit}
      />

      {/* ── Content ─────────────────────────────────────────────────────────── */}
      <div className={`${styles.content} ${advancedOpen ? styles.contentWithSidebar : ''}`}>
        {/* Sidebar de filtros avançados */}
        {advancedOpen && (
          <AdvancedPanel
            selectedTags={selectedTags}
            onTagsChange={handleTagsChange}
            onClear={() => handleTagsChange([])}
          />
        )}

        {/* Área de resultado */}
        <main className={styles.resultArea} aria-live="polite" aria-label={strings.app.ariaMain}>
          {status === 'idle' && (
            <div className={styles.idlePrompt}>
              <span className={styles.idleIcon} aria-hidden="true">
                {advancedOpen ? (
                  <>
                    <span className={styles.idleIconDesktop}>{strings.idle.iconWithPanelDesktop}</span>
                    <span className={styles.idleIconMobile}>{strings.idle.iconWithPanelMobile}</span>
                  </>
                ) : strings.idle.iconWithoutPanel}
              </span>
              <p>
                {advancedOpen ? strings.idle.withPanel : strings.idle.withoutPanel}
              </p>
            </div>
          )}
          {status === 'loading' && <LoadingState />}
          {status === 'error' && <ErrorState message={error ?? strings.validation.unknownError} />}
          {status === 'empty' && <EmptyState />}
          {status === 'success' && games.length > 0 && (
            <section aria-label={strings.app.ariaResults}>
              <div className={styles.gameGrid}>
                {games.map((game, i) => (
                  <GameCard key={game.id} game={game} isFirst={i === 0} />
                ))}
              </div>

              {/* Sentinel para IntersectionObserver + mini loading */}
              <div ref={sentinelRef} className={styles.sentinel} aria-hidden="true">
                {isLoadingMore && (
                  <span className={styles.loadingMore}>
                    <span className={styles.miniSpinner} />
                    {strings.results.loadingMore}
                  </span>
                )}
              </div>

              {!hasMore && (
                <p className={styles.endMessage}>
                  {games.length === 1
                    ? strings.results.endSingular(games.length)
                    : strings.results.endPlural(games.length)}
                </p>
              )}
            </section>
          )}
        </main>
      </div>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className={styles.footer}>
        <p>
          {strings.app.footer}{' '}
          <a href="https://www.freetogame.com" target="_blank" rel="noopener noreferrer">
            {strings.app.footerLink}
          </a>
          {strings.app.footerSuffix}
        </p>
      </footer>
    </div>
  );
}
