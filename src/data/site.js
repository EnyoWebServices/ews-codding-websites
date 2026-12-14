export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL,
  name: "EnyoWebServices",
  tagline: "India's Best Digital Marketing Agency",
  phone: "+91 9582209246",
  phoneHref: "tel:+919582209246",
  whatsappHref: process.env.NEXT_PUBLIC_WHATSAPP_URL,
  mapsEmbedUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL,
  privacyPolicyReferenceUrl: process.env.NEXT_PUBLIC_PRIVACY_POLICY_REFERENCE_URL,
  youtubeThumbnailBaseUrl: process.env.NEXT_PUBLIC_YOUTUBE_THUMBNAIL_BASE_URL,
  youtubeEmbedBaseUrl: process.env.NEXT_PUBLIC_YOUTUBE_EMBED_BASE_URL,
  contactFacebookUrl: process.env.NEXT_PUBLIC_CONTACT_FACEBOOK_URL,
  emails: ["contact@enyowebservices.com", "info@enyowebservices.com"],
  address: "A-19/265, Shri raam colony, Khajoori khas, Delhi, 110094",
  hours: "Monday - Saturday 09:00 AM- 10:00 PM",
  phones: [
    ["(+91) 9582209246", "tel:+919582209246"],
    ["(+91) 9811971746", "tel:+919811971746"],
    ["(+91) 9990851391", "tel:+919990851391"],
  ],
  hoursLines: ["Monday - Saturday 09:00 AM- 10:00 PM", "Sunday 09:00 AM - 04:00 PM"],
  contactEmails: ["Contact@enyowebservices.com", "info@enyowebservices.com"],
  logo: "/logo.png",
  
  social: {
    Instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM_URL,
    Linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN_URL,
    Facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK_URL,
    Twitter: process.env.NEXT_PUBLIC_SOCIAL_TWITTER_URL,
    Youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE_URL,
  },
  verification: {
    google: "srJpjTUqppnq6IMfHzeteZE-2cCnk7-kl-lHLA70Vjg",
    msvalidate: "2E1818CB33B42C7490D3126571554DBA",
    yandex: "799ca4563d5015b8",
    pinterest: "3332380328e9111ba50bf8e351a23e7a",
  },
};

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Services", href: "/services/" },
  { label: "Contact Us", href: "/contact-us/" },
];

export const SERVICES = [
  ["Web Development & Landing Page", "EWS Provide Business websites and high converting landing pages in a less time.", "Code"],
  ["AI Automation", "EWS builds AI automations to streamline repetitive business tasks.", "Workflow"],
  ["App Development", "EWS builds user-friendly mobile apps to enhance customer engagement and accessibility.", "Smartphone"],
  ["Google & Youtube Ads", "EWS excels in Google and YouTube ad services, boosting online presence and engagement for your brand.", "GoogleYoutubeAds"],
  ["Creative Designing", "EWS crafts captivating designs for logos and marketing materials.", "PenTool"],
  ["SEO (Search Engine Optimization)", "EWS excels in SEO, boosting online visibility for brand success.", "Search"],
  ["Facebook and Instagram Ads", "EWS excels in Facebook & Instagram ads, optimizing reach, engagement, and results.", "FacebookInstagramAds"],
  ["E-Commerce Solutions", "EWS builds online stores for local sellers, expanding their market reach.", "ShoppingCart"],
  ["Influencer Marketing", "EWS leverages influencers to expand your brand's reach and influence.", "Users"],
  ["Social Media Management", "EWS is a leader in social media management, fostering brand awareness and customer engagement.", "Share2"],
  ["High Converting Funnels", "EWS creates high-converting sales funnels, driving leads and sales effectively.", "Filter"],
  ["Business Growth Consultation", "EWS drives expansion with expert business growth consultation.", "TrendingUp"],
];

