export type Highlighter =
    | "purple"
    | "pink"
    | "mint"
    | "blue"
    | "orange"
    | "yellow"
    | "red"
    | "turquoise"
    | "lime";

export const fills: Record<Highlighter, string> = {
    purple: "bg-highlight-purple",
    pink: "bg-highlight-pink",
    mint: "bg-highlight-mint",
    blue: "bg-highlight-blue",
    orange: "bg-highlight-orange",
    yellow: "bg-highlight-yellow",
    red: "bg-highlight-red",
    turquoise: "bg-highlight-turquoise",
    lime: "bg-highlight-lime",
};
