export const metadata = {
  title: "Admin — MLA Advocates",
  // The panel must never be indexed, whatever the deployment does elsewhere.
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[var(--bg-deep)]">{children}</div>;
}
