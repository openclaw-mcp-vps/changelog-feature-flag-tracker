import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FlagLog – Auto-generate changelogs from feature flag deployments",
  description: "Automatically creates user-facing changelogs when feature flags are enabled in production. Connect LaunchDarkly, Split, and more."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="acaf98cf-8a35-443e-829c-b9e10be188db"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
