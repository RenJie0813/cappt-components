import { Empty, EmptyProps } from 'antd';
import { CSSProperties } from 'react';
import './index.scss';
import { APP_CONFIG } from '@/app.config';

export function AIPPTEmpty({
  type = 'project',
  text = '',
  children,
  imgHeight = 140, //72
  className = '',
  ...props
}: {
  type?:
    | 'project'
    | 'search'
    | 'searchMB'
    | 'netWork'
    | 'projectMB'
    | 'recycle'
    | 'panelSlide'
    | 'file'
    | 'weChatUpload';
  text?: React.ReactNode;
  children?: any;
  imgHeight?: number;
} & EmptyProps) {
  const typeList: Record<string, { url: string; text: string; height?: number; textStyle?: CSSProperties }> = {
    projectMB: {
      url: require(`./empty_project_MB.png`).default.src,
      text: '暂无项目',
    },
    project: {
      url: require(`./empty_project.png`).default.src,
      text: '暂无项目',
    },
    file: {
      url: require(`./empty_project.png`).default.src,
      text: '暂无文件',
    },
    searchMB: {
      url: require(`./empty_search_MB.png`).default.src,
      height: 148,
      text: '搜索无结果',
    },
    search: {
      url: require(`./empty_search.png`).default.src,
      text: '搜索无结果',
    },
    netWork: {
      url: require(`./empty_404.png`).default.src,
      text: '网络连接失败',
    },
    recycle: {
      url: require(`./empty_recycle.png`).default.src,
      text: '回收站空空如也',
    },
    panelSlide: {
      url: require(`./empty_panel_slide.png`).default.src,
      text: '当前页请通过「换肤」替换',
    },
    weChatUpload: {
      url: APP_CONFIG.getImgUrl('home/mini-code.png'),
      text: '让聊天文件“跨端”接力',
      textStyle: { color: 'var(--text-1)', fontSize: 13, fontWeight: 500 },
    },
  };
  return (
    <Empty
      className={'AIPPTEmpty  ' + className}
      image={typeList[type]?.url}
      description={
        <span className={'text2-12'} style={typeList[type]?.textStyle}>
          {text || typeList[type]?.text}
        </span>
      }
      styles={{ image: { height: typeList[type]?.height || imgHeight } }}
      {...props}
    >
      {children}
    </Empty>
  );
}
