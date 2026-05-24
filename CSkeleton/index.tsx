import React from 'react';
import './index.scss';

export interface CSkeletonProps {
  /** 单个骨架的图片 URL */
  skeletonImage?: string;
  /** 网格布局配置 */
  grid?: {
    /** 重复次数，为1时显示单个 */
    count?: number;
    /** 列配置，如 'repeat(auto-fill, minmax(275px, 1fr))' */
    columns?: string;
    /** 间距 */
    gap?: string | number;
  };
  /** 自定义样式 */
  styles?: {
    /** 容器样式（包含尺寸配置） */
    container?: React.CSSProperties;
    /** 内层包装器样式 */
    wrapper?: React.CSSProperties;
    /** 项目样式 */
    item?: React.CSSProperties;
    gradient?: React.CSSProperties;
  };
  /** 自定义类名 */
  className?: string;
}

export const CSkeleton: React.FC<CSkeletonProps> = ({
  skeletonImage,
  grid = {
    count: 8,
    columns: 'repeat(auto-fill, minmax(275px, 1fr))',
    gap: 24,
  },
  styles = {},
  className,
}) => {
  // 合并默认值
  const gridConfig = { count: 8, columns: 'repeat(auto-fill, minmax(275px, 1fr))', gap: 24, ...grid };
  const isSingle = gridConfig.count === 1;

  const containerStyle: React.CSSProperties = {
    width: '100%', // 默认宽度
    ...styles.container,
  };

  // 基础网格样式（仅在count > 1时应用）
  const baseGridStyle: React.CSSProperties = !isSingle
    ? {
        gridTemplateColumns: gridConfig.columns,
        gridGap: gridConfig.gap,
      }
    : {};

  // 内层容器样式，先应用基础样式，再应用用户自定义样式
  const wrapperStyle: React.CSSProperties = {
    ...baseGridStyle,
    ...styles.wrapper,
  };

  // 渐变样式（固定颜色）
  const gradientStyle: React.CSSProperties = {
    ...styles.gradient,
    background: 'linear-gradient(to bottom, rgba(255, 255, 255, 0), rgba(255, 255, 255, 1))',
  };

  const renderSkeletonItems = () => {
    return Array.from({ length: gridConfig.count }, (_, index) => (
      <div key={index} className='skeleton-item' style={styles.item}>
        {skeletonImage ? (
          <img src={skeletonImage} alt={`skeleton-${index}`} className='skeleton-image' />
        ) : (
          <div className='default-skeleton' />
        )}
      </div>
    ));
  };

  return (
    <div
      className={`skeleton-container ${isSingle ? 'single-mode' : 'grid-mode'} ${className || ''}`}
      style={containerStyle}
    >
      <div className={isSingle ? 'skeleton-single' : 'skeleton-grid'} style={wrapperStyle}>
        {renderSkeletonItems()}
      </div>

      {<div className='gradient-mask' style={gradientStyle} />}
    </div>
  );
};
