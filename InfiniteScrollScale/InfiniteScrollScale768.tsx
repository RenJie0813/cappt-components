import { InfiniteScrollLine } from '.';
import './InfiniteScrollScale768.scss';

export default function InfiniteScrollScale768({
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
      <div className={`InfiniteScrollScale768  InfiniteScrollScale-${maskTheme}  ` + className} {...props}>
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
