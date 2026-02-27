import { X } from 'lucide-react';
import { TAG_CATEGORIES } from '../../utils/tagCategories';
import { strings } from '../../../../i18n/ptBR';
import type { AdvancedFiltersProps } from './types';
import {
  Panel, PanelHeader, PanelTitle, ClearBtn,
  Groups, Group, GroupTitle, TagList, TagLabel, Checkmark, HiddenCheckbox,
} from './styles';

function formatTagLabel(tag: string): string {
  return tag
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function AdvancedFilters({
  selectedTags,
  onTagsChange,
  onClear,
}: AdvancedFiltersProps) {
  function toggleTag(tag: string) {
    onTagsChange(
      selectedTags.includes(tag)
        ? selectedTags.filter((t) => t !== tag)
        : [...selectedTags, tag],
    );
  }

  return (
    <Panel
      id="advanced-panel"
      aria-label={strings.advancedPanel.ariaLabel}
      onClick={(e) => e.stopPropagation()}
    >
      <PanelHeader>
        <PanelTitle>{strings.advancedPanel.title}</PanelTitle>
        <ClearBtn
          type="button"
          $hidden={selectedTags.length === 0}
          onClick={onClear}
          tabIndex={selectedTags.length === 0 ? -1 : 0}
        >
          <X size={13} aria-hidden="true" />
          {strings.advancedPanel.clearBtn(selectedTags.length)}
        </ClearBtn>
      </PanelHeader>

      <Groups>
        {Object.entries(TAG_CATEGORIES).map(([category, tags]) => (
          <Group key={category}>
            <GroupTitle>{category}</GroupTitle>
            <TagList>
              {tags.map((tag) => {
                const checked = selectedTags.includes(tag);
                return (
                  <li key={tag}>
                    <TagLabel $checked={checked}>
                      <HiddenCheckbox
                        checked={checked}
                        onChange={() => toggleTag(tag)}
                        aria-label={formatTagLabel(tag)}
                      />
                      <Checkmark aria-hidden="true" />
                      {formatTagLabel(tag)}
                    </TagLabel>
                  </li>
                );
              })}
            </TagList>
          </Group>
        ))}
      </Groups>
    </Panel>
  );
}
