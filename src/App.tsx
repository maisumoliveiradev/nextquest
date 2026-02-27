import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Gamepad2, ChevronLeft, ChevronUp, Settings, Shuffle, ListPlus } from 'lucide-react';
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

export default function App() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [platform, setPlatform] = useState<Platform>('all');
  const [ram, setRam] = useState<string>('');
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState(false);

  const { status, games, error, hasMore, recommend, swapRandom, loadNext } =
    useGameRecommendation();

  const [loadingMore, setLoadingMore] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const handleLoadNext = useCallback(() => {
    if (!hasMore || loadingMore) return;
    setLoadingMore(true);
    setTimeout(() => {
      loadNext();
      setLoadingMore(false);
    }, 400);
  }, [hasMore, loadingMore, loadNext]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || games.length <= 1) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) handleLoadNext();
      },
      { rootMargin: '200px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [games.length, handleLoadNext]);

  const selectedGenres = useMemo(
    () => selectedTags.filter((t) => GENRE_TAGS.has(t)),
    [selectedTags],
  );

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

    setAdvancedOpen(false);
    recommend({ genres: selectedTags, platform, ramGB: parseFloat(ram) });
  }

  return (
    <div className={styles.appShell}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.logo} aria-hidden="true"><Gamepad2 size={28} strokeWidth={1.75} /></span>
          <div>
            <h1 className={styles.siteTitle}>{strings.app.title}</h1>
            <p className={styles.siteSubtitle}>{strings.app.subtitle}</p>
          </div>
        </div>
      </header>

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

      <div className={`${styles.content} ${advancedOpen ? styles.contentWithSidebar : ''}`}>
        {advancedOpen && (
          <AdvancedPanel
            selectedTags={selectedTags}
            onTagsChange={handleTagsChange}
            onClear={() => handleTagsChange([])}
          />
        )}

        <main className={styles.resultArea} aria-live="polite" aria-label={strings.app.ariaMain}>
          {status === 'idle' && (
            <div className={styles.idlePrompt}>
              <span className={styles.idleIcon} aria-hidden="true">
                {advancedOpen ? (
                  <>
                    <span className={styles.idleIconDesktop}><ChevronLeft size={36} strokeWidth={1.5} /></span>
                    <span className={styles.idleIconMobile}><ChevronUp size={36} strokeWidth={1.5} /></span>
                  </>
                ) : <Settings size={36} strokeWidth={1.5} />}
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
              {games.length === 1 ? (
                <>
                  <div className={styles.singleResult}>
                    <GameCard key={games[0].id} game={games[0]} isFirst />
                  </div>

                  {hasMore ? (
                    <div className={styles.singleActions}>
                      <button
                        type="button"
                        className={styles.btnRandom}
                        onClick={swapRandom}
                      >
                        <Shuffle size={16} aria-hidden="true" />
                        {strings.results.swapRandom}
                      </button>

                      <button
                        type="button"
                        className={styles.btnShowMore}
                        onClick={loadNext}
                      >
                        <ListPlus size={16} aria-hidden="true" />
                        {strings.results.showMore}
                      </button>
                    </div>
                  ) : (
                    <p className={styles.endMessage}>
                      {strings.results.endSingular(games.length)}
                    </p>
                  )}
                </>
              ) : (
                <>
                  <div className={styles.gameGrid}>
                    {games.map((game, i) => (
                      <GameCard key={game.id} game={game} isFirst={i === 0} />
                    ))}
                  </div>

                  <div ref={sentinelRef} className={styles.scrollSentinel}>
                    {loadingMore && (
                      <div className={styles.loadingMore} aria-live="polite">
                        <span className={styles.spinner} aria-hidden="true" />
                        {strings.results.loadingMore}
                      </div>
                    )}
                  </div>

                  {!hasMore && !loadingMore && (
                    <p className={styles.endMessage}>
                      {games.length === 1
                        ? strings.results.endSingular(games.length)
                        : strings.results.endPlural(games.length)}
                    </p>
                  )}
                </>
              )}
            </section>
          )}
        </main>
      </div>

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
