import { useTheme } from "../DocumentContext";
import type { DocumentModel } from "../model";
import { ContactRow } from "../parts/ContactRow";
import { StackedSection } from "../parts/StackedSection";
import { Box, Photo, Text } from "../primitives";

/** По центру: имя и заголовки посередине, как в деловом письме. */
export function Classic({ model }: { model: DocumentModel }) {
  const theme = useTheme();
  return (
    <Box style={{ paddingLeft: 52, paddingRight: 52, rowGap: theme.space(15) }}>
      <Box section="contacts" style={{ alignItems: "center" }}>
        {model.photo && (
          <Box style={{ paddingBottom: theme.space(8) }}>
            <Photo src={model.photo} size={80} radius={40} />
          </Box>
        )}
        <Text
          field="name"
          style={{
            fontSize: theme.size(2.8),
            fontWeight: 700,
            lineHeight: 1.15,
            textAlign: "center",
          }}
        >
          {model.name}
        </Text>
        {model.position && (
          <Text
            field="position"
            style={{ fontSize: theme.size(1.3), color: theme.accentText, textAlign: "center" }}
          >
            {model.position}
          </Text>
        )}
        <ContactRow contacts={model.contacts} isCentered />
      </Box>

      {model.sections.map((section) => (
        <StackedSection
          key={section.id}
          section={section}
          options={{ tags: "inline", period: "right" }}
          heading={
            <Box
              style={{
                borderBottomWidth: 1.25,
                borderBottomColor: theme.accent,
                paddingBottom: theme.space(2),
              }}
            >
              <Text style={{ fontSize: theme.size(1.2), fontWeight: 700, textAlign: "center" }}>
                {section.title}
              </Text>
            </Box>
          }
        />
      ))}
    </Box>
  );
}
