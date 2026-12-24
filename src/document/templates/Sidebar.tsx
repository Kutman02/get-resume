import { useTheme } from "../DocumentContext";
import type { DocumentModel, DocumentSection } from "../model";
import { StackedSection } from "../parts/StackedSection";
import { Backdrop, Box, Photo, Text } from "../primitives";
import { PAGE } from "../theme";

const SIDE = 184;

const belongsToSide = (section: DocumentSection) =>
  section.kind === "tags" || section.kind === "pairs";

/** Колонка: контакты, навыки и языки сбоку, история работы в широкой части. */
export function Sidebar({ model }: { model: DocumentModel }) {
  const theme = useTheme();
  return (
    <>
      <Backdrop color={theme.tint} left={0} width={SIDE} />
      <Box style={{ flexDirection: "row" }}>
        <Box
          style={{
            width: SIDE,
            flexShrink: 0,
            paddingLeft: 26,
            paddingRight: 16,
            rowGap: theme.space(18),
          }}
        >
          <Box section="contacts" style={{ rowGap: theme.space(14) }}>
            {model.photo && <Photo src={model.photo} size={118} radius={8} />}
            <Box style={{ rowGap: theme.space(3) }}>
              {model.contacts.map((contact) => (
                <Text key={contact.id} field={contact.id} href={contact.href}>
                  {contact.text}
                </Text>
              ))}
            </Box>
          </Box>
          {model.sections.filter(belongsToSide).map((section) => (
            <StackedSection
              key={section.id}
              section={section}
              options={{ tags: "list", period: "below", stackedPairs: true }}
              heading={<Heading title={section.title} />}
            />
          ))}
        </Box>

        <Box
          style={{
            width: PAGE.width - SIDE,
            flexShrink: 0,
            paddingLeft: 26,
            paddingRight: 38,
            rowGap: theme.space(16),
          }}
        >
          <Box section="contacts">
            <Text
              field="name"
              style={{ fontSize: theme.size(2.7), fontWeight: 700, lineHeight: 1.12 }}
            >
              {model.name}
            </Text>
            {model.position && (
              <Text field="position" style={{ fontSize: theme.size(1.3), color: theme.accentText }}>
                {model.position}
              </Text>
            )}
          </Box>
          {model.sections
            .filter((section) => !belongsToSide(section))
            .map((section) => (
              <StackedSection
                key={section.id}
                section={section}
                options={{ tags: "inline", period: "below" }}
                heading={<Heading title={section.title} />}
              />
            ))}
        </Box>
      </Box>
    </>
  );
}

function Heading({ title }: { title: string }) {
  const theme = useTheme();
  return (
    <Text style={{ fontSize: theme.size(1.18), fontWeight: 700, color: theme.accentText }}>{title}</Text>
  );
}
