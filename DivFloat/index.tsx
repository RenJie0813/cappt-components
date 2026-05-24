import { useEffect, useRef } from 'react';
import cs from 'classnames';
import _ from 'lodash';
import { useWindowSize } from 'islide-ui';
import { useStateMounted } from 'islide-ui';
import './index.scss';

export default function DivFloat({
  className = '',
  ...props
}: React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>) {
  const descRef = useRef<HTMLDivElement>(null);
  const [show, setShow] = useStateMounted(false);
  const [disable, setDisable] = useStateMounted(false);
  const ws = useWindowSize();

  useEffect(() => {
    if (descRef.current?.parentElement.className.indexOf('DivFloat') > -1) {
      setDisable(true);
      return;
    }
    const scroll = _.throttle(
      () => {
        setShow(window.scrollY + window.innerHeight > descRef.current?.offsetTop + (ws.mb ? 60 : 100));
      },
      200,
      { leading: true, trailing: true },
    );
    window.addEventListener('scroll', scroll);
    setTimeout(() => scroll());
    return () => window.removeEventListener('scroll', scroll);
  }, [ws.mb]);

  return <div className={cs(className, { DivFloat: !disable, 'float-up': show })} ref={descRef} {...props} />;
}
