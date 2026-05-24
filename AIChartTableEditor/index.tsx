import { AIChartDataType } from "@/app/workspace/ppt/WPSlideGenerate/WPAIChartPageEdit";
import { useEffect, useMemo } from "react";
import './index.scss';
import { ISelect } from "islide-ui";
import Chart_BarPlot from '@/assets/workspace/Chart_BarPlot.svg';
import Chart_ColumnPlot from '@/assets/workspace/Chart_ColumnPlot.svg';
import Chart_LinePlot from '@/assets/workspace/Chart_LinePlot.svg';
import Chart_PiePlot from '@/assets/workspace/Chart_PiePlot.svg';
import Chart_Ring from '@/assets/workspace/Chart_Ring.svg';
import TableEditor, { CellData } from "../CTableEditor";
import { uniqBy, cloneDeep } from 'lodash';

// 图表类型
export enum CHART_TYPE_ENUM {
  Bar = 'Bar',
  Line = 'Line',
  Column = 'Column',
  Pie = 'Pie',
  Doughnut = 'Doughnut'
}

export const CHART_TYPE_LIST = [
  { value: CHART_TYPE_ENUM.Bar, icon: <Chart_BarPlot />, label: '条形图' },
  { value: CHART_TYPE_ENUM.Column, icon: <Chart_ColumnPlot />, label: '柱状图' },
  { value: CHART_TYPE_ENUM.Line, icon: <Chart_LinePlot />, label: '折线图' },
  { value: CHART_TYPE_ENUM.Pie, icon: <Chart_PiePlot />, label: '饼图' },
  { value: CHART_TYPE_ENUM.Doughnut, icon: <Chart_Ring />, label: '圆环图' }
]

export const CHART_LINE_TYPES = [CHART_TYPE_ENUM.Bar, CHART_TYPE_ENUM.Column, CHART_TYPE_ENUM.Line];
export const CHART_PIE_TYPES = [CHART_TYPE_ENUM.Pie, CHART_TYPE_ENUM.Doughnut];

type WPAIChatEditorProps = {
  value: AIChartDataType;
  onChange: (value: AIChartDataType) => void;
  disabled?: boolean;
  onScrollEnd,
  onMobileMenuChange?: (open: boolean) => void;
}

