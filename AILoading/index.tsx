import './index.scss';

export function AILoading({
  className = '',
  type = 'gc',
  scale = null,
  animation = true,
}: {
  className?;
  type?: 'idle' | 'gc';
  scale?: number;
  animation?: boolean;
  style?: any;
}) {
  let styles: any = { flexShrink: 0, transform: `scale(${scale})` };
  if (!animation) styles = { ...styles, animation: 'none' };
  return <div className={`AILoading AILoading-${type} ${className}`} style={styles} />;
}

export function AILoadingRota({ scale = null, animation = false }: { scale?: number; animation?: boolean }) {
  let styles: any = { flexShrink: 0, transform: `scale(${scale})` };
  if (!animation) styles = { ...styles, animation: 'none' };
  return (
    <div className={'AILoadingRota'} style={styles}>
      <img src={'/assets/img/Logo.png'} />
    </div>
  );
}
