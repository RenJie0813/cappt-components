import { HTMLAttributes, ReactNode, useMemo } from 'react';
import {
  closestCenter,
  defaultDropAnimationSideEffects,
  DndContext,
  DragEndEvent,
  DragOverlay,
  MouseSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { restrictToVerticalAxis, restrictToFirstScrollableAncestor } from '@dnd-kit/modifiers';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import './index.scss';

export function SortableList({
  className = '',
  items,
  onChange,
  itemKey = 'id',
  renderItem,
  disableDrag,
  ...props
}: {
  items: any[];
  itemKey?: string;
  renderItem: (props) => ReactNode;
  onChange;
  disableDrag?: boolean;
} & HTMLAttributes<HTMLDivElement>) {
  const sortedIds = useMemo(() => items?.map((it) => it[itemKey]), [items, itemKey]);
  const sensors = useSensors(
    // useSensor(PointerSensor),
    // useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
    useSensor(MouseSensor, { activationConstraint: { distance: 3 } }),
  );
  function handleDragEnd({ active, over }: DragEndEvent) {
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
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        modifiers={[
          restrictToVerticalAxis,
          restrictToFirstScrollableAncestor,
          // restrictToWindowEdges,
          // restrictToParentElement,
        ]}
        sensors={sensors}
        // measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}
      >
        <SortableContext items={sortedIds} strategy={verticalListSortingStrategy}>
          <div className={'SortableList scrollbar-none ' + className} {...props}>
            {items?.map((it, i) => (
              <SortableItem
                key={it[itemKey]}
                id={it[itemKey]}
                item={it}
                i={i}
                renderItem={renderItem}
                disableDrag={disableDrag}
              />
            ))}
          </div>
        </SortableContext>
        <DragOverlay
          dropAnimation={{
            sideEffects: defaultDropAnimationSideEffects({
              styles: {
                active: { opacity: '0.6' },
              },
            }),
          }}
        ></DragOverlay>
      </DndContext>
    )
  );
}

function SortableItem({
  className = '',
  id,
  item,
  renderItem,
  style,
  i,
  disableDrag,
  ...props
}: { item; i; renderItem: (props) => ReactNode; disableDrag?: boolean } & HTMLAttributes<HTMLDivElement>) {
  const { isDragging, attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  return (
    <div
      className={'SortableItem ' + className}
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.8 : 1, ...style }}
      {...attributes}
      {...(disableDrag ? null : listeners)}
      {...props}
    >
      {renderItem({ item, i, dragListeners: listeners })}
    </div>
  );
}
