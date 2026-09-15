export type Review = {
  customerName: string;
  customerPhotoUrl: string;
  rating: number;
  text: string;
};

const REVIEW_TEXT =
  "I recently moved using JustVanIt, and I couldn't be happier with the experience! The compare quote feature allowed me to easily find affordable moving companies that fit my budget. I received multiple quotes within minutes, which made it simple to choose the best option.";

export const REVIEWS: Review[] = Array.from({ length: 5 }).map(() => ({
  customerName: "Elizabeth Mei",
  customerPhotoUrl: "/images/lady2.jpg",
  rating: 4.1,
  text: REVIEW_TEXT,
}));

export const PERFORMANCE_METRICS = [
  { label: "Professionalism", score: 4.9 },
  { label: "Punctuality", score: 4.7 },
  { label: "Fast Response", score: 4.9 },
];

export const TOP_HIGHLIGHTS = ["Extremely Careful", "Very Punctual", "Professional Crew", "Fast & Efficient"];
