export interface AdvancedFiltersProps {
  selectedTags: string[];
  onTagsChange: (tags: string[]) => void;
  onClear: () => void;
}
