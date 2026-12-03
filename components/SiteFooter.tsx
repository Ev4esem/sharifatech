import Link from "next/link";
import { legal } from "@/lib/legal";

const linkClass =
  "underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-accent";

export function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-6xl border-t border-border px-6 py-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <address className="flex flex-col gap-1 text-xs not-italic leading-relaxed text-muted">
          <span>
            <span className="text-foreground">{legal.brand}</span> —{" "}
            {legal.entity}
          </span>
          <span>
            ИНН {legal.inn}, ОГРНИП {legal.ogrnip}
          </span>
          <span>Адрес: {legal.address}</span>
          <span>
            Телефон:{" "}
            {legal.phone.href ? (
              <a href={`tel:${legal.phone.href}`} className={linkClass}>
                {legal.phone.display}
              </a>
            ) : (
              legal.phone.display
            )}
          </span>
          <span>
            Почта:{" "}
            <a href={`mailto:${legal.email}`} className={linkClass}>
              {legal.email}
            </a>
          </span>
        </address>
        <Link href="/privacy" className={`text-xs text-muted ${linkClass}`}>
          Политика конфиденциальности
        </Link>
      </div>
    </footer>
  );
}
