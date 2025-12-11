export interface Review {
    id: number;
    text: string;
    rating: number;
    sentiment: "positive" | "neutral" | "mixed";
    category: "HSG" | "Pregnancy" | "Ultrasound" | "General";
    author: string;
}

// Generate 1205 mock reviews
export const REVIEWS: Review[] = Array.from({ length: 1205 }, (_, i) => {
    const categories = ["HSG", "Pregnancy", "Ultrasound", "General"] as const;
    const category = categories[i % categories.length];

    return {
        id: i,
        text: `Review ${i}: The service was excellent and the staff was very cooperative.`,
        rating: 5,
        sentiment: "positive",
        category,
        author: `Patient ${i}`
    };
});
