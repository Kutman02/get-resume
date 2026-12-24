import { useTheme } from "../DocumentContext";
import type { DocumentContact } from "../model";
import { Box, Text } from "../primitives";

interface ContactRowProps {
  contacts: DocumentContact[];
  isCentered?: boolean;
}

/** Контакты в строку с переносом. */
export function ContactRow({ contacts, isCentered = false }: ContactRowProps) {
  const theme = useTheme();
  return (
    <Box
      style={{
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: isCentered ? "center" : "flex-start",
        columnGap: 16,
        rowGap: 1,
        paddingTop: theme.space(6),
      }}
    >
      {contacts.map((contact) => (
        <Text key={contact.id} field={contact.id} href={contact.href}>
          {contact.text}
        </Text>
      ))}
    </Box>
  );
}
