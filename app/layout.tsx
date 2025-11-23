export const metadata = {
  title: 'Cinematic Horror Split ? Agentic',
  description: 'Ghost vs. sinister visage in cinematic lighting',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
