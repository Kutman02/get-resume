import { useTheme } from "../DocumentContext";
import type { DocumentModel, DocumentSection } from "../model";
import { OnAccent } from "../parts/OnAccent";
import { StackedSection } from "../parts/StackedSection";
import { Backdrop, Box, Photo, Text } from "../primitives";
import { PAGE } from "../theme";

const SIDE = 178;

const belongsToSide = (section: DocumentSection) =>
  section.kind === "tags" || section.kind === "pairs";

/** Цветная колонка справа: контакты, навыки и языки. Слева опыт. */
export function Rail({ model }: { model: DocumentModel }) {
  const theme = useTheme();
  return (
    <>
      <Backdrop color={theme.accent} left={PAGE.width - SIDE} width={SIDE} />
      <Box style={{ flexDirection: "row" }}>
        <Box
          style={{
            width: PAGE.width - SIDE,
            flexShrink: 0,
            paddingLeft: 38,
            paddingRight: 26,
            rowGap: theme.space(16),
          }}
        >
          <Box section="contacts">
            <Text field="name" style={{ fontSize: theme.size(2.8), fontWeight: 700, lineHeight: 1.12 }}>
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

        <OnAccent>
          <Box
            style={{
              width: SIDE,
              flexShrink: 0,
              paddingLeft: 18,
              paddingRight: 22,
              rowGap: theme.space(18),
            }}
          >
            <Box section="contacts" style={{ rowGap: theme.space(14) }}>
              {model.photo && <Photo src={model.photo} size={112} radius={56} />}
              <Box style={{ rowGap: theme.space(3) }}>
                {model.contacts.map((contact) => (
                  <Text
                    key={contact.id}
                    field={contact.id}
                    href={contact.href}
                    style={{ color: theme.onAccent }}
                  >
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
        </OnAccent>
      </Box>
    </>
  );
}

function Heading({ title }: { title: string }) {
  const theme = useTheme();
  return (
    <Text style={{ fontSize: theme.size(1.18), fontWeight: 700, color: theme.accentText }}>
      {title}
    </Text>
  );
}
