import { useTheme } from "../DocumentContext";
import type { DocumentModel, DocumentSection } from "../model";
import { toBlocks, type Block } from "../parts/blocks";
import { ContactRow } from "../parts/ContactRow";
import { Box, Photo, Text } from "../primitives";

const DATES = 104;

/** Лента дат: слева когда, справа что. Рост и порядок работ видны сразу. */
export function Timeline({ model }: { model: DocumentModel }) {
  const theme = useTheme();
  return (
    <Box style={{ paddingLeft: 42, paddingRight: 44, rowGap: theme.space(17) }}>
      <Box
        section="contacts"
        style={{ flexDirection: "row", alignItems: "center", columnGap: 18 }}
      >
        {model.photo && <Photo src={model.photo} size={84} radius={42} />}
        <Box style={{ flexGrow: 1, flexShrink: 1, flexBasis: 0 }}>
          <Text field="name" style={{ fontSize: theme.size(2.8), fontWeight: 700, lineHeight: 1.12 }}>
            {model.name}
          </Text>
          {model.position && (
            <Text field="position" style={{ fontSize: theme.size(1.3), color: theme.accentText }}>
              {model.position}
            </Text>
          )}
          <ContactRow contacts={model.contacts} />
        </Box>
      </Box>
      {model.sections.map((section) => (
        <TimelineSection key={section.id} section={section} />
      ))}
    </Box>
  );
}

function TimelineSection({ section }: { section: DocumentSection }) {
  const theme = useTheme();
  const [first, ...rest] = toBlocks(section, theme, { tags: "chips", period: "aside" });
  if (!first) return null;
  return (
    <Box section={section.id}>
      <Box keepTogether>
        <Box style={{ paddingBottom: theme.space(5) }}>
          <Text style={{ fontSize: theme.size(1.2), fontWeight: 700, color: theme.accentText }}>
            {section.title}
          </Text>
        </Box>
        <TimelineRow block={first} />
      </Box>
      {rest.map((block) => (
        <Box key={block.key} keepTogether>
          <TimelineRow block={block} />
        </Box>
      ))}
    </Box>
  );
}

/** Отступ между записями стоит внутри строки, поэтому линия идёт без разрывов. */
function TimelineRow({ block }: { block: Block }) {
  const theme = useTheme();
  return (
    <Box style={{ flexDirection: "row" }}>
      <Box
        style={{ width: DATES, flexShrink: 0, paddingRight: 10, paddingTop: block.gapBefore }}
      >
        {block.aside && (
          <Text style={{ color: theme.muted, fontSize: theme.size(0.95) }}>{block.aside}</Text>
        )}
      </Box>
      <Box
        style={{
          flexGrow: 1,
          flexShrink: 1,
          flexBasis: 0,
          paddingLeft: 14,
          paddingTop: block.gapBefore,
          borderLeftWidth: 1.5,
          borderLeftColor: theme.accent,
        }}
      >
        {block.node}
      </Box>
    </Box>
  );
}
