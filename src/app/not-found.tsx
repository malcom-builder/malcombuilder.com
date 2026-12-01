import Link from "next/link";
import { ArrowLeft, MessageSquare } from "lucide-react";
import { socialLinks } from "@/lib/constants";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] px-6 py-20">
      <div className="max-w-md w-full space-y-6 text-center">
        <span className="font-mono text-xs text-[var(--accent)] uppercase tracking-widest block">
          404 · Página no encontrada
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--fg)]">
          Este enlace ya no existe o cambió de dirección
        </h1>
        <p className="text-sm text-[var(--muted)] leading-relaxed">
          Podés volver al inicio para ver casos reales o escribirme directo por WhatsApp.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/es" className="btn-accent text-xs">
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Volver al inicio</span>
          </Link>
          <a
            href={socialLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost text-xs"
          >
            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WhatsApp directo</span>
          </a>
        </div>
      </div>
    </div>
  );
}
