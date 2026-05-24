'use client';

import dynamic from 'next/dynamic';

function clientOnlyComponent<T = any>(importer: () => Promise<any>) {
  const DynamicComp = dynamic(importer, { ssr: false });
  return (props: T) => <DynamicComp {...props} />;
}

export const MainHeader = clientOnlyComponent(() => import('@/components/MainHeader/index'));
export const CFooterTitle = clientOnlyComponent(() => import('@/components/CFooter/CFooterTitle'));
export const CFooterDetail = clientOnlyComponent(() => import('@/components/CFooter/CFooterDetail'));
