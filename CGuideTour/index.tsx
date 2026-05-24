import { ConfigProvider, Tour, TourProps } from 'antd';
import './index.scss';
import { useEffect, useMemo, useState } from 'react';
import IcLeft from './Arrow_Left_white_16.svg';
import IcRight from './Arrow_Right_black_16.svg';
import { CGuideGif } from './CGuideGif';

type StepsProps = { targetNameIndex: string } & TourProps;

export function CGuideTour({ steps, storageKey, ...props }: { steps: StepsProps[]; storageKey: any } & TourProps) {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(() => !localStorage.getItem(storageKey));
  const [currentRect, setCurrentRect] = useState<DOMRect>();
  const steps_ = useMemo(
    () =>
      steps.map((item, index) => {
        return {
          prevButtonProps: {
            children: (
              <div className={'cappt-guide-prevButton'}>
                <IcLeft color='var(--white)' />
              </div>
            ),
          },
          nextButtonProps: {
            children: (
              <div className={'cappt-guide-nextButton'}>
                {/* {index + 1 == steps?.length ? (
                  <IcRight style={{ transform: 'rotate(90deg)' }} color='var(--blue)' />
                ) : (
                  <IcRight color='var(--blue)' />
                )} */}
                <IcRight color='var(--blue)' />
              </div>
            ),
          },
          className: `cappt-guide`,
          target: () => document.getElementsByClassName(storageKey + item?.targetNameIndex)[0],
          ...item,
        };
      }),
    [steps, storageKey],
  );

  useEffect(() => {
    setCurrentRect(steps_[current]?.target()?.getBoundingClientRect());
  }, [steps_, current]);

  const handleFinish = () => {
    setOpen(false);
    localStorage.setItem(storageKey, '1');
  };

  return (
    <ConfigProvider
      theme={{
        token: { colorBgElevated: '#5669EC', borderRadius: 16 },
      }}
    >
      <Tour
        onChange={(e) => setCurrent(e)}
        current={current}
        open={open}
        onClose={handleFinish}
        mask={false}
        closeIcon={false}
        type='default'
        scrollIntoViewOptions={true}
        zIndex={2000}
        steps={steps_ as any}
        indicatorsRender={(current, total) => (
          <span style={{ opacity: 0.5, fontSize: 12 }}>
            <span style={{ cursor: 'pointer' }} onClick={handleFinish}>
              跳过
            </span>
            （{current + 1} / {total}）
          </span>
        )}
        {...props}
      />
      {open && !!currentRect && (
        <CGuideGif
          className={'CGuideTour-site'}
          style={{
            left: currentRect?.x + currentRect?.width / 2,
            top: currentRect?.y + currentRect?.height / 2,
          }}
          // onClick={(e) => setCurrent((v) => v + 1)}
        />
      )}
    </ConfigProvider>
  );
}
