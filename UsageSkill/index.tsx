import IcTips from './Tips.svg';
import IcClose from './Close.svg';
import { IModal, ITooltip } from 'islide-ui';
import { useEffect, useState } from 'react';
import KeyboardCtrl from '@/app/workspace/ppt/components/KeyboardCtrl';
import KeyboardAlt from '@/app/workspace/ppt/components/KeyboardAlt';
import { CButton } from '../CButton';
import LazyImage from '../LazyImage';
import { getPlatforms, PlatformEnum } from '../with/withPlatform';
import { APP_CONFIG } from '@/app.config';
import './index.scss';

export function UsageSkill() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className={'WorkSpaceTools-content-item'} onClick={() => setOpen(true)}>
        <IcTips />
        使用技巧
      </div>
      <UsageSkillModal open={open} setOpen={setOpen} />
    </>
  );
}

function UsageSkillModal({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
  const [index, setIndex] = useState(0);
  const isMac = getPlatforms().includes(PlatformEnum.MAC);

  useEffect(() => {
    setIndex(0);
  }, [open]);

  const data = [
    {
      title: '穿透选中组合内元素',
      desc: (
        <span>
          选择元素时，按住「
          <KeyboardAlt />
          」键，可快速穿透组合，选中单一元素。
        </span>
      ),
      img: APP_CONFIG.getImgUrl('UsageSkill/GuideDeepSelectGroup.png'),
      imgMac: APP_CONFIG.getImgUrl('UsageSkill/GuideDeepSelectGroupMAC.png'),
    },
    {
      title: '灵活调整「内容条目」数量',
      desc: '通过「美化」→「更多数量级」可增减「内容条目」数量，系统将自动适配布局。',
      img: APP_CONFIG.getImgUrl('UsageSkill/DiagramMoreAmount.png'),
    },
    {
      title: '智能拖拽换位',
      desc: '想要调整顺序？选中元素&组合后，点击下方「互换」按钮，即可进入置换状态；直接拖拽目标到新位置，释放鼠标即可完成位置互换。',
      img: APP_CONFIG.getImgUrl('UsageSkill/DragAndSwap.png'),
    },
    {
      title: '画布缩放',
      desc: (
        <span>
          按住「
          <KeyboardCtrl />
          」并滑动鼠标滚轮，可自由调整画布大小，适配你的最佳创作视角！
        </span>
      ),
      img: APP_CONFIG.getImgUrl('UsageSkill/ZoomingDrawingBoard.webp'),
      imgMac: APP_CONFIG.getImgUrl('UsageSkill/ZoomingDrawingBoardMAC.webp'),
    },
    {
      title: '跨应用粘贴图片',
      desc: (
        <span>
          使用「截图」或者「复制」任意图片，可直接在选择目标图形后，「
          <KeyboardCtrl />
          +V」粘贴进目标形状噢！
        </span>
      ),
      img: APP_CONFIG.getImgUrl('UsageSkill/GuideCopyImage.png'),
      imgMac: APP_CONFIG.getImgUrl('UsageSkill/GuideCopyImageMAC.png'),
    },
    {
      title: '文本框排版',
      desc: '文本框支持选择贴合文本/溢出缩排/自由调整三种排版方式，便捷修改文字排版效果。',
      img: APP_CONFIG.getImgUrl('UsageSkill/TextBox.webp'),
    },
    {
      title: '编辑母版',
      desc: '双击PPT背景或点击背景按钮进入母版编辑模式，保存编辑后自动更新，告别逐页修改。',
      img: APP_CONFIG.getImgUrl('UsageSkill/ReplaceTheMasterTemplate.webp'),
    },
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowRight', 'ArrowDown'].includes(e.key) && index < data.length - 1) {
        setIndex(index + 1);
      } else if (['ArrowLeft', 'ArrowUp'].includes(e.key) && index > 0) {
        setIndex(index - 1);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [index]);

  return (
    <IModal
      className='UsageSkillModal'
      open={open}
      onCancel={() => setOpen(false)}
      closeIcon={<IcClose />}
      styles={{ content: { borderRadius: 20 } }}
    >
      <div className={'UsageSkillModal-content'}>
        <div className={'UsageSkillModal-content-items flex-row'} style={{ transform: `translateX(-${index * 100}%)` }}>
          {data.map((item, i) => (
            <div className={'UsageSkillModal-content-item'} key={i}>
              <LazyImage src={(isMac && item.imgMac) || item.img} alt={item.title} />
              <div className={'UsageSkillModal-content-item-text'}>
                <div className={'UsageSkillModal-content-item-text-title flex-between'}>
                  <h3 className='ellipsis'>{item.title}</h3>
                  <span>
                    {index + 1}/{data.length}
                  </span>
                </div>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className={'UsageSkillModal-content-footer flex-row'}>
          <div className='UsageSkillModal-content-footer-pagination flex-row'>
            {data.map((item, i) => (
              <ITooltip title={item.title} placement='top' arrow={true} key={i} align={{ offset: [0, -10] }}>
                <div className={index === i ? 'active' : ''} onClick={() => setIndex(i)} />
              </ITooltip>
            ))}
          </div>
          <CButton
            mode='white'
            size={'less'}
            onClick={() => setIndex(index - 1)}
            style={{ display: index === 0 ? 'none' : 'block' }}
          >
            上一个
          </CButton>
          <CButton size={'less'} onClick={() => (index === data.length - 1 ? setOpen(false) : setIndex(index + 1))}>
            {index === data.length - 1 ? '我知道了' : '下一个'}
          </CButton>
        </div>
      </div>
    </IModal>
  );
}
