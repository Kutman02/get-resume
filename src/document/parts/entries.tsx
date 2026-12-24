import { useTheme } from "../DocumentContext";
import type { DocumentEntry } from "../model";
import { Box, Text } from "../primitives";

/** Где стоят даты: справа, под названием или в отдельной колонке (её рисует сам шаблон). */
export type PeriodPlacement = "right" | "below" | "aside";

/** Заголовок записи: должность, место и даты. */
export function EntryHead({ entry, period }: { entry: DocumentEntry; period: PeriodPlacement }) {
  const theme = useTheme();
  const muted = { color: theme.muted, fontSize: theme.size(0.95) };
  return (
    <Box style={{ flexDirection: "row", justifyContent: "space-between", columnGap: 12 }}>
      <Box style={{ flexGrow: 1, flexShrink: 1, flexBasis: 0 }}>
        <Text style={{ fontWeight: 700, fontSize: theme.size(1.06) }}>{entry.title}</Text>
        {entry.subtitle && <Text style={muted}>{entry.subtitle}</Text>}
        {period === "below" && entry.period && <Text style={muted}>{entry.period}</Text>}
        {entry.link && (
          <Text href={entry.link.href} style={{ ...muted, color: theme.accentText }}>
            {entry.link.text}
          </Text>
        )}
      </Box>
      {period === "right" && entry.period && (
        <Box style={{ flexShrink: 0 }}>
          <Text style={{ ...muted, textAlign: "right" }}>{entry.period}</Text>
        </Box>
      )}
    </Box>
  );
}

/** Строка описания. Несколько строк показываем списком, одну обычным абзацем. */
export function EntryLine({ text, bulleted }: { text: string; bulleted: boolean }) {
  if (!bulleted) return <Text>{text}</Text>;
  return (
    <Box style={{ flexDirection: "row" }}>
      <Box style={{ width: 10, flexShrink: 0 }}>
        <Text>•</Text>
      </Box>
      <Box style={{ flexGrow: 1, flexShrink: 1, flexBasis: 0 }}>
        <Text>{text}</Text>
      </Box>
    </Box>
  );
}
