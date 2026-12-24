import { useTheme } from "../DocumentContext";
import { Box, Text } from "../primitives";

export type TagsVariant = "inline" | "chips";

/** Навыки строкой через запятую или плашками. Столбик собирается в blocks.tsx. */
export function Tags({ tags, variant }: { tags: string[]; variant: TagsVariant }) {
  const theme = useTheme();
  if (variant === "inline") return <Text>{tags.join(", ")}</Text>;
  return (
    <Box style={{ flexDirection: "row", flexWrap: "wrap", rowGap: 4, columnGap: 4 }}>
      {tags.map((tag) => (
        <Box
          key={tag}
          style={{
            backgroundColor: theme.tint,
            borderRadius: 3,
            paddingLeft: 6,
            paddingRight: 6,
            paddingTop: 1.5,
            paddingBottom: 1.5,
          }}
        >
          <Text>{tag}</Text>
        </Box>
      ))}
    </Box>
  );
}
