import { useIDrawer } from 'islide-ui';
import { CButton } from '../CButton';
import { goMember } from '../MemberModal';
import './index.scss';

function PPTDownloadTip({ open, onOk, onClose }) {
  return (
    <div className='PPTDownloadTip'>
      <h2 className='text1-18'>
        {open?.title || (
          <>
            当前文件类型
            <br /> 非专业版用户仅可免费下载{open?.times}次
          </>
        )}
      </h2>
      <p>{open?.content || '是否继续下载？'}</p>
      <div className='PPTDownloadTip-btns flex-row'>
        <CButton mode='white' size='large' onClick={onOk}>
          {open?.okText || '继续下载'}
        </CButton>
        <CButton
          mode='black'
          size='large'
          onClick={() => {
            onClose();
            open?.beforeGoMember();
            goMember();
          }}
        >
          升级专业版
          <span className='text1-12-500 tip'>无限次下载</span>
        </CButton>
      </div>
    </div>
  );
}

export function usePPTDownloadTipDrawer() {
  const [holder, showHolder] = useIDrawer((props) => <PPTDownloadTip {...props} />, {
    placement: 'bottom',
    height: 'unset',
    styles: { content: { background: 'transparent' } },
  });

  return [holder, showHolder];
}
