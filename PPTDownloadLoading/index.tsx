import { useIDrawer } from 'islide-ui';

export function PPTDownloadLoading({
  style = {},
  children = null,
}: {
  style?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  return (
    <div
      className='PPTDownloadLoading'
      style={{ padding: '70px 0', textAlign: 'center', background: '#fff', borderRadius: '20px 20px 0 0', ...style }}
    >
      <img src={'/assets/img/loading.png'} style={{ width: 80, marginBottom: 28 }} />
      <div className='text2-14'>下载进行中，即刻就绪…</div>
      {children}
    </div>
  );
}

export function usePPTDownloadLoadingDrawer() {
  const [holder, showHolder] = useIDrawer((props) => <PPTDownloadLoading {...props} />, {
    placement: 'bottom',
    height: 'unset',
    styles: { content: { background: 'transparent' } },
  });

  const closeHolder = () => {
    holder?.props?.onClose();
  };

  return [holder, showHolder, closeHolder];
}
