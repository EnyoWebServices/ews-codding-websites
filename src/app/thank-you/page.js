import ThankYouContent from "@/components/ThankYouContent";

// Ye page Google mein index nahi hona chahiye
export const metadata = {
  title: { absolute: "Thank You | EnyoWebServices" },
  robots: { index: false, follow: false },
};

export default function ThankYou() {
  return <ThankYouContent />;
}