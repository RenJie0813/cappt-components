import { useWindowSize } from 'islide-ui';
import React, { useEffect, useRef, useState } from 'react';

const RectDiv = ({
  hScal = 1,
  style = {},
  ...props
}: { hScal?: number } & React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>) => {
  const [height, setHeight] = useState('auto');
  const divRef = useRef<HTMLDivElement>(null);
  const ws = useWindowSize();

  useEffect(() => {
    setHeight(divRef.current.clientWidth * hScal + 'px');
  }, [ws]);

  return <div ref={divRef} {...props} style={{ ...style, height }} />;
};

export default RectDiv;
