import { HTMLAttributes, ReactNode, useMemo, useRef } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  MouseSensor,
  useSensor,
  useSensors,
  rectIntersection,
} from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import './SortableOverlayList.scss';

export function SortableOverlayList({
  className = '',
  items,
  onChange,
  itemKey = 'id',
  renderItem,
  onDragStart,
  disableDrag,
  ...props
}: {
  items: any[];
  itemKey?: string;
  renderItem: (props) => ReactNode;
  onChange;
  onDragStart?(activeId): void;
  disableDrag?: boolean;
} & HTMLAttributes<HTMLDivElement>) {
  const listRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const sortedIds = useMemo(() => items?.map((it) => it[itemKey]), [items, itemKey]);
  const sensors = useSensors(useSensor(MouseSensor, { activationConstraint: { distance: 3 } }));

  const handleDragStart = (e: DragStartEvent) => {
    const activeId = e.active.id;
    onDragStart?.(activeId);
    const index = items.findIndex((it) => it[itemKey] == activeId);
    const dragEle = listRef.current.getElementsByClassName('SortableOverlayItem')[index];
    const clone = dragEle?.cloneNode?.(true);
    setTimeout(() => overlayRef?.current?.appendChild?.(clone), 30);
  };

  function handleDragEnd({ active, over }: DragEndEvent) {
    overlayRef?.current?.replaceChildren?.();
    if (!active || !over || active?.id == over?.id) return;
    onChange(
      arrayMove(
        items,
        items.findIndex((it) => it[itemKey] == active.id),
        items.findIndex((it) => it[itemKey] == over.id),
      ),
    );
  }

  return (
    items && (
      <DndContext
        collisionDetection={rectIntersection}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        sensors={sensors}
      >
        <SortableContext disabled={disableDrag} items={sortedIds} strategy={verticalListSortingStrategy}>
          <div ref={listRef} className={'SortableOverlayList scrollbar-none ' + className} {...props}>
            {items?.map((it, i) => (
              <SortableOverlayItem key={it[itemKey]} id={it[itemKey]} item={it} i={i} renderItem={renderItem} />
            ))}
          </div>
        </SortableContext>
        <DragOverlay dropAnimation={null}>
          <div ref={overlayRef} />
        </DragOverlay>
      </DndContext>
    )
  );
}

function SortableOverlayItem({
  className = '',
  id,
  item,
  renderItem,
  style,
  i,
  ...props
}: {
  item;
  i;
  renderItem: (props) => ReactNode;
} & HTMLAttributes<HTMLDivElement>) {
  const { isDragging, attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  return (
    <div
      ref={setNodeRef}
      className={'SortableOverlayItem ' + className}
      style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0 : 1, ...style }}
      {...attributes}
      {...listeners}
      {...props}
    >
      {renderItem({ item, i })}
    </div>
  );
}
