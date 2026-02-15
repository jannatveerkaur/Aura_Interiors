import { useState, FormEvent } from "react";
import { toast } from "sonner";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <footer id="showroom" className="bg-dark-surface text-dark-surface-foreground py-20 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-3xl mb-4">AURA INTERIORS</h3>
            <p className="text-dark-surface-foreground/60 mb-8 max-w-md leading-relaxed">
              Timeless furniture crafted with care. Subscribe for early access to
              new collections and studio events.
            </p>
            <form onSubmit={handleSubmit} className="flex max-w-md">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="flex-1 bg-dark-surface-foreground/10 border border-dark-surface-foreground/20 px-5 py-3 text-sm text-dark-surface-foreground placeholder:text-dark-surface-foreground/40 focus:outline-none focus:border-brass transition-colors"
              />
              <button
                type="submit"
                className="bg-accent text-accent-foreground px-6 py-3 text-sm tracking-[0.15em] uppercase hover:bg-brass-light transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Sitemap */}
          <div>
            <p className="text-sm tracking-[0.2em] uppercase text-dark-surface-foreground/40 mb-6">
              Navigate
            </p>
            <ul className="space-y-3">
              {["Collection", "Our Process", "Showroom", "Custom Orders", "Care Guide"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-dark-surface-foreground/70 hover:text-dark-surface-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Social + Contact */}
          <div>
            <p className="text-sm tracking-[0.2em] uppercase text-dark-surface-foreground/40 mb-6">
              Connect
            </p>
            <ul className="space-y-3">
              {["Instagram", "Pinterest", "LinkedIn"].map((social) => (
                <li key={social}>
                  <a
                    href="#"
                    className="text-sm text-dark-surface-foreground/70 hover:text-dark-surface-foreground transition-colors"
                  >
                    {social}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-sm text-dark-surface-foreground/50 mt-8">
              hello@aurainteriors.com
            </p>
          </div>
        </div>

        <div className="border-t border-dark-surface-foreground/10 mt-16 pt-8 text-center">
          <p className="text-xs text-dark-surface-foreground/40">
            © 2026 Aura Interiors. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
