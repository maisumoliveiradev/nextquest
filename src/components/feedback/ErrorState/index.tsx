import { AlertTriangle } from 'lucide-react';
import { strings } from '../../../i18n/ptBR';
import { Wrapper, Icon, Message, Hint } from '../styles';

export interface ErrorStateProps {
  message: string;
}

export function ErrorState({ message }: ErrorStateProps) {
  return (
    <Wrapper role="alert">
      <Icon as={AlertTriangle} size={48} strokeWidth={1.5} aria-hidden="true" />
      <Message>{strings.states.error.message}</Message>
      <Hint>{message}</Hint>
      <Hint>{strings.states.error.hint}</Hint>
    </Wrapper>
  );
}
