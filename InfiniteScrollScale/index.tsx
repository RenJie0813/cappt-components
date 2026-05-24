import { withPlatform } from '@/components/with/withPlatform';
import { loadComponents } from '@/utils/loadComponents';
import './index.scss';

export default withPlatform({
  InfiniteScrollScale,
  ...loadComponents((require as any).context('.', false, /\.tsx$/)),
});

export function InfiniteScrollScale({
  interval = 100,
  maskTheme = 'dark',
  lineClassName = '',
  className = '',
  children,
  ...props
}: {
  interval?: number;
  lineClassName?: string;
  maskTheme?: 'dark' | 'light' | 'grey-white' | '';
} & React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>) {
  if (!!children && Array?.isArray(children))
    return (
      <div className={`InfiniteScrollScale  InfiniteScrollScale-${maskTheme}  ` + className} {...props}>
        <InfiniteScrollLine interval={interval} className={lineClassName}>
          {children.slice(0, children.length / 3)}
        </InfiniteScrollLine>
        <InfiniteScrollLine interval={interval} className={lineClassName} moveDirection={'right'}>
          {children.slice(children.length / 3, (children.length / 3) * 2)}
        </InfiniteScrollLine>
        <InfiniteScrollLine interval={interval} className={lineClassName}>
          {children.slice((children.length / 3) * 2)}
        </InfiniteScrollLine>
      </div>
    );
}

export function InfiniteScrollLine({
  interval = 100,
  className = '',
  style = {},
  moveDirection = 'left',
  children,
}: { moveDirection?: 'left' | 'right'; interval?: number } & React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
>) {
  return (
    <div
      className={`InfiniteScrollLine InfiniteScrollLine-${moveDirection} flex-start ` + className}
      style={{ ...style, animationDuration: `${interval}s` }}
    >
      {children}
      {children}
    </div>
  );
}
