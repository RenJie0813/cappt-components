import { useEffect, useState } from "react";

// 内联 SVG 组件，可以动态改变颜色
export function CIconSvg({ src, color, className, width = 20, height = 20 }: { src: string; color: string; className?: string, width?: number; height?: number }) {
  const [svgContent, setSvgContent] = useState<string>('');

  useEffect(() => {
    fetch(src)
      .then(res => res.text())
      .then(text => {
        // 替换 SVG 中的颜色属性
        const modifiedSvg = text
          .replace(/fill="[^"]*"/g, `fill="${color}"`)
          .replace(/stroke="[^"]*"/g, `stroke="${color}"`);
        setSvgContent(modifiedSvg);
      })
      .catch(err => console.error('Failed to load SVG:', err));
  }, [src, color]);

  return (
    <div
      className={className}
      style={{ width, height, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
      dangerouslySetInnerHTML={{ __html: svgContent }}
    />
  );
}