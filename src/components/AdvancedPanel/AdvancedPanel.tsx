import { X } from 'lucide-react';
import { TAG_CATEGORIES } from '../../utils/gameUtils';
import { strings } from '../../i18n/ptBR';
import styles from './AdvancedPanel.module.css';

interface AdvancedPanelProps {
  selectedTags: string[];
  onTagsChange: (tags: string[]) => void;
  onClear: () => void;
}

function formatTagLabel(tag: string): string {
  return tag
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function AdvancedPanel({
  selectedTags,
  onTagsChange,
  onClear,
}: AdvancedPanelProps) {
  function toggleTag(tag: string) {
    onTagsChange(
      selectedTags.includes(tag)
        ? selectedTags.filter((t) => t !== tag)
        : [...selectedTags, tag],
    );
  }

  return (
    <aside
      id="advanced-panel"
      className={styles.panel}
      aria-label={strings.advancedPanel.ariaLabel}
      onClick={(e) => e.stopPropagation()}
    >
      
      <div className={styles.panelHeader}>
        <h2 className={styles.panelTitle}>{strings.advancedPanel.title}</h2>
        <button
          type="button"
          className={`${styles.clearBtn}${selectedTags.length === 0 ? ` ${styles.clearBtnHidden}` : ''}`}
          onClick={onClear}
          tabIndex={selectedTags.length === 0 ? -1 : 0}
        >
          <X size={13} aria-hidden="true" />
          {strings.advancedPanel.clearBtn(selectedTags.length)}
        </button>
      </div>

      
      <div className={styles.groups}>
        {Object.entries(TAG_CATEGORIES).map(([category, tags]) => (
          <div key={category} className={styles.group}>
            <h3 className={styles.groupTitle}>{category}</h3>
            <ul className={styles.tagList}>
              {tags.map((tag) => {
                const checked = selectedTags.includes(tag);
                return (
                  <li key={tag}>
                    <label
                      className={`${styles.tagLabel} ${checked ? styles.tagLabelChecked : ''}`}
                    >
                      <input
                        type="checkbox"
                        className={styles.checkbox}
                        checked={checked}
                        onChange={() => toggleTag(tag)}
                        aria-label={formatTagLabel(tag)}
                      />
                      <span className={styles.checkmark} aria-hidden="true" />
                      {formatTagLabel(tag)}
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </aside>
  );
}
