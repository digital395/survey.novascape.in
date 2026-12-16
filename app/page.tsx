import type { Metadata, Viewport } from "next";
import FeedbackForm from "@/components/FeedbackForm";

export const metadata: Metadata = {
  title: "Uptown by Novascape | Visit Feedback",
};

export const viewport: Viewport = {
  themeColor: "#f36b21",
};

export default function FeedbackPage() {
  return <FeedbackForm />;
}
