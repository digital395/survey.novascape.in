export const PROJECT_NAME = "Uptown by Novascape";
export const MAX_REASONS = 2;
export const MAX_COMMENT_LENGTH = 1000;

export const RATINGS = [
  { value: "Excellent", className: "bg-[#16734b] text-white" },
  { value: "Good", className: "bg-[#83c392] text-[#143d22]" },
  { value: "Fair", className: "bg-[#f4d778] text-[#47370f]" },
  { value: "Poor", className: "bg-[#eaa184] text-[#492014]" },
  { value: "Unacceptable", className: "bg-[#b4443b] text-white" },
  {
    value: "I did not complete my site visit",
    className: "bg-[#e6e6e6] text-[#202020]",
  },
] as const;

export type Rating = (typeof RATINGS)[number]["value"];

const POSITIVE_NEXT = [
  "Discuss booking options",
  "Guidance on Home Loan & Payment Options",
  "Arrange another visit",
  "Still comparing projects",
  "No follow-up needed",
];

const OTHER_NEXT = [
  "Schedule another Site Visit",
  "Request a Call Back",
  "No Follow Up Needed",
  "Schedule a Virtual Call",
];

const BRANCHES = {
  positive: {
    message:
      "Thank you! We are glad you had a positive experience at Uptown by Novascape.",
    title: "What impressed you the most?",
    nextTitle: "How can our team assist you?",
    reasons: [
      "Spacious 2 and 3 BHK with Natural Ventilation",
      "1 KM from IT Corridor",
      "Clubhouse with 35+ Proposed Amenities",
      "Quick Handover Time",
      "Sales Team Support",
      "Project & Pricing Value",
    ],
    nextSteps: POSITIVE_NEXT,
  },
  fair: {
    message:
      "Thank you for sharing your experience. What could we make better?",
    title: "Where can we improve?",
    nextTitle: "How can our team assist you next?",
    reasons: [
      "More floor-plan information",
      "Clearer pricing & charges",
      "Faster follow-up",
      "Better visit coordination",
      "More clarity on Location Advantage",
      "Other",
    ],
    nextSteps: OTHER_NEXT,
  },
  negative: {
    message:
      "We are sorry that your experience did not meet expectations. Your feedback will help us improve.",
    title: "What went wrong?",
    nextTitle: "How can our team assist you next?",
    reasons: [
      "Appointment scheduling or waiting time",
      "Unsatisfied Floor Plan or Pricing Explanation",
      "Construction or delivery questions unanswered",
      "Sales representative’s approach",
      "Site presentation or hospitality",
      "Product did not match expectations",
      "Project Location is not preferred",
      "Travel Time to Project",
      "Other",
    ],
    nextSteps: OTHER_NEXT,
  },
  novisit: {
    message:
      "We are sorry your visit could not be completed. Please tell us what happened.",
    title: "What prevented you from completing the visit?",
    nextTitle: "How can our team assist you next?",
    reasons: [
      "Visit was not scheduled",
      "Appointment was not confirmed",
      "Team member was unavailable",
      "I postponed the visit",
      "Travel or timing difficulty",
      "No proper Follow-Up",
      "Project Details Not Shared",
      "Other",
    ],
    nextSteps: OTHER_NEXT,
  },
};

export function getBranch(rating: Rating) {
  if (rating === "Excellent" || rating === "Good") return BRANCHES.positive;
  if (rating === "Fair") return BRANCHES.fair;
  if (rating === "I did not complete my site visit") return BRANCHES.novisit;
  return BRANCHES.negative;
}

export type SurveyPayload = {
  project: string;
  name: string;
  phone: string;
  overall_experience: Rating;
  reasons: string[];
  next_step: string;
  comments: string;
  submitted_at: string;
};
