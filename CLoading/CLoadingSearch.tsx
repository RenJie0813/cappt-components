import './CLoadingSearch.scss';

export function CLoadingSearch() {
  return (
    <div className='CLoadingSearch flex-column flex-center'>
      <img src={'/assets/img/loading.png'} />
      加载中，请稍候...
    </div>
  );
}
