import type { ReactNode } from "react";
import type { DocumentSection } from "../model";
import { Text } from "../primitives";
import type { DocumentTheme } from "../theme";
import { EntryHead, EntryLine, type PeriodPlacement } from "./entries";
import { Pairs } from "./pairs";
import { Tags, type TagsVariant } from "./tags";

/** Кусок раздела, который нельзя разрезать границей страницы. */
export interface Block {
  key: string;
  gapBefore: number;
  node: ReactNode;
  /** Даты записи, если шаблон ставит их в отдельную колонку. */
  aside?: string;
}

export interface BlockOptions {
  tags: TagsVariant | "list";
  period: PeriodPlacement;
  stackedPairs?: boolean;
}

/** Превращает содержимое раздела в список блоков. Общая часть для всех шаблонов. */
export function toBlocks(
  section: DocumentSection,
  theme: DocumentTheme,
  options: BlockOptions,
): Block[] {
  switch (section.kind) {
    case "text":
      return section.paragraphs.map((text, index) => ({
        key: `p${index}`,
        gapBefore: index === 0 ? 0 : theme.space(3),
        node: <EntryLine text={text} bulleted={false} />,
      }));

    case "entries":
      return section.entries.flatMap((entry, entryIndex) => {
        const [firstLine, ...otherLines] = entry.lines;
        const bulleted = entry.lines.length > 1;
        const head: Block = {
          key: entry.id,
          gapBefore: entryIndex === 0 ? 0 : theme.space(10),
          aside: options.period === "aside" ? entry.period : undefined,
          node: (
            <>
              <EntryHead entry={entry} period={options.period} />
              {firstLine && <EntryLine text={firstLine} bulleted={bulleted} />}
            </>
          ),
        };
        const rest = otherLines.map((line, index) => ({
          key: `${entry.id}:${index}`,
          gapBefore: 0,
          node: <EntryLine text={line} bulleted />,
        }));
        return [head, ...rest];
      });

    case "tags":
      // Столбик навыков может быть длиннее страницы, поэтому каждый навык отдельный блок.
      if (options.tags === "list") {
        return section.tags.map((tag, index) => ({
          key: tag,
          gapBefore: index === 0 ? 0 : theme.space(2),
          node: <Text>{tag}</Text>,
        }));
      }
      return [
        { key: "tags", gapBefore: 0, node: <Tags tags={section.tags} variant={options.tags} /> },
      ];

    case "pairs":
      return [
        {
          key: "pairs",
          gapBefore: 0,
          node: <Pairs pairs={section.pairs} stacked={options.stackedPairs ?? false} />,
        },
      ];
  }
}
