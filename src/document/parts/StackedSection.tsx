import type { ReactNode } from "react";
import { useTheme } from "../DocumentContext";
import type { DocumentSection } from "../model";
import { Box } from "../primitives";
import { toBlocks, type BlockOptions } from "./blocks";

interface StackedSectionProps {
  section: DocumentSection;
  heading: ReactNode;
  options: BlockOptions;
}

/** Заголовок сверху, содержимое под ним. Заголовок не остаётся один внизу страницы. */
export function StackedSection({ section, heading, options }: StackedSectionProps) {
  const theme = useTheme();
  const [first, ...rest] = toBlocks(section, theme, options);
  if (!first) return null;
  return (
    <Box section={section.id}>
      <Box keepTogether>
        {section.title && <Box style={{ paddingBottom: theme.space(5) }}>{heading}</Box>}
        {first.node}
      </Box>
      {rest.map((block) => (
        <Box key={block.key} keepTogether style={{ paddingTop: block.gapBefore }}>
          {block.node}
        </Box>
      ))}
    </Box>
  );
}
