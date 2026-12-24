import { useTheme } from "../DocumentContext";
import type { DocumentModel, DocumentSection } from "../model";
import { toBlocks } from "../parts/blocks";
import { Box, Photo, Text } from "../primitives";

const SIDE = 118;
const GAP = 22;

/** Поля: заголовки разделов вынесены на левое поле, текст идёт одной ровной колонкой. */
export function Margin({ model }: { model: DocumentModel }) {
  const theme = useTheme();
  return (
    <Box style={{ paddingLeft: 42, paddingRight: 46, rowGap: theme.space(18) }}>
      <Box section="contacts" style={{ flexDirection: "row", columnGap: GAP }}>
        <Box style={{ width: SIDE, flexShrink: 0 }}>
          {model.photo && <Photo src={model.photo} size={92} radius={46} />}
        </Box>
        <Box style={{ flexGrow: 1, flexShrink: 1, flexBasis: 0 }}>
          <Text field="name" style={{ fontSize: theme.size(3), fontWeight: 700, lineHeight: 1.12 }}>
            {model.name}
          </Text>
          {model.position && (
            <Text field="position" style={{ fontSize: theme.size(1.3), color: theme.muted }}>
              {model.position}
            </Text>
          )}
          <Box style={{ paddingTop: theme.space(8) }}>
            {model.contacts.map((contact) => (
              <Text key={contact.id} field={contact.id} href={contact.href}>
                {contact.text}
              </Text>
            ))}
          </Box>
        </Box>
      </Box>
      {model.sections.map((section) => (
        <MarginSection key={section.id} section={section} />
      ))}
    </Box>
  );
}

function MarginSection({ section }: { section: DocumentSection }) {
  const theme = useTheme();
  const [first, ...rest] = toBlocks(section, theme, { tags: "inline", period: "below" });
  if (!first) return null;
  return (
    <Box section={section.id}>
      <Box keepTogether style={{ flexDirection: "row", columnGap: GAP }}>
        <Box style={{ width: SIDE, flexShrink: 0 }}>
          <Text style={{ fontWeight: 700, color: theme.accentText, fontSize: theme.size(1.06) }}>
            {section.title}
          </Text>
        </Box>
        <Box style={{ flexGrow: 1, flexShrink: 1, flexBasis: 0 }}>{first.node}</Box>
      </Box>
      {rest.map((block) => (
        <Box
          key={block.key}
          keepTogether
          style={{ paddingTop: block.gapBefore, paddingLeft: SIDE + GAP }}
        >
          {block.node}
        </Box>
      ))}
    </Box>
  );
}