export const SERVICE_OPTIONS = [
  "AI Solutions", "All Types of Websites","Performance Marketing", "SEO (Search Engine Optimization)",
  "App Development", "Social Media Management", "Graphic Designing", "Digital Product", "Others",
];

// "Some Samples Of Our Work": abhi hidden. Wapas dikhana ho toh true kar do.
export const SHOW_WORK = false;
export const WORK = ["cycle-ews", "website-ews", "shoping-ews", "shopin-3-ews", "shoping2-ews"].map(
  (n) => `/wp-content/uploads/2023/11/${n}.jpg`
);

export const CLIENTS = [
  ["/wp-content/uploads/2024/02/savleenkaurimg.jpeg", "Savleen Kaur"],
  ["/wp-content/uploads/2023/11/digitalseller-ews-cleint-150x150.jpg", "Digitalseller"],
  ["/wp-content/uploads/2023/11/deserted-cafe-and-lounge-ews-cleint-150x150.jpg", "Desserted Cafe & lounge"],
  ["/wp-content/uploads/2023/11/digitalstudy-ews-cleint-150x150.jpg", "DigitalStudy"],
  ["/wp-content/uploads/2023/11/voicing-client-ews-150x150.jpg", "Voicing"],
];

export const CLIENTS_SECONDARY = [
  ["/client-logos/color-block-logo.png", "MyFunnel"],
  ["/client-logos/magical-healings.jpg", "Magical Healings"],
  ["/client-logos/mrdigital.jpg", "Mrdigital"],
  ["/client-logos/dr-anand-kharat.jpg", "Dr. Anand Kharat"],
  ["/client-logos/asli-healing.jpg", "Asli Healing"],
];

// Video testimonials (YouTube Shorts). id = link ka aakhri hissa (youtu.be/<id>)
export const TESTIMONIALS = [
  { id: "Tn1B-aoxHtA", name: "Mr. Sudhanshu" },
  { id: "Tl9sdQhwqhk", name: "Bhausaheb" },
  { id: "DlorVKlmjao", name: "Kuldeep Singh" },
];

// Har page ka title/description (purani site ke Yoast wale)
export const SEO = {
  home: {
    title: "EnyoWebServices – India's Best Digital Marketing Agency",
    description:
      "Enyowebservices is India's Best Digital marketing agency in India and Web Designing services company.We help businesses in achieving the desired results and stand out in the crowd of millions with our comprehensive digital marketing services.",
  },
  about: {
    title: "About Us – EnyoWebServices",
    description:
      "Unlock the Power of Digital Marketing! 🚀💻 Our expert team is here to supercharge your online presence and drive results. Let's grow your brand together! 💼✨ #DigitalMarketing #OnlineSuccess #MarketingMagic #DigitalStrategy #GrowYourBrand #SocialMediaSavvy #SEOChampions #ContentMasters #ROIUnleashed #digitaldreams",
  },
  services: {
    title: "Services",
    description:
      "EnyoWebServices, a dynamic agency Grow Your Business With Our Marketing Company, specializes in transformative brand strategies and innovative marketing solutions. With our expert team, we empower brands for sustained growth and profitability",
  },
  contact: {
    title: "Contact Us",
    description:
      "At Enyo web services, we are always ready for new collaborations and opportunities. Our response team is available 24*7 to answer all your digital marketing and related queries. Get in touch with us as we would be more than happy to help you!!",
  },
  terms: { title: "Term & Conditions", description: "Terms and Conditions Last updated: January 01, 2027. Please read these terms and conditions carefully before using Our Service." },
  privacy: { title: "Privacy Policy", description: "Privacy Policy of Enyo Web Services." },
  refund: { title: "Return and Refund Policy", description: "Return and Refund Policy of Enyo Web Services." },


refund:  { title: "Return & Refund Policy", description: "Return and Refund Policy Last updated: January 01, 2027 Thank you for shopping at Enyo Web Services. If, for any reason, You are not completely satisfied with a purchase We invite You to review our policy on refunds and returns." },


};

