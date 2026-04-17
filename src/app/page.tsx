"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>(".reveal-on-scroll");
    if (!revealElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -40px 0px" },
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const offers = [
    {
      name: "Starter",
      price: "5$ par mois",
      description: "Pour debuter vite avec un nombre reduit de produit dans le catalogue.",
      features: [
        "Jusqu'a 20 produits",
        "Catalogue + panier + commande WhatsApp",
        "Back-office simple",
        "Ideal pour tester sans risque",
      ],
      highlighted: false,
    },
    {
      name: "Business",
      price: "10$ par mois",
      description: "Pour les vendeurs actifs qui veulent scaler simplement.",
      features: [
        "Jusqu'a 100 produits",
        "Recherche + filtres avances",
        "Gestion avancee du panier",
        "Personnalisation (logo, couleurs)",
      ],
      highlighted: true,
    },
    {
      name: "Pro",
      price: "20$ par mois",
      description: "Pour grandes boutiques marques et gros vendeurs.",
      features: [
        "Jusqu'a 300 produits (soft cap)",
        "Support prioritaire",
        "Statistiques simples (produits consultes)",
        "Multi-categories optimisees",
      ],
      highlighted: false,
    },
  ];

  const extraOffers = [
    {
      title: "Frais d'installation (one shot)",
      price: "10 a 30 USD",
      features: [
        "Configuration initiale",
        "Ajout des premiers produits (10 a 20)",
        "Personnalisation de base",
      ],
    },
    {
      title: "Offre WhatsApp directe",
      price: "30 USD setup + 10 USD/mois",
      features: [
        "Je m'occupe de tout pour toi",
        "Creation catalogue + ajout produits",
        "Formation rapide",
      ],
    },
  ];

  const positioningPoints = [
    "Application Heze gratuite au demarrage",
    "Paiement evolutif selon le volume de produits",
    "Modele hybride simple, pense pour la realite terrain en RDC",
  ];

  const customerFeatures = [
    "Navigation claire (categories, visuels, prix, descriptions)",
    "Recherche et filtres pour trouver rapidement un produit",
    "Ajout au panier en quelques clics",
    "Gestion complete du panier (modifier, ajouter ou retirer)",
    "Aucun compte requis pour commander",
    "Recapitulatif de commande clair avant validation",
    "Validation WhatsApp en un clic avec message automatique (produits, quantites, total, liens)",
  ];

  const merchantFeatures = [
    "Back-office pour ajouter, modifier ou supprimer les produits",
    "Mise a jour du catalogue en quelques minutes",
    "Aucune competence technique requise",
    "Solution adaptable a tout type de business",
  ];

  const testimonials = [
    {
      name: "Aicha M.",
      role: "Gerante, Boutique Mode",
      quote:
        "En 2 semaines, nos commandes WhatsApp sont devenues plus claires et notre taux de conversion a vraiment augmente.",
    },
    {
      name: "Patrick K.",
      role: "Responsable, Superette locale",
      quote:
        "L'equipe gagne du temps chaque jour. Les clients trouvent plus vite ce qu'ils veulent et commandent sans friction.",
    },
    {
      name: "Nadine T.",
      role: "Fondatrice, Concept Store",
      quote:
        "Le design de la vitrine est propre, pro, et nos clientes aiment la simplicite du parcours d'achat.",
    },
  ];

  return (
    <main
      className={`min-h-screen transition-colors ${
        isDarkMode
          ? "bg-slate-950 text-slate-100"
          : "bg-slate-50 text-slate-900"
      }`}
    >
      <header
        className={`reveal-on-scroll sticky top-0 z-20 border-b backdrop-blur ${
          isDarkMode
            ? "border-slate-800 bg-slate-950/85"
            : "border-slate-200 bg-white/90"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 md:px-10">
          <a href="#" className="flex items-center text-base font-bold sm:text-lg">
            <Image
              src="/icone.png"
              alt="Logo Heze Market"
              width={400}
              height={400}
              className="h-8 w-12 rounded-md object-contain sm:h-10 sm:w-16"
            />
            <span>Market</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <a href="#fonctionnalites" className="hover:opacity-80">
              Fonctionnalites
            </a>
            <a href="#offres" className="hover:opacity-80">
              Offres
            </a>
            <a href="#temoignages" className="hover:opacity-80">
              Temoignages
            </a>
          </nav>
          <button
            type="button"
            onClick={() => setIsDarkMode((prev) => !prev)}
            role="switch"
            aria-checked={isDarkMode}
            aria-label="Basculer le mode sombre"
            className={`relative inline-flex h-7 w-14 items-center rounded-full border transition sm:h-8 sm:w-16 ${
              isDarkMode
                ? "border-slate-600 bg-slate-800"
                : "border-slate-300 bg-slate-100"
            }`}
          >
            <span
              className={`absolute left-1 text-xs transition ${
                isDarkMode ? "opacity-40" : "opacity-100"
              }`}
            >
              ☀
            </span>
            <span
              className={`absolute right-1 text-xs transition ${
                isDarkMode ? "opacity-100" : "opacity-40"
              }`}
            >
              ☾
            </span>
            <span
              className={`inline-block h-5 w-5 transform rounded-full shadow-sm transition sm:h-6 sm:w-6 ${
                isDarkMode
                  ? "translate-x-7 bg-slate-950 sm:translate-x-8"
                  : "translate-x-1 bg-white"
              }`}
            />
          </button>
        </div>
      </header>

      <section className="reveal-on-scroll reveal-delay-1 mx-auto flex max-w-6xl flex-col gap-6 px-4 pb-16 pt-12 sm:gap-8 sm:px-6 sm:pt-16 md:px-10 md:pt-20">
        <span
          className={`w-fit max-w-full self-center rounded-full border px-3 py-1 text-left text-xs font-semibold shadow-sm sm:px-4 sm:py-1.5 sm:text-sm md:self-start md:text-left ${
            isDarkMode
              ? "border-emerald-300/40 bg-emerald-400/10 text-emerald-200"
              : "border-emerald-300 bg-gradient-to-r from-emerald-50 via-white to-emerald-100 text-emerald-700"
          }`}
        >
          <span className="block w-3/4 md:w-auto">
            ✨ Heze Market, votre boutique en ligne pour exposer vos produits
          </span>
        </span>
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div className="space-y-6">
            <h1
              className={`text-3xl font-bold tracking-tight sm:text-4xl md:text-4xl ${
                isDarkMode ? "text-white" : "text-slate-950"
              }`}
            >
              Donnez a votre commerce une presence en ligne avec un catalogue
              moderne qui transforme les visites en commandes.
            </h1>
            <p
              className={`max-w-xl text-base sm:text-lg ${
                isDarkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              Heze Market permet de créer sa boutique en ligne pour exposer vos produits : catalogue, prix, nouveauté et gestion du panier. Vos clients
              commandent ensuite facilement via un message WhatsApp généré par Heze Market comprenant votre panier.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#inscription"
                className="rounded-xl bg-emerald-400 px-4 py-2.5 text-center text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 sm:px-6 sm:py-3 sm:text-base"
              >
                Creer ma boutique gratuitement
              </a>
              <a
                href="#offres"
                className={`rounded-xl border px-4 py-2.5 text-center text-sm font-semibold transition sm:px-6 sm:py-3 sm:text-base ${
                  isDarkMode
                    ? "border-slate-600 text-slate-100 hover:border-slate-300"
                    : "border-slate-300 text-slate-900 hover:border-slate-500"
                }`}
              >
                Voir les formules
              </a>
            </div>
          </div>
          <div
            className={`rounded-2xl border p-4 shadow-xl sm:p-6 sm:shadow-2xl ${
              isDarkMode
                ? "border-slate-800 bg-slate-900 shadow-black/20"
                : "border-slate-200 bg-white shadow-slate-200/70"
            }`}
          >
            <h2
              className={`text-base font-semibold sm:text-lg ${
                isDarkMode ? "text-white" : "text-slate-950"
              }`}
            >
              Parcours d'achat simplifie
            </h2>
            <ul
              className={`mt-3 space-y-2 text-xs sm:mt-4 sm:space-y-3 sm:text-sm ${
                isDarkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              <li>1. Le client decouvre votre boutique en ligne et vos produits.</li>
              <li>2. Il filtre, compare et ajoute au panier en quelques clics.</li>
              <li>3. Il valide sa commande sans ouvrir compte.</li>
              <li>4. Vous recevez la commande via WhatsApp, prete a traiter.</li>
            </ul>
          </div>
        </div>
      </section>

      <section
        id="fonctionnalites"
        className={`reveal-on-scroll reveal-delay-2 border-y py-12 sm:py-16 ${
          isDarkMode
            ? "border-slate-800 bg-slate-900/40"
            : "border-slate-200 bg-white"
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-10">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <h2
              className={`text-2xl font-bold sm:text-3xl ${
                isDarkMode ? "text-white" : "text-slate-950"
              }`}
            >
              Une boutique en ligne qui fait vendre
            </h2>
            <p className={`mt-3 ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>
              Beaucoup de commerces ont de bons produits, mais manquent de visibilite
              digitale. Heze Market vous aide a presenter votre offre de facon
              professionnelle et a convertir plus facilement vos visiteurs.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <article
              className={`rounded-2xl border p-5 shadow-sm sm:p-7 ${
                isDarkMode
                  ? "border-slate-800 bg-slate-900"
                  : "border-slate-200 bg-white"
              }`}
            >
              <span className="inline-flex rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-400">
                Cote client
              </span>
              <h3
                className={`mt-3 text-lg font-semibold sm:mt-4 sm:text-xl ${
                  isDarkMode ? "text-white" : "text-slate-950"
                }`}
              >
                Une experience d'achat claire et rassurante
              </h3>
              <ul
                className={`mt-4 space-y-2 text-sm leading-6 sm:mt-5 sm:space-y-3 ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {customerFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="mt-0.5 text-emerald-400">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article
              className={`rounded-2xl border p-5 shadow-sm sm:p-7 ${
                isDarkMode
                  ? "border-slate-800 bg-slate-900"
                  : "border-slate-200 bg-white"
              }`}
            >
              <span className="inline-flex rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-400">
                Cote commercant
              </span>
              <h3
                className={`mt-3 text-lg font-semibold sm:mt-4 sm:text-xl ${
                  isDarkMode ? "text-white" : "text-slate-950"
                }`}
              >
                Une presence digitale pro et facile a gerer
              </h3>
              <ul
                className={`mt-4 space-y-2 text-sm leading-6 sm:mt-5 sm:space-y-3 ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {merchantFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="mt-0.5 text-emerald-400">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="reveal-on-scroll reveal-delay-3 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 md:px-10" id="offres">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <h2
            className={`text-2xl font-bold sm:text-3xl ${
              isDarkMode ? "text-white" : "text-slate-950"
            }`}
          >
            Offres Heze Market
          </h2>
          <p className={`mt-3 ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>
            Lancez votre boutique en ligne gratuitement. Ensuite, choisissez la
            formule adaptee a votre volume de produits et a votre ambition.
          </p>
        </div>
        <article
          className={`mb-8 rounded-2xl border p-4 sm:p-6 ${
            isDarkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
          }`}
        >
          <h3
            className={`text-base font-semibold ${
              isDarkMode ? "text-white" : "text-slate-950"
            }`}
          >
            Pourquoi ce modele fonctionne
          </h3>
          <ul
            className={`mt-4 space-y-3 text-sm ${
              isDarkMode ? "text-slate-300" : "text-slate-700"
            }`}
          >
            {positioningPoints.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/15 text-xs font-bold text-emerald-400">
                  ✓
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>
        <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {offers.map((offer) => (
            <article
              key={offer.name}
              className={`rounded-2xl border p-4 sm:p-6 ${
                offer.highlighted
                  ? "border-emerald-300 bg-emerald-400/5"
                  : isDarkMode
                    ? "border-slate-800 bg-slate-900"
                    : "border-slate-200 bg-white"
              }`}
            >
              <h3
                className={`text-lg font-semibold sm:text-xl ${
                  isDarkMode ? "text-white" : "text-slate-950"
                }`}
              >
                {offer.name}
              </h3>
              <p className="mt-1 text-xl font-bold text-emerald-300 sm:text-2xl">
                {offer.price}
              </p>
              <p
                className={`mt-3 text-sm ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {offer.description}
              </p>
              <ul
                className={`mt-5 space-y-2 text-sm ${
                  isDarkMode ? "text-slate-200" : "text-slate-700"
                }`}
              >
                {offer.features.map((feature) => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>
              <button
                type="button"
                className={`mt-5 w-full rounded-lg px-3 py-2 text-sm font-semibold transition sm:mt-6 sm:px-4 sm:text-base ${
                  offer.highlighted
                    ? "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
                    : isDarkMode
                      ? "bg-slate-800 text-white hover:bg-slate-700"
                      : "bg-slate-900 text-white hover:bg-slate-700"
                }`}
              >
                Choisir {offer.name}
              </button>
            </article>
          ))}
        </div>
        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-2">
          {extraOffers.map((offer) => (
            <article
              key={offer.title}
              className={`relative overflow-hidden rounded-2xl border p-4 shadow-sm sm:p-6 ${
                isDarkMode
                  ? "border-slate-800 bg-slate-900"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div
                className={`pointer-events-none absolute right-0 top-0 h-24 w-24 rounded-bl-[999px] ${
                  isDarkMode ? "bg-emerald-500/10" : "bg-emerald-100"
                }`}
              />
              <span className="inline-flex rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-400">
                {offer.title.includes("installation")
                  ? "Setup rapide"
                  : "Accompagnement VIP"}
              </span>
              <h3
                className={`mt-3 text-base font-semibold sm:mt-4 sm:text-lg ${
                  isDarkMode ? "text-white" : "text-slate-950"
                }`}
              >
                {offer.title}
              </h3>
              <p className="mt-2 text-xl font-extrabold text-emerald-400 sm:text-2xl">
                {offer.price}
              </p>
              <ul
                className={`mt-5 space-y-3 text-sm ${
                  isDarkMode ? "text-slate-200" : "text-slate-700"
                }`}
              >
                {offer.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="mt-0.5 text-emerald-400">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="mt-5 w-full rounded-lg bg-emerald-400 px-3 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 sm:mt-6 sm:px-4 sm:text-base"
              >
                Choisir cette option
              </button>
            </article>
          ))}
        </div>
      </section>

      <section
        id="inscription"
        className={`reveal-on-scroll border-t py-14 sm:py-20 ${
          isDarkMode
            ? "border-slate-800 bg-slate-900/60"
            : "border-slate-200 bg-slate-100"
        }`}
      >
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:gap-10 sm:px-6 md:grid-cols-2 md:px-10">
          <div className="space-y-4">
            <h2
              className={`text-2xl font-bold sm:text-3xl ${
                isDarkMode ? "text-white" : "text-slate-950"
              }`}
            >
              Inscription a la plateforme
            </h2>
            <p className={isDarkMode ? "text-slate-300" : "text-slate-600"}>
              Lancez votre boutique en ligne en quelques minutes. Choisissez votre
              offre, partagez votre besoin, et nous vous accompagnons jusqu&apos;a la
              mise en ligne.
            </p>
            <ul
              className={`space-y-2 text-sm ${
                isDarkMode ? "text-slate-200" : "text-slate-700"
              }`}
            >
              <li className="flex items-start gap-2">
                <span className="text-emerald-400">✓</span>
                <span>Mise en place rapide</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400">✓</span>
                <span>Import de votre premier catalogue</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400">✓</span>
                <span>Support de demarrage inclus</span>
              </li>
            </ul>
          </div>

          <form
            className={`space-y-4 rounded-2xl border p-4 sm:p-6 ${
              isDarkMode
                ? "border-slate-800 bg-slate-900"
                : "border-slate-200 bg-white"
            }`}
          >
            <div>
              <label htmlFor="businessName" className="mb-1 block text-sm">
                Nom du business
              </label>
              <input
                id="businessName"
                name="businessName"
                type="text"
                required
                className={`w-full rounded-lg border px-3 py-2 outline-none ring-emerald-300/30 transition focus:ring-4 ${
                  isDarkMode
                    ? "border-slate-700 bg-slate-950"
                    : "border-slate-300 bg-white"
                }`}
                placeholder="Ex: Boutique Aicha"
              />
            </div>
            <div>
              <label htmlFor="name" className="mb-1 block text-sm">
                Nom complet
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className={`w-full rounded-lg border px-3 py-2 outline-none ring-emerald-300/30 transition focus:ring-4 ${
                  isDarkMode
                    ? "border-slate-700 bg-slate-950"
                    : "border-slate-300 bg-white"
                }`}
                placeholder="Votre nom"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm">
                Email professionnel
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className={`w-full rounded-lg border px-3 py-2 outline-none ring-emerald-300/30 transition focus:ring-4 ${
                  isDarkMode
                    ? "border-slate-700 bg-slate-950"
                    : "border-slate-300 bg-white"
                }`}
                placeholder="vous@business.com"
              />
            </div>
            <div>
              <label htmlFor="phone" className="mb-1 block text-sm">
                Numero WhatsApp
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                className={`w-full rounded-lg border px-3 py-2 outline-none ring-emerald-300/30 transition focus:ring-4 ${
                  isDarkMode
                    ? "border-slate-700 bg-slate-950"
                    : "border-slate-300 bg-white"
                }`}
                placeholder="+243 ..."
              />
            </div>
            <div>
              <label htmlFor="offerType" className="mb-1 block text-sm">
                Type d&apos;offre
              </label>
              <select
                id="offerType"
                name="offerType"
                required
                defaultValue=""
                className={`w-full rounded-lg border px-3 py-2 outline-none ring-emerald-300/30 transition focus:ring-4 ${
                  isDarkMode
                    ? "border-slate-700 bg-slate-950"
                    : "border-slate-300 bg-white"
                }`}
              >
                <option value="" disabled>
                  Selectionnez une offre
                </option>
                <option value="starter">Starter - 5 USD/mois</option>
                <option value="business">Business - 10 USD/mois</option>
                <option value="pro">Pro - 20 USD/mois</option>
                <option value="setup">Frais d&apos;installation (one shot)</option>
                <option value="whatsapp-directe">
                  Offre WhatsApp directe (setup + abonnement)
                </option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 sm:py-3 sm:text-base"
            >
              Creer mon compte Heze Market
            </button>
            <p className={`text-xs ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
              En vous inscrivant, vous acceptez d&apos;etre contacte pour activer
              votre espace.
            </p>
          </form>
        </div>
      </section>

      <section className="reveal-on-scroll reveal-delay-1 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 md:px-10" id="temoignages">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2
              className={`text-2xl font-bold sm:text-3xl ${
                isDarkMode ? "text-white" : "text-slate-950"
              }`}
            >
              Ce que disent nos clients
            </h2>
            <p className={`mt-3 ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>
              Des retours concrets de commerces qui utilisent deja la plateforme au
              quotidien.
            </p>
          </div>
          <div
            className={`rounded-xl border px-3 py-2 text-xs font-medium sm:px-4 sm:py-3 sm:text-sm ${
              isDarkMode
                ? "border-slate-800 bg-slate-900 text-slate-200"
                : "border-slate-200 bg-white text-slate-700"
            }`}
          >
            ★★★★★ Satisfaction client
          </div>
        </div>
        <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className={`rounded-2xl border p-4 shadow-sm sm:p-6 ${
                isDarkMode
                  ? "border-slate-800 bg-slate-900"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="mb-3 text-emerald-400">★★★★★</div>
              <p
                className={`text-sm leading-6 italic ${
                  isDarkMode ? "text-slate-300" : "text-slate-600"
                }`}
              >
                &quot;{testimonial.quote}&quot;
              </p>
              <div
                className={`mt-5 border-t pt-4 ${
                  isDarkMode ? "border-slate-800" : "border-slate-200"
                }`}
              >
                <p
                  className={`font-semibold ${
                    isDarkMode ? "text-white" : "text-slate-950"
                  }`}
                >
                  {testimonial.name}
                </p>
                <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                  {testimonial.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer
        className={`reveal-on-scroll reveal-delay-2 border-t ${
          isDarkMode
            ? "border-slate-800 bg-slate-950"
            : "border-slate-200 bg-white"
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm md:flex-row md:items-center md:justify-between md:px-10">
          <p className={isDarkMode ? "text-slate-400" : "text-slate-500"}>
            © 2026 Heze Market. Tous droits reserves.
          </p>
          <div className="flex gap-5">
            <a href="#offres" className="hover:opacity-80">
              Offres
            </a>
            <a href="#temoignages" className="hover:opacity-80">
              Temoignages
            </a>
            <a href="#inscription" className="hover:opacity-80">
              Inscription
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
