export const projectCategories = ["Websites", "Stores", "Platforms", "Apps", "Experiments"] as const;

export type ProjectCategory = (typeof projectCategories)[number];
