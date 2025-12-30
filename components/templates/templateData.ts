export type TemplateType =
  | "company"
  | "portfolio"
  | "landing"
  | "shop"
  | "spa"
  | "restaurant"
  | "realestate"
  | "booking"
  | "blog"
  | "startup";

export const TEMPLATE_TYPES = [
  { key: "company", label: "Website công ty – dịch vụ" },
  { key: "portfolio", label: "Website portfolio cá nhân" },
  { key: "landing", label: "Website giới thiệu sản phẩm" },
  { key: "shop", label: "Website shop bán hàng basic" },
  { key: "spa", label: "Website spa / salon" },
  { key: "restaurant", label: "Website nhà hàng / café" },
  { key: "realestate", label: "Website bất động sản" },
  { key: "booking", label: "Website booking dịch vụ" },
  { key: "blog", label: "Website blog / tin tức" },
  { key: "startup", label: "Website giới thiệu app / startup" },
] as const;

export const templates = [
//   {
//     id: 1,
//     title: "Corporate Pro",
//     type: "company",
//     image: "/templates/landing-1.jpg",
//     demoUrl: "https://audia6s.vercel.app/",

//   },
//   {
//     id: 2,
//     title: "Minimal Portfolio",
//     type: "portfolio",
//     image: "/templates/landing-1.jpg",
//     demoUrl: "https://audia6s.vercel.app/",

//   },
  {
    id: 3,
    title: "Product Landing",
    type: "landing",
    image: "/templates/landing-1.jpg",
    demoUrl: "https://audia6s.vercel.app/",

  },
  {
    id: 4,
    title: "Shop",
    type: "shop",
    image: "/templates/tikmart.jpg",
    demoUrl: "https://tikmart.vercel.app/",

  },
  {
    id: 5,
    title: "Luxury Spa",
    type: "spa",
    image: "/templates/spa.jpg",
    demoUrl: "https://spa-xi-rust.vercel.app/",

  },
//   {
//     id: 6,
//     title: "Modern Café",
//     type: "restaurant",
//     image: "/templates/restaurant-1.jpg",
//     demoUrl: "https://demo-company.webcraft.cool",

//   },
//   {
//     id: 7,
//     title: "Real Estate Listing",
//     type: "realestate",
//     image: "/templates/realestate-1.jpg",
//     demoUrl: "https://demo-company.webcraft.cool",

//   },
//   {
//     id: 8,
//     title: "Booking Service",
//     type: "booking",
//     image: "/templates/booking-1.jpg",
//     demoUrl: "https://demo-company.webcraft.cool",

//   },
//   {
//     id: 9,
//     title: "Clean Blog",
//     type: "blog",
//     image: "/templates/blog-1.jpg",
//     demoUrl: "https://demo-company.webcraft.cool",

//   },
//   {
//     id: 10,
//     title: "Startup Launch",
//     type: "startup",
//     image: "/templates/startup-1.jpg",
//     demoUrl: "https://demo-company.webcraft.cool",

//   },
];
