import './DrawerHeaderMB.scss';
import IcLeft from '@/assets/workspaceMB/Left_b.svg';

export const DrawerHeaderMB = ({
  title,
  onBack,
  children,
  className,
  ...props
}: {
  title: string;
  onBack: () => void;
  className?;
} & React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className={'DrawerHeaderMB ' + className} {...props}>
      <IcLeft onClick={onBack} />
      <div className='DrawerHeaderMB-title text1-16'>{title}</div>

      <div className='DrawerHeaderMB-children'>{children}</div>
    </div>
  );
};
