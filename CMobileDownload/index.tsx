import { useIDrawer, IDrawer } from 'islide-ui';
import { PPTDownloadLoading } from '@/components/PPTDownloadLoading';
import { CButton } from '@/components/CButton';
import { useState } from 'react';
import './index.scss';

export function CMobileDownload({ onClose, cancelConfirm = true, controllerRef, ...props }) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleCancel = () => {
    if (!cancelConfirm) {
      // 取消下载
      controllerRef.current?.abort();
      onClose?.();
      return;
    }
    setConfirmOpen(true);
  };

  const handleConfirmCancel = () => {
    setConfirmOpen(false);
    // 取消下载
    controllerRef.current?.abort();
    onClose?.();
  };

  return (
    <>
      <PPTDownloadLoading style={{ padding: '44px 0' }}>
        <CButton
          mode={'white'}
          shape='round'
          style={{ width: 160, height: 48, marginTop: 28, fontSize: 15 }}
          onClick={handleCancel}
        >
          取消下载
        </CButton>
      </PPTDownloadLoading>
      <IDrawer
        open={confirmOpen}
        placement='bottom'
        height={171}
        styles={{ content: { background: 'transparent' }, mask: { opacity: '0.7' } }}
        closable={false}
      >
        <div className='CMobileDownload-confirm'>
          <div>确定要取消下载吗？</div>
          <div className='flex-center' style={{ gap: '12px' }}>
            <CButton mode={'white'} shape='round' onClick={() => setConfirmOpen(false)}>
              取消
            </CButton>
            <CButton shape='round' onClick={handleConfirmCancel}>
              确定
            </CButton>
          </div>
        </div>
      </IDrawer>
    </>
  );
}
export function useMobileDownloadDrawer({
  controllerRef,
  cancelConfirm = true,
}: {
  controllerRef;
  cancelConfirm?: boolean;
}) {
  const [holderDrawer, showDrawer, closeDrawer] = useIDrawer(
    (props) => <CMobileDownload {...props} cancelConfirm={cancelConfirm} controllerRef={controllerRef} />,
    {
      placement: 'bottom',
      maskClosable: false,
      closable: false,
      styles: { content: { background: 'transparent' }, mask: { opacity: '0.7' } },
      height: 'unset',
      push: false,
    },
  );
  return [holderDrawer, showDrawer, closeDrawer];
}
