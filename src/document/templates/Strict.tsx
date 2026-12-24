import { useTheme } from "../DocumentContext";
import type { DocumentModel } from "../model";
import { StackedSection } from "../parts/StackedSection";
import { Box, Photo, Text } from "../primitives";

/** Строгий: одна колонка, тонкие линии под заголовками. */
export function Strict({ model }: { model: DocumentModel }) {
  const theme = useTheme();
  return (
    <Box style={{ paddingLeft: 46, paddingRight: 46, rowGap: theme.space(15) }}>
      <Box
        section="contacts"
        style={{ flexDirection: "row", justifyContent: "space-between", columnGap: 20 }}
      >
        <Box style={{ flexGrow: 1, flexShrink: 1, flexBasis: 0 }}>
          <Text field="name" style={{ fontSize: theme.size(2.7), fontWeight: 700, lineHeight: 1.15 }}>
            {model.name}
          </Text>
          {model.position && (
            <Text field="position" style={{ fontSize: theme.size(1.3), color: theme.accentText }}>
              {model.position}
            </Text>
          )}
          <Box
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              columnGap: 16,
              rowGap: 1,
              paddingTop: theme.space(6),
            }}
          >
            {model.contacts.map((contact) => (
              <Text key={contact.id} field={contact.id} href={contact.href}>
                {contact.text}
              </Text>
            ))}
          </Box>
        </Box>
        {model.photo && <Photo src={model.photo} size={78} radius={6} />}
      </Box>

      {model.sections.map((section) => (
        <StackedSection
          key={section.id}
          section={section}
          options={{ tags: "inline", period: "right" }}
          heading={
            <Box
              style={{
                borderBottomWidth: 0.75,
                borderBottomColor: theme.line,
                paddingBottom: theme.space(2),
              }}
            >
              <Text style={{ fontSize: theme.size(1.18), fontWeight: 700, color: theme.accentText }}>
                {section.title}
              </Text>
            </Box>
          }
        />
      ))}
    </Box>
  );
}
