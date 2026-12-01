import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata = {
  title: "Karan Sketchbook",
  description: "Illustration and picture book portfolio by Karan Bhanushali.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-black font-sans text-2xl leading-[1.15] flex flex-col">
        <Header />
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 pt-2 sm:pt-3">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
