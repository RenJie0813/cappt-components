import IcSend from './SendButtonIcon.svg';
import cs from 'classnames';
import './SendButton.scss';

export default function SendButton({
  className = '',
  disabled,
  onClick,
  ...props
}: { disabled? } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cs('SendButton', { 'SendButton-disabled': disabled }, className)}
      onClick={(e) => !disabled && onClick(e)}
      {...props}
    >
      <IcSend />
    </div>
  );
}
