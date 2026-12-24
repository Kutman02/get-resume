import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type Modifier,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import clsx from "clsx";
import { GripVertical } from "lucide-react";
import type { ReactNode } from "react";
import { IconButton } from "./IconButton";
import { uiText } from "./messages";

interface SortableListProps<T> {
  items: T[];
  getId: (item: T) => string;
  getLabel: (item: T) => string;
  onMove: (from: number, to: number) => void;
  className?: string;
  itemClassName?: string;
  /** handle: ручка, за которую строку перетаскивают. Её нужно поставить внутри строки. */
  children: (item: T, handle: ReactNode) => ReactNode;
}

const onlyVertical: Modifier = ({ transform }) => ({ ...transform, x: 0 });

/** Список, порядок которого меняют перетаскиванием: мышью, пальцем или с клавиатуры. */
export function SortableList<T>({
  items,
  getId,
  getLabel,
  onMove,
  className,
  itemClassName,
  children,
}: SortableListProps<T>) {
  const t = uiText().drag;
  const ids = items.map(getId);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const describe = (id: unknown) => {
    const item = items[ids.indexOf(String(id))];
    return item === undefined ? "" : getLabel(item);
  };
  const place = (id: unknown) => t.place(ids.indexOf(String(id)) + 1, ids.length);

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (!over || active.id === over.id) return;
    onMove(ids.indexOf(String(active.id)), ids.indexOf(String(over.id)));
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      modifiers={[onlyVertical]}
      onDragEnd={handleDragEnd}
      accessibility={{
        screenReaderInstructions: { draggable: t.instructions },
        announcements: {
          onDragStart: ({ active }) => t.taken(describe(active.id)),
          onDragOver: ({ over }) => (over ? place(over.id) : undefined),
          onDragEnd: ({ active, over }) =>
            over ? `${describe(active.id)}: ${place(over.id)}` : undefined,
          onDragCancel: () => t.cancelled,
        },
      }}
    >
      <SortableContext items={ids} strategy={verticalListSortingStrategy}>
        <ul className={className}>
          {items.map((item) => (
            <SortableItem
              key={getId(item)}
              id={getId(item)}
              label={getLabel(item)}
              isSortable={items.length > 1}
              className={itemClassName}
            >
              {(handle) => children(item, handle)}
            </SortableItem>
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
}

interface SortableItemProps {
  id: string;
  label: string;
  isSortable: boolean;
  className?: string;
  children: (handle: ReactNode) => ReactNode;
}

function SortableItem({ id, label, isSortable, className, children }: SortableItemProps) {
  const t = uiText().drag;
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id, attributes: { roleDescription: t.role } });

  const handle = isSortable && (
    <IconButton
      ref={setActivatorNodeRef}
      icon={GripVertical}
      label={t.handle(label)}
      className="cursor-grab touch-none active:cursor-grabbing"
      {...attributes}
      {...listeners}
    />
  );

  return (
    <li
      ref={setNodeRef}
      className={clsx(className, isDragging && "relative z-10 bg-panel shadow-paper")}
      style={{ transform: CSS.Translate.toString(transform), transition }}
    >
      {children(handle)}
    </li>
  );
}
