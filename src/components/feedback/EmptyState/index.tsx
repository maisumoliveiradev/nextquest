import { Gamepad2 } from 'lucide-react';
import { strings } from '../../../i18n/ptBR';
import { Wrapper, Icon, Message, Hint, TipsList } from '../styles';

export function EmptyState() {
  return (
    <Wrapper role="status" aria-live="polite">
      <Icon as={Gamepad2} size={48} strokeWidth={1.5} aria-hidden="true" />
      <Message>{strings.states.empty.message}</Message>
      <Hint>{strings.states.empty.hint}</Hint>
      <TipsList>
        {strings.states.empty.tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </TipsList>
    </Wrapper>
  );
}
