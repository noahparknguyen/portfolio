export type Highlighter = "purple" | "pink" | "mint" | "blue" | "orange";

export type Pastel = Highlighter | "yellow";

export const fills: Record<Pastel, string> = {
    purple: "bg-highlight-purple",
    pink: "bg-highlight-pink",
    mint: "bg-highlight-mint",
    blue: "bg-highlight-blue",
    orange: "bg-highlight-orange",
    yellow: "bg-highlight-yellow",
};
