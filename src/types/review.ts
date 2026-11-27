export interface TripadvisorReview {
  id: string;
  author: string;
  date: string;
  rating: number;
  title: string;
  content: string;
  avatar?: string;
  reviewUrl?: string;
}

export interface TripadvisorSummary {
  label: string;
  rating: number;
  totalReviews: string;
}
