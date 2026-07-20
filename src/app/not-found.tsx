import { LinkButton } from "@/components/ui/Button";
import { Logo } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center gap-8 px-6 text-center">
      <Logo variant="dark" href={null} />
      <div className="flex flex-col items-center gap-3">
        <span className="font-serif text-7xl text-gold-dark">404</span>
        <h1 className="font-serif text-3xl text-charcoal">Page not found</h1>
        <p className="max-w-md font-sans text-charcoal-muted">
          The page you&apos;re looking for has moved or no longer exists. Let&apos;s
          get you back to something beautiful.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        <LinkButton href="/" variant="primary">
          Back to Home
        </LinkButton>
        <LinkButton href="/services" variant="outline">
          Our Services
        </LinkButton>
      </div>
    </section>
  );
}
