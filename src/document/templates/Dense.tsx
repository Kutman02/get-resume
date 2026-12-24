import { useTheme } from "../DocumentContext";
import type { DocumentModel } from "../model";
import { StackedSection } from "../parts/StackedSection";
import { Box, Photo, Text } from "../primitives";

/** Плотный: узкие поля и контакты справа от имени. Для большого опыта на одной странице. */
export function Dense({ model }: { model: DocumentModel }) {
  const theme = useTheme();
  return (
    <Box style={{ paddingLeft: 32, paddingRight: 32, rowGap: theme.space(9) }}>
      <Box
        section="contacts"
        style={{ flexDirection: "row", alignItems: "center", columnGap: 14 }}
      >
        {model.photo && <Photo src={model.photo} size={58} radius={5} />}
        <Box style={{ flexGrow: 1, flexShrink: 1, flexBasis: 0 }}>
          <Text field="name" style={{ fontSize: theme.size(2.3), fontWeight: 700, lineHeight: 1.15 }}>
            {model.name}
          </Text>
          {model.position && (
            <Text field="position" style={{ fontSize: theme.size(1.2), color: theme.accentText }}>
              {model.position}
            </Text>
          )}
        </Box>
        <Box style={{ width: 190, flexShrink: 0 }}>
          {model.contacts.map((contact) => (
            <Text
              key={contact.id}
              field={contact.id}
              href={contact.href}
              style={{ textAlign: "right", fontSize: theme.size(0.95), lineHeight: 1.32 }}
            >
              {contact.text}
            </Text>
          ))}
        </Box>
      </Box>

      {model.sections.map((section) => (
        <StackedSection
          key={section.id}
          section={section}
          options={{ tags: "inline", period: "right" }}
          heading={
            <Box
              style={{
                backgroundColor: theme.tint,
                paddingLeft: 6,
                paddingRight: 6,
                paddingTop: 1,
                paddingBottom: 1,
              }}
            >
              <Text style={{ fontWeight: 700, color: theme.accentText }}>{section.title}</Text>
            </Box>
          }
        />
      ))}
    </Box>
  );
}
