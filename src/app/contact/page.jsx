import ContactForm from "../components/ContactForm";

export const metadata = {
  title: "Contact | Karan Sketchbook",
  description:
    "Get in touch with illustrator Karan Bhanushali for picture book illustration, book covers, commissions, and collaborations.",
};

export default function ContactPage() {
  return (
    <section className="mt-1 sm:mt-2 max-w-xl mx-auto">
      <div className="text-center mb-5 space-y-1.5">
        <h1 className="text-3xl font-bold leading-tight">Contact</h1>
        <p className="text-xl text-gray-600 leading-[1.15]">
          Have a story, book project, or commission in mind? Send a note below or email me directly at{" "}
          <a
            href="mailto:karansketchbook@gmail.com"
            className="text-black underline underline-offset-4 hover:text-gray-600 transition"
          >
            karansketchbook@gmail.com
          </a>
          .
        </p>
      </div>

      <ContactForm />
    </section>
  );
}
