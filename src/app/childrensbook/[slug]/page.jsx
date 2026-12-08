import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { childrensBooks } from "../../data/childrensBooks";
import BookSpreadGallery from "../../components/BookSpreadGallery";

export function generateStaticParams() {
  return childrensBooks.map((book) => ({
    slug: book.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const book = childrensBooks.find((b) => b.slug === slug);
  if (!book) return { title: "Book Not Found | Karan Sketchbook" };
  return {
    title: `${book.title} | Karan Sketchbook`,
    description: book.description,
  };
}

export default async function BookDetail({ params }) {
  const { slug } = await params;
  const book = childrensBooks.find((b) => b.slug === slug);

  if (!book) return notFound();

  return (
    <section className="mt-1 sm:mt-2">
      <div className="mb-3 sm:mb-4">
        <Link
          href="/childrensbook"
          className="inline-flex items-center gap-2 text-lg text-gray-600 hover:text-black transition leading-tight"
        >
          <ArrowLeft size={18} />
          <span>Back to Picture Books</span>
        </Link>
      </div>

      <header className="max-w-3xl mx-auto text-center mb-6 sm:mb-8 space-y-1.5 leading-[1.15]">
        <h1 className="text-3xl sm:text-4xl font-bold leading-tight">{book.title}</h1>
        {book.subtitle && (
          <p className="text-xl sm:text-2xl text-gray-700 leading-tight">{book.subtitle}</p>
        )}
        <p className="text-lg text-gray-600 leading-tight">
          Illustrator: {book.illustrator}
          {book.publication ? ` - ${book.publication}` : ""}
        </p>
        {book.scope && (
          <p className="text-lg text-gray-600 leading-tight">{book.scope}</p>
        )}
        <p className="text-xl text-gray-800 pt-1 leading-[1.15]">{book.description}</p>
      </header>

      <BookSpreadGallery spreads={book.spreads} />
    </section>
  );
}
