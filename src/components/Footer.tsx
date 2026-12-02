import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socials = [
    {
      label: 'LinkedIn',
      path: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 2a2 2 0 110 4 2 2 0 010-4z',
    },
    {
      label: 'X',
      path: 'M18 2h3l-7.5 8.5L22 22h-6.5l-4.5-6-5.5 6H2l8-9L2 2h6.5l4 5.5L18 2z',
    },
    {
      label: 'GitHub',
      path: 'M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0112 6.8c.85 0 1.7.12 2.5.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .26.18.59.69.48A10.03 10.03 0 0022 12.26C22 6.58 17.52 2 12 2z',
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#070F1C]">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[600px] -translate-x-1/2 rounded-full bg-[#007BFF]/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#00C9FF] to-[#92FE9D]">
                <svg className="h-5 w-5 text-[#0A1628]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="text-xl font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
                FluxChat
              </span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/55">
              Service de messagerie instantanée temps réel, sécurisé et multiplateforme.
              Privé, salons, fichiers et notifications — conçus pour les équipes modernes.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.label}
                  href="#top"
                  aria-label={s.label}
                  whileHover={{ y: -3, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-[#40E0D0]/40 hover:bg-[#40E0D0]/10 hover:text-[#40E0D0]"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/90">
              Produit
            </h4>
            <ul className="space-y-2.5">
              {['Fonctionnalités', 'Sécurité', 'Tarifs', 'Roadmap'].map((item) => (
                <li key={item}>
                  <a
                    href="#fonctionnalites"
                    className="group inline-flex items-center text-sm text-white/50 transition-colors hover:text-[#40E0D0]"
                  >
                    <span className="mr-0 w-0 overflow-hidden transition-all duration-300 group-hover:mr-2 group-hover:w-3">
                      <span className="block h-px w-3 bg-[#40E0D0]" />
                    </span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/90">
              Légal
            </h4>
            <ul className="space-y-2.5">
              {['Mentions légales', 'Confidentialité', 'CGU', 'Cookies'].map((item) => (
                <li key={item}>
                  <a
                    href="#top"
                    className="group inline-flex items-center text-sm text-white/50 transition-colors hover:text-[#40E0D0]"
                  >
                    <span className="mr-0 w-0 overflow-hidden transition-all duration-300 group-hover:mr-2 group-hover:w-3">
                      <span className="block h-px w-3 bg-[#40E0D0]" />
                    </span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} FluxChat. Tous droits réservés.
          </p>
          <p className="text-xs text-white/40">
            HTTPS · WSS · TLS 1.3 · RBAC
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
