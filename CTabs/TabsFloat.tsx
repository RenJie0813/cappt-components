import { Tabs, TabsProps } from 'antd';
import { useEffect, useRef, useState } from 'react';
import './TabsFloat.scss';
import cs from 'classnames';
import { useStateMounted } from 'islide-ui';

export default function TabsFloat({ render, defaultActiveKey, items, className, ...props }: { render } & TabsProps) {
  const [tab, setTab] = useStateMounted(defaultActiveKey || items[0]?.key);
  const [tabData, setTabData] = useStateMounted(items[0]);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [animClass, setAnimClass] = useStateMounted('hide-down');

  useEffect(() => {
    const tabEls = tabsRef.current?.querySelectorAll('.TabsFloat-tabs .ant-tabs-tab') || [];
    tabEls.forEach((it: any, i) => {
      it.mouseenterEvent = () => {
        setTab(items?.[i].key);
      };
      it.addEventListener('mouseenter', it.mouseenterEvent);
    });
    return () => tabEls.forEach((it: any) => it.removeEventListener('mouseenter', it.mouseenterEvent));
  }, [items]);

  useEffect(() => {
    setTimeout(() => {
      setTabData(items.find((it) => it.key == tab) || items[0]);
      setAnimClass('show-up');
    }, 400);
    return () => setAnimClass('hide-down');
  }, [tab, items]);

  return (
    <div ref={tabsRef} className={cs('TabsFloat', className)}>
      <Tabs
        centered
        className={'TabsFloat-tabs'}
        activeKey={tab}
        onChange={(e) => setTab(e)}
        items={items?.map((it) => ({ key: it.key, label: it.label }))}
        {...props}
      />
      <div className={`TabsFloat-tab ${animClass}`}>{tabData && render(tabData)}</div>
    </div>
  );
}
