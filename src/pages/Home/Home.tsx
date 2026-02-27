import { useMemo, useState, type FormEvent } from 'react';
import { AppShell } from '../../components/layout/AppShell';
import { FilterForm } from '../../features/gameRecommendation/components/FilterForm';
import { AdvancedFilters } from '../../features/gameRecommendation/components/AdvancedFilters';
import { ResultPanel } from '../../features/gameRecommendation/components/ResultPanel';
import { useGameRecommendation } from '../../features/gameRecommendation/hooks';
import { TAG_CATEGORIES } from '../../features/gameRecommendation/utils/tagCategories';
import { strings } from '../../i18n/ptBR';
import type { Platform } from '../../features/gameRecommendation/types/filters';
import type { ValidationErrors } from './types';
import { Main, Content, ResultArea } from './styles';

const GENRE_TAGS = new Set(TAG_CATEGORIES['Gênero']);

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

export function Home() {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [platform, setPlatform] = useState<Platform>('all');
  const [ram, setRam] = useState('');
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState(false);

  const { status, games, error, hasMore, recommend, swapRandom, loadNext, showAll, reset } =
    useGameRecommendation();

  const selectedGenres = useMemo(
    () => selectedTags.filter((t) => GENRE_TAGS.has(t)),
    [selectedTags],
  );

  function handleTagsChange(tags: string[]) {
    setSelectedTags(tags);
    if (touched) {
      const { genres } = validate(tags, ram);
      setErrors((prev) => ({ ...prev, genres }));
    }
  }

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

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched(true);

    const validationErrors = validate(selectedTags, ram);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setAdvancedOpen(false);
    recommend({ genres: selectedTags, platform, ramGB: parseFloat(ram) });
  }

  function handleReset() {
    setSelectedTags([]);
    setPlatform('all');
    setRam('');
    setAdvancedOpen(false);
    setErrors({});
    setTouched(false);
    reset();
  }

  return (
    <AppShell>
      <FilterForm
        platform={platform}
        ram={ram}
        selectedGenres={selectedGenres}
        advancedOpen={advancedOpen}
        activeTagCount={selectedTags.filter((t) => !GENRE_TAGS.has(t)).length}
        isLoading={status === 'loading'}
        hasResults={status !== 'idle'}
        errors={errors}
        onPlatformChange={setPlatform}
        onRamChange={handleRamChange}
        onGenresChange={handleGenresChange}
        onAdvancedToggle={() => setAdvancedOpen((o) => !o)}
        onSubmit={handleSubmit}
        onReset={handleReset}
      />

      <Main>
        {advancedOpen && (
          <AdvancedFilters
            selectedTags={selectedTags}
            onTagsChange={handleTagsChange}
            onClear={() => handleTagsChange([])}
          />
        )}

        <Content>
          <ResultArea
            aria-live="polite"
            aria-label={strings.app.ariaMain}
          >
            <ResultPanel
              status={status}
              games={games}
              error={error}
              hasMore={hasMore}
              advancedOpen={advancedOpen}
              swapRandom={swapRandom}
              loadNext={loadNext}
              showAll={showAll}
            />
          </ResultArea>
        </Content>
      </Main>
    </AppShell>
  );
}
