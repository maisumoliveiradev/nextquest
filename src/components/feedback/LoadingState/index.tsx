import { strings } from '../../../i18n/ptBR';
import { Wrapper, LoadingPulse, Message, Hint } from '../styles';

export function LoadingState() {
  return (
    <Wrapper role="status" aria-live="polite">
      <LoadingPulse aria-hidden="true">
        <span />
        <span />
        <span />
      </LoadingPulse>
      <Message>{strings.states.loading.message}</Message>
      <Hint>{strings.states.loading.hint}</Hint>
    </Wrapper>
  );
}
