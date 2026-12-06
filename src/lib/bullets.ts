// The bullets of the Bullet Journal method's rapid logging, by Ryder Carroll:
// https://bulletjournal.com/blogs/faq/what-is-rapid-logging-understand-rapid-logging-bullets-and-signifiers
export const bullets = {
    task: { symbol: "•", label: "task" },
    done: { symbol: "×", label: "done" },
    note: { symbol: "–", label: "note" },
    migrated: { symbol: ">", label: "migrated" },
    scheduled: { symbol: "<", label: "scheduled" },
    event: { symbol: "o", label: "event" },
};

export type BulletType = keyof typeof bullets;
