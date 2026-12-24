import clsx from "clsx";
import {
  countSectionEntries,
  getBodyOrder,
  getSectionTitle,
  type Resume,
  type SectionId,
} from "@/entities/resume";
import { moveItem } from "@/shared/lib/arrays";
import { SortableList } from "@/shared/ui";
import { designText } from "./messages";

interface SectionOrderProps {
  resume: Resume;
  onChange: (order: SectionId[]) => void;
}

export function SectionOrder({ resume, onChange }: SectionOrderProps) {
  const order = getBodyOrder(resume);
  return (
    <div>
      <p className="mb-1 text-[13px] text-muted">{designText().sectionOrder}</p>
      <SortableList
        items={order}
        getId={(id) => id}
        getLabel={(id) => getSectionTitle(resume, id)}
        onMove={(from, to) => onChange(moveItem(order, from, to))}
        className="rounded-lg border border-line"
        itemClassName="flex items-center pr-1 pl-2.5 not-first:border-t not-first:border-line"
      >
        {(id, handle) => (
          <>
            <span
              className={clsx(
                "min-w-0 flex-1 truncate",
                countSectionEntries(resume, id) === 0 && "text-muted",
              )}
            >
              {getSectionTitle(resume, id)}
            </span>
            {handle}
          </>
        )}
      </SortableList>
    </div>
  );
}
