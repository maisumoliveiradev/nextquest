import { useEffect, useRef, useState } from 'react';
import { Monitor, Globe, Gamepad2, TriangleAlert, RotateCcw } from 'lucide-react';
import { TAG_CATEGORIES } from '../../utils/tagCategories';
import { strings } from '../../../../i18n/ptBR';
import type { FilterFormProps, GenreDropdownProps, PlatformEntry } from './types';
import {
  Bar, Group, GroupLabel, PlatformTabs, PlatformTab,
  RamWrapper, RamInput, Divider, AdvancedBtn, AdvancedIcon, Badge,
  FieldError, FieldErrorHidden, BtnGroup, SubmitBtn, ResetBtn, Spinner,
  GenreDropdownWrapper, GenreDropdownTrigger, GenreDropdownLabel,
  Chevron, GenreBadge, GenreDropdownMenu, GenreOption, GenreCheckmark,
  SrOnly, ClearGenresBtn,
} from './styles';

const PLATFORMS: PlatformEntry[] = [
  { value: 'all', label: strings.platforms.all },
  { value: 'pc', label: <><Monitor size={14} aria-hidden="true" /> {strings.platforms.pc}</> },
  { value: 'browser', label: <><Globe size={14} aria-hidden="true" /> {strings.platforms.browser}</> },
];

const GENRES = TAG_CATEGORIES['Gênero'];

function formatLabel(tag: string) {
  return tag
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function GenreDropdown({ selected, onChange, hasError }: GenreDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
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
    <GenreDropdownWrapper ref={ref}>
      <GenreDropdownTrigger
        type="button"
        $open={open}
        $hasError={hasError}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <GenreDropdownLabel>{label}</GenreDropdownLabel>
        <Chevron
          $open={open}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </Chevron>
        {selected.length > 0 && (
          <GenreBadge>{selected.length}</GenreBadge>
        )}
      </GenreDropdownTrigger>

      {open && (
        <GenreDropdownMenu role="listbox" aria-multiselectable="true">
          <GenreOption
            $checked={allSelected}
            $selectAll
            role="option"
            aria-selected={allSelected}
          >
            <SrOnly
              type="checkbox"
              checked={allSelected}
              onChange={handleSelectAll}
            />
            <GenreCheckmark aria-hidden="true" />
            {strings.filterBar.selectAll}
          </GenreOption>

          {GENRES.map((genre) => {
            const checked = selected.includes(genre);
            return (
              <GenreOption
                key={genre}
                $checked={checked}
                role="option"
                aria-selected={checked}
              >
                <SrOnly
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(genre)}
                />
                <GenreCheckmark aria-hidden="true" />
                {formatLabel(genre)}
              </GenreOption>
            );
          })}

          {selected.length > 0 && (
            <ClearGenresBtn type="button" onClick={() => onChange([])}>
              {strings.filterBar.clearSelection}
            </ClearGenresBtn>
          )}
        </GenreDropdownMenu>
      )}
    </GenreDropdownWrapper>
  );
}

export function FilterForm({
  platform,
  ram,
  selectedGenres,
  advancedOpen,
  activeTagCount,
  isLoading,
  hasResults,
  errors,
  onPlatformChange,
  onRamChange,
  onGenresChange,
  onAdvancedToggle,
  onSubmit,
  onReset,
}: FilterFormProps) {
  return (
    <Bar
      onSubmit={onSubmit}
      noValidate
      aria-label={strings.filterBar.ariaForm}
    >
      <Group>
        <GroupLabel as="span">{strings.filterBar.labelPlatform}</GroupLabel>
        <PlatformTabs
          role="group"
          aria-label={strings.filterBar.labelPlatform}
        >
          {PLATFORMS.map(({ value, label }) => (
            <PlatformTab
              key={value}
              type="button"
              role="radio"
              aria-checked={platform === value}
              $active={platform === value}
              onClick={() => onPlatformChange(value)}
            >
              {label}
            </PlatformTab>
          ))}
        </PlatformTabs>
        <FieldErrorHidden aria-hidden="true">&nbsp;</FieldErrorHidden>
      </Group>

      <Divider aria-hidden="true" />

      <Group>
        <GroupLabel as="span">{strings.filterBar.labelGenre}</GroupLabel>
        <GenreDropdown
          selected={selectedGenres}
          onChange={onGenresChange}
          hasError={!!errors.genres}
        />
        {errors.genres ? (
          <FieldError role="alert">
            <TriangleAlert size={12} aria-hidden="true" /> {errors.genres}
          </FieldError>
        ) : (
          <FieldErrorHidden aria-hidden="true">&nbsp;</FieldErrorHidden>
        )}
      </Group>

      <Divider aria-hidden="true" />

      <Group>
        <GroupLabel as="label" htmlFor="ram-bar">
          {strings.filterBar.labelRam}
        </GroupLabel>
        <RamWrapper>
          <RamInput
            id="ram-bar"
            type="number"
            min="0.5"
            step="0.5"
            placeholder={strings.filterBar.ramPlaceholder}
            $hasError={!!errors.ram}
            value={ram}
            onChange={(e) => onRamChange(e.target.value)}
            aria-describedby={errors.ram ? 'bar-ram-error' : undefined}
          />
          {errors.ram ? (
            <FieldError id="bar-ram-error" role="alert" aria-hidden={!errors.ram}>
              {errors.ram}
            </FieldError>
          ) : (
            <FieldErrorHidden aria-hidden="true">&nbsp;</FieldErrorHidden>
          )}
        </RamWrapper>
      </Group>

      <Divider aria-hidden="true" />

      <AdvancedBtn
        type="button"
        $active={advancedOpen}
        onClick={onAdvancedToggle}
        aria-expanded={advancedOpen}
        aria-controls="advanced-panel"
      >
        <AdvancedIcon
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M3 4a1 1 0 011-1h12a1 1 0 010 2H4a1 1 0 01-1-1zm2 4a1 1 0 011-1h8a1 1 0 010 2H6a1 1 0 01-1-1zm3 4a1 1 0 011-1h2a1 1 0 010 2h-2a1 1 0 01-1-1z" />
        </AdvancedIcon>
        {strings.filterBar.advancedFilters}
        {activeTagCount > 0 && (
          <Badge
            $inActive={!advancedOpen}
            aria-label={strings.filterBar.ariaFiltersActive(activeTagCount)}
          >
            {activeTagCount}
          </Badge>
        )}
      </AdvancedBtn>

      <BtnGroup>
        <SubmitBtn
          type="submit"
          disabled={isLoading}
          aria-busy={isLoading}
        >
          {isLoading ? (
            <>
              <Spinner aria-hidden="true" />
              {strings.filterBar.submitting}
            </>
          ) : (
            <>
              <Gamepad2 size={16} aria-hidden="true" />
              {strings.filterBar.submit}
            </>
          )}
        </SubmitBtn>

        {hasResults && (
          <ResetBtn type="button" onClick={onReset}>
            <RotateCcw size={14} aria-hidden="true" />
            {strings.filterBar.reset}
          </ResetBtn>
        )}
      </BtnGroup>
    </Bar>
  );
}
