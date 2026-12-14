import { Globe, Code, Clapperboard, Smartphone, PenTool, Search, ShoppingCart, Users, Share2, Filter, TrendingUp, Workflow } from "lucide-react";

function GoogleYoutubeAdsIcon({ size = 24, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
      <text x="0" y="19" fill="none" stroke="currentColor" strokeWidth="1" fontFamily="Arial, sans-serif" fontSize="19" fontWeight="700">G</text>
      <rect x="13" y="8" width="10" height="8" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="m17 10 4 2-4 2v-4Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.5" />
    </svg>
  );
}

function FacebookInstagramAdsIcon({ size = 24, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M9.6 7.2H8.2c-1.5 0-2.3.9-2.3 2.4v1.7H4v2.4h1.9V20h2.6v-6.3h2l.3-2.4H8.5V9.8c0-.7.2-1 1-1h1.2V7.2h-1.1Z" fill="currentColor" />
      <rect x="13.2" y="5.8" width="8.5" height="8.5" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.45" cy="10.05" r="2" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="19.9" cy="7.7" r=".7" fill="currentColor" />
    </svg>
  );
}

const MAP = {
  Globe,
  Code,
  Clapperboard,
  Smartphone,
  PenTool,
  Search,
  ShoppingCart,
  Users,
  Share2,
  Filter,
  TrendingUp,
  Workflow,
  GoogleYoutubeAds: GoogleYoutubeAdsIcon,
  FacebookInstagramAds: FacebookInstagramAdsIcon,
};

export default function Icon({ name, ...props }) {
  const I = MAP[name] ?? Globe;
  return <I aria-hidden {...props} />;
}