export const WPAIChatTableEditor = ({
  value,
  onChange,
  disabled,
  onScrollEnd,
  onMobileMenuChange,
}: WPAIChatEditorProps) => {

  useEffect(() => {
    if (!value.graphic) onChange({ ...value, graphic: { type: CHART_TYPE_LIST[0].value, data: [] } });
  }, [])

  const isLineChart = useMemo(() => CHART_LINE_TYPES.includes(value?.graphic?.type as CHART_TYPE_ENUM), [value?.graphic?.type])

  const categorys = useMemo(() => uniqBy(value.graphic.data, f => f.category).map(m => m.category), [value]);
  const sigleCategory = useMemo(() => value.graphic?.axis?.[value.graphic?.xField === 'value' ? 'x' : 'y'].title, [value]);
  const items = useMemo(() => uniqBy(value.graphic.data, f => f.item).map(m => m.item), [value]);

  useEffect(() => {
    if (categorys?.length === 1 && value.graphic.colorField) {
      const v: AIChartDataType = cloneDeep(value);
      delete v.graphic.colorField;
      v.graphic.data = v.graphic.data?.map(m => {
        delete m.category;
        return m;
      })
      onChange(v);
    }
  }, [categorys?.length])

  const grid = useMemo(() => {
    const result = [];
    result.push([{ value: undefined, type: 'category', readOnly: true }].concat(categorys.map(g => ({ value: categorys?.length === 1 ? sigleCategory : g, type: 'category', className: 'bg' }))));
    items.forEach(k => {
      const itemRes = [{ value: k as number | string, type: 'item', className: 'bg' }];
      categorys.forEach(g => {
        itemRes.push({ value: value.graphic.data.find(f => f.item === k && f.category === g)?.value, type: 'value', className: '' });
      })
      result.push(itemRes);
    })
    return result;
  }, [value])

  // 变更数据
  const onCellsChanged = (changes: CellData[]) => {
    if (!changes?.length) return;
    const val: AIChartDataType = cloneDeep(value);
    changes?.forEach(data => {
      // category
      if (data.type === 'category') {
        if (categorys?.length === 1) {
          val.graphic.axis[val.graphic?.xField === 'value' ? 'x' : 'y'].title = data.value?.toString();
        } else {
          const oldValue = categorys[data.col - 1];
          val.graphic.data.forEach(item => {
            if (item.category === oldValue) {
              item.category = data.value?.toString();
            }
          });
        }
      }
      // item
      else if (data.type === 'item') {
        const oldItem = items[data.row - 1];
        val.graphic.data.forEach(item => {
          if (item.item === oldItem) {
            item.item = data.value?.toString();
          }
        });
      }
      // value
      else {
        const item = items[data.row - 1];
        const category = categorys[data.col - 1];
        const v = !isNaN(parseFloat(data.value?.toString())) ? Number(data.value) : data.value as undefined | number;
        const dataItem = val.graphic.data.find(
          f => f.item === item && f.category === category
        );
        if (dataItem) {
          dataItem.value = v;
        } else {
          val.graphic.data.push({
            category,
            item,
            value: v
          })
        }
      }
    })
    onChange(val);
  }

  const defaultCategory = (value: AIChartDataType): AIChartDataType => {
    if (!value.graphic.colorField) {
      value.graphic.colorField = 'category';
    }
    if (value.graphic.data.some(s => !s.category)) {
      value.graphic.data.forEach(item => {
        item.category = sigleCategory;
      })
    }
    return value;
  }

  const generateUniqueName = (prefix: string, existingNames: any[], maxIndex = 99) => {
    let index = existingNames.length + 1;
    while (existingNames.some(s => s === prefix + index) && index <= maxIndex) {
      index++;
    }
    return prefix + index;
  };

  const addRowOrCol = (type: 'row' | 'col', insertIndex?: number) => {
    const isRow = type === 'row';
    const prefix = isRow ? '类别' : '系列';
    const val: AIChartDataType = cloneDeep(value);
    if (!isRow) defaultCategory(val);
    const newName = generateUniqueName(prefix, isRow ? items : categorys);
    if (isRow) {
      if (insertIndex !== undefined) {
        const newData: any[] = [];
        categorys.forEach((category) => {
          const categoryData = val.graphic.data.filter(d => d.category === category);
          categoryData.splice(insertIndex, 0, {
            item: newName,
            value: undefined,
            category: category
          });
          newData.push(...categoryData);
        });
        val.graphic.data = newData;
      } else {
        categorys.forEach((category) => {
          val.graphic.data.push({
            item: newName,
            value: undefined,
            category: category
          });
        });
      }
      // 当最后一行插入数据时候，滚动到最下面
      if ((insertIndex === grid?.length || !insertIndex)) {
        onScrollEnd();
      }
    } else {
      if (insertIndex !== undefined) {
        const insertPosition = insertIndex * items.length;
        items.forEach((item, idx) => {
          val.graphic.data.splice(insertPosition + idx, 0, {
            item,
            value: undefined,
            category: newName
          });
        });
      } else {
        items.forEach((item) => {
          val.graphic.data.push({ item, value: undefined, category: newName });
        });
      }
    }

    onChange(val);
  };

  const deleteRowOrCol = (type: 'row' | 'col', index: number) => {
    const isRow = type === 'row';
    const val: AIChartDataType = cloneDeep(value);
    if (isRow) {
      const deleteItem = items[index];
      val.graphic.data = val.graphic.data.filter(f => f.item !== deleteItem);
    } else {
      const deleteCategory = categorys[index];
      val.graphic.data = val.graphic.data.filter(f => f.category !== deleteCategory);
    }
    onChange(val);
  };

  const chartTypeList = useMemo(() => {
    if (CHART_LINE_TYPES.includes(value.graphic?.type as CHART_TYPE_ENUM)) {
      return CHART_TYPE_LIST.filter(f => CHART_LINE_TYPES.includes(f.value));
    } else {
      return CHART_TYPE_LIST.filter(f => CHART_PIE_TYPES.includes(f.value));
    }
  }, [value.graphic?.type])

  return <div className={'AiChartTableEditor'}>
    <div className="table-container">
      <div className="title">
        <ISelect
          popupClassName="inset-dropdown"
          disabled={disabled}
          variant={'borderless'}
          fontSize={13}
          placement={'bottomLeft'}
          popupMatchSelectWidth={false}
          value={value.graphic?.type}
          onChange={(e) => onChange({ ...value, graphic: { ...value.graphic, type: e } })}
          options={chartTypeList}
          onClick={(e) => {
            // 阻止事件冒泡，避免触发关闭 Drawer 的逻辑
            e.stopPropagation();
          }}
        />
      </div>
      <TableEditor
        grid={grid}
        onCellsChanged={onCellsChanged}
        showAddCol={isLineChart}
        showAddRow={true}
        enableColOperations={isLineChart}
        value={value}
        scroll={{ x: true }}
        onChange={onChange}
        deleteRowOrCol={deleteRowOrCol}
        addRowOrCol={addRowOrCol}
        onMobileMenuChange={onMobileMenuChange}
      />
    </div>
  </div>
}
