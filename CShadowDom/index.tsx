import { HTMLAttributes, useState } from 'react';
import { createPortal } from 'react-dom';
import './index.scss';

export function CShadowDom({
  mode = 'open',
  className = '',
  children,
  ...props
}: { mode?: ShadowRootMode } & HTMLAttributes<HTMLDivElement>) {
  const [shadowRoot, setShadowRoot] = useState<ShadowRoot>();

  return (
    <div
      className={'CShadowDom ' + className}
      ref={(e) => {
        if (e && !e.shadowRoot) {
          const shadowRoot = e?.attachShadow({ mode });
          setShadowRoot(shadowRoot);
        }
      }}
      {...props}
    >
      {shadowRoot && createPortal(children, shadowRoot)}
    </div>
  );
}
