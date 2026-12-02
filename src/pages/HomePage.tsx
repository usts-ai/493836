import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ChatMockup from '../components/ChatMockup';
import { features, steps, roles, stats } from '../data/mock';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const blobY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-[#0A1628] text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>
      <Header />

      <section ref={heroRef} className="relative min-h-screen overflow-hidden pt-24 pb-16 sm:pt-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,123,255,0.18),_transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(64,224,208,0.12),_transparent_50%)]" />
          <motion.div style={{ y: blobY }} className="absolute -left-32 top-24 h-72 w-72 rounded-full bg-[#007BFF]/25 blur-[100px]" />
          <motion.div style={{ y: blobY }} className="absolute -right-20 top-40 h-80 w-80 rounded-full bg-[#40E0D0]/20 blur-[110px]" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A1628] to-transparent" />
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />
        </div>

        <motion.div style={{ y: parallaxY, opacity: parallaxOpacity }} className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
            <div className="text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-sm"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#40E0D0] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#40E0D0]" />
                </span>
                <span className="text-xs font-medium text-white/70 sm:text-sm">
                  Temps réel · Web · iOS · Android
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                <span className="block text-white">FluxChat</span>
                <span className="mt-2 block bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D] bg-clip-text text-transparent">
                  la messagerie qui pulse
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-white/60 sm:text-lg lg:mx-0"
              >
                Conversations privées, salons, fichiers et notifications — déployés
                en temps réel, chiffrés de bout en bout, sur navigateur et mobile.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
              >
                <a
                  href="#cta"
                  className="group relative w-full overflow-hidden rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] px-8 py-3.5 text-center text-sm font-bold text-[#0A1628] shadow-xl shadow-cyan-500/25 transition-transform hover:scale-[1.03] sm:w-auto"
                >
                  <span className="relative z-10">Lancer la démo</span>
                </a>
                <a
                  href="#fonctionnalites"
                  className="w-full rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-center text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-[#40E0D0]/50 hover:bg-white/10 sm:w-auto"
                >
                  Découvrir
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:max-w-xl"
              >
                {stats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-3 text-center backdrop-blur-sm"
                  >
                    <div className="text-lg font-bold text-white sm:text-xl" style={{ fontFamily: 'Syne, sans-serif' }}>
                      {s.value}
                    </div>
                    <div className="mt-0.5 text-[10px] text-white/45 sm:text-xs">{s.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <div className="relative">
              <ChatMockup />
            </div>
          </div>
        </motion.div>
      </section>

      <section id="fonctionnalites" className="relative py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(123,31,162,0.08),_transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto mb-14 max-w-2xl text-center"
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#40E0D0]">
              Fonctionnalités
            </p>
            <h2
              className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Tout pour communiquer sans friction
            </h2>
            <p className="mt-4 text-white/55">
              Une suite complète de messagerie conçue pour les équipes exigeantes,
              du message privé à la gouvernance des accès.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <motion.article
                key={f.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 backdrop-blur-sm transition-shadow hover:shadow-xl hover:shadow-cyan-500/5"
              >
                <div
                  className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl"
                  style={{ background: `${f.accent}22`, color: f.accent }}
                >
                  <FeatureIcon index={i} />
                </div>
                <h3 className="mb-2 text-lg font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/50">{f.description}</p>
                <div
                  className="absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-500 group-hover:w-full"
                  style={{ background: `linear-gradient(90deg, ${f.accent}, transparent)` }}
                />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="apercu" className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1600&h=900&fit=crop"
            alt="Équipe collaborant en temps réel"
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628] via-[#0A1628]/85 to-[#0A1628]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#00C9FF]">
                Interface
              </p>
              <h2
                className="text-3xl font-extrabold tracking-tight sm:text-4xl"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                Une expérience fluide sur chaque écran
              </h2>
              <p className="mt-4 text-white/55">
                Liste de conversations, fenêtre de chat, salons, envoi de fichiers,
                recherche et notifications — pensés pour le web responsive et le mobile.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  'Présence en ligne et indicateurs de lecture',
                  'Partage sécurisé de documents et images',
                  'Recherche instantanée dans l’historique',
                  'Compatible navigateurs modernes, iOS et Android',
                ].map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="flex items-start gap-3"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D]">
                      <svg className="h-3.5 w-3.5 text-[#0A1628]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="text-sm text-white/75">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#007BFF]/40 to-[#40E0D0]/30 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&h=700&fit=crop"
                  alt="Collaboration d’équipe via messagerie"
                  className="h-64 w-full object-cover sm:h-80 lg:h-96"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex flex-wrap gap-2">
                    {['WSS', 'PWA', 'Push', 'SSO'].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="securite" className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mb-14 max-w-2xl text-center"
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#92FE9D]">
              Sécurité & rôles
            </p>
            <h2
              className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Une infrastructure blindée
            </h2>
            <p className="mt-4 text-white/55">
              HTTPS/TLS, chiffrement des échanges, hachage des mots de passe,
              option 2FA et contrôle d’accès par rôles (RBAC).
            </p>
          </motion.div>

          <div className="mb-12 grid gap-4 md:grid-cols-3">
            {roles.map((r, i) => (
              <motion.div
                key={r.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                whileHover={{ scale: 1.02 }}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ background: r.color, boxShadow: `0 0 12px ${r.color}` }}
                  />
                  <h3 className="text-lg font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {r.name}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {r.perms.map((p) => (
                    <span
                      key={p}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/70"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid gap-4 overflow-hidden rounded-3xl border border-white/10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                title: 'WebSocket sécurisé',
                text: 'Communication temps réel via WSS',
                img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
              },
              {
                title: 'Pare-feu & ports',
                text: 'Ouverture contrôlée et durcissement',
                img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop',
              },
              {
                title: 'Analyse des fichiers',
                text: 'Validation et limites de taille',
                img: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&h=400&fit=crop',
              },
              {
                title: 'Sauvegardes',
                text: 'VPS dédié et reprise d’activité',
                img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop',
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group relative h-48 overflow-hidden sm:h-56"
              >
                <img
                  src={card.img}
                  alt={card.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h4 className="font-bold text-white" style={{ fontFamily: 'Syne, sans-serif' }}>
                    {card.title}
                  </h4>
                  <p className="mt-1 text-xs text-white/55">{card.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="parcours" className="relative py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(0,201,255,0.1),_transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mb-14 max-w-2xl text-center"
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#00C9FF]">
              Parcours
            </p>
            <h2
              className="text-3xl font-extrabold tracking-tight sm:text-4xl"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Du cadrage à la mise en service
            </h2>
          </motion.div>

          <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-none absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-[#40E0D0]/40 to-transparent lg:block" />
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm"
              >
                <span
                  className="mb-4 inline-block bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-4xl font-extrabold text-transparent"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  {s.num}
                </span>
                <h3 className="mb-2 text-lg font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/50">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="cta" className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-[2rem] border border-white/15 px-6 py-14 text-center sm:px-12 sm:py-20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#007BFF]/30 via-[#0A1628] to-[#40E0D0]/20" />
            <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#00C9FF]/30 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-[#92FE9D]/25 blur-3xl" />
            <div className="relative">
              <h2
                className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                Prêt à faire{' '}
                <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
                  pulser
                </span>{' '}
                vos échanges ?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/60">
                Déployez FluxChat sur navigateur et mobile. Sécurisé, temps réel,
                prêt pour vos équipes.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="#top"
                  className="w-full rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] px-8 py-3.5 text-sm font-bold text-[#0A1628] shadow-xl shadow-cyan-500/20 transition-transform hover:scale-105 sm:w-auto"
                >
                  Demander une démo
                </a>
                <a
                  href="#fonctionnalites"
                  className="w-full rounded-full border border-white/25 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
                >
                  Voir les fonctionnalités
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const FeatureIcon: React.FC<{ index: number }> = ({ index }) => {
  const icons = [
    <path key="0" d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" strokeLinecap="round" strokeLinejoin="round" />,
    <><path key="1a" d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" strokeLinecap="round" /><circle key="1b" cx="9" cy="7" r="4" /><path key="1c" d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" strokeLinecap="round" /></>,
    <path key="2" d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" strokeLinecap="round" />,
    <path key="3" d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" strokeLinecap="round" strokeLinejoin="round" />,
    <><circle key="4a" cx="11" cy="11" r="8" /><path key="4b" d="M21 21l-4.35-4.35" strokeLinecap="round" /></>,
    <path key="5" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />,
  ];
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      {icons[index]}
    </svg>
  );
};

export default HomePage;
