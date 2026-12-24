import { useTheme } from "../DocumentContext";
import type { DocumentModel } from "../model";
import { StackedSection } from "../parts/StackedSection";
import { Box, Photo, Text } from "../primitives";

export const BANNER_MARGIN_Y = 38;
const PADDING_X = 44;

/** Шапка: имя и контакты на цветной полосе, навыки плашками. */
export function Banner({ model }: { model: DocumentModel }) {
  const theme = useTheme();
  const onAccent = { color: theme.onAccent };
  return (
    <Box style={{ rowGap: theme.space(16) }}>
      <Box
        section="contacts"
        style={{
          // Полоса начинается от самого края листа.
          marginTop: -BANNER_MARGIN_Y,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          columnGap: 20,
          backgroundColor: theme.accent,
          paddingLeft: PADDING_X,
          paddingRight: PADDING_X,
          paddingTop: 30,
          paddingBottom: 26,
        }}
      >
        <Box style={{ flexGrow: 1, flexShrink: 1, flexBasis: 0 }}>
          <Text
            field="name"
            style={{ ...onAccent, fontSize: theme.size(2.8), fontWeight: 700, lineHeight: 1.12 }}
          >
            {model.name}
          </Text>
          {model.position && (
            <Text field="position" style={{ ...onAccent, fontSize: theme.size(1.3) }}>
              {model.position}
            </Text>
          )}
          <Box
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              columnGap: 16,
              rowGap: 1,
              paddingTop: theme.space(8),
            }}
          >
            {model.contacts.map((contact) => (
              <Text key={contact.id} field={contact.id} href={contact.href} style={onAccent}>
                {contact.text}
              </Text>
            ))}
          </Box>
        </Box>
        {model.photo && <Photo src={model.photo} size={84} radius={42} />}
      </Box>

      <Box
        style={{ paddingLeft: PADDING_X, paddingRight: PADDING_X, rowGap: theme.space(16) }}
      >
        {model.sections.map((section) => (
          <StackedSection
            key={section.id}
            section={section}
            options={{ tags: "chips", period: "right" }}
            heading={
              <Text style={{ fontSize: theme.size(1.25), fontWeight: 700, color: theme.accentText }}>
                {section.title}
              </Text>
            }
          />
        ))}
      </Box>
    </Box>
  );
}
