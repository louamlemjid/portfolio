// app/layout.tsx
export const metadata = {
  title: "Louam Lemjid - ML Engineer | AI Models in Production",
  description:
    "Louam Lemjid builds AI models that solve real problems and ships them to production: data, model, web app and Kubernetes deployment.",
  keywords: [
    "Louam Lemjid",
    "Machine Learning Engineer",
    "MLOps",
    "Computer Vision",
    "Kubernetes",
    "OpenShift",
    "PyTorch",
    "Full Stack",
    "Next.js",
  ],
  authors: [{ name: "Louam Lemjid" }],
  verification: {
    google: '4rVBEIEauBbk_S-bDqsPZtXcw2UAfoWMuvuMm3R8LLM'
  },
  openGraph: {
    title: "Louam Lemjid - ML Engineer | AI Models in Production",
    description:
      "ML engineer building AI models end to end: from raw data to production on Kubernetes.",
    url: "https://louam-lemjid.vercel.app", // 👉 replace with your real domain
    siteName: "Louam Lemjid",
    images: [
      {
        url: "https://louam-lemjid.vercel.app/profile.png", // must resolve to /public/profile.png
        width: 1200,
        height: 630,
        alt: "Louam Lemjid Profile",
      },
    ],
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  // JSON-LD structured data
  other: {
    "ld+json": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Louam Lemjid",
      jobTitle: "Machine Learning Engineer",
      url: "https://yourdomain.com", // 👉 replace with real domain
      sameAs: [
        "https://www.linkedin.com/in/louam-lemjid-466435206/",
        "https://github.com/louamlemjid",
      ],
    }),
  },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
