import type { Metadata } from "next";
import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import { SyncUser } from "@/components/SyncUser";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bookshelf",
  description: "Track and save your favorite books",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${sourceSans.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          <SyncUser />
          <nav className="sticky top-0 z-40 flex items-center justify-end px-6 py-3 md:px-10 border-b border-[#c4b99a]/50 bg-[#f4f1eb]/90 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <Show when="signed-out">
                <SignInButton mode="modal">
                  <button className="rounded-full border border-[#8b7355]/40 px-4 py-1.5 text-sm font-medium text-[#5a4632] transition-all hover:border-[#2d5a3d] hover:text-[#2d5a3d]">
                    Sign in
                  </button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button className="rounded-full bg-[#2d5a3d] px-4 py-1.5 text-sm font-semibold text-white transition-all hover:bg-[#1e4a2e]">
                    Join
                  </button>
                </SignUpButton>
              </Show>
              <Show when="signed-in">
                <UserButton />
              </Show>
            </div>
          </nav>
          <main className="flex-1">{children}</main>
        </ClerkProvider>
      </body>
    </html>
  );
}
