import { useTheme } from "../DocumentContext";
import { Box, Text } from "../primitives";

interface PairsProps {
  pairs: { id: string; name: string; value: string }[];
  stacked: boolean;
}

/** Пары «язык и уровень»: в строку или столбиком. */
export function Pairs({ pairs, stacked }: PairsProps) {
  const theme = useTheme();
  return (
    <Box
      style={
        stacked
          ? { rowGap: theme.space(2) }
          : { flexDirection: "row", flexWrap: "wrap", columnGap: 18, rowGap: 2 }
      }
    >
      {pairs.map((pair) => (
        <Box key={pair.id} style={{ flexDirection: "row", flexWrap: "wrap", columnGap: 4 }}>
          <Text>{pair.name}</Text>
          <Text style={{ color: theme.muted }}>{pair.value}</Text>
        </Box>
      ))}
    </Box>
  );
}
