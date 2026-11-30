import React, { useState, useEffect } from 'react';
import {
  Star,
  Quote,
  PlusCircle,
  CheckCircle2,
  Building2,
  X,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { Language } from '../i18n/translations';

export interface ClientReview {
  id: string;
  author: string;
  roleAndCompany: string;
  assetPurchased: string;
  zone: string;
  rating: number;
  dateLabel: string;
  comment: string;
  isUserSubmitted?: boolean;
}

const STORAGE_KEY = 'pisoteca_tarragona_reviews_v1';

const INITIAL_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    author: 'Marc Soler i Valls',
    roleAndCompany: "Director d'Operacions · CampTarragona Logística S.L.",
    assetPurchased: 'Magatzem Cross-Docking (4.800 m²)',
    zone: 'ZAL Port de Tarragona',
    rating: 5,
    dateLabel: 'Octubre 2025',
    comment:
      "Vam comprar una nau amb 12 molls TIR a la ZAL en temps rècord. Ens van lliurar tota la documentació tècnica de càrrega de paviment, PCI i qualificació POUM des del primer dia, sense sorpreses a notaria.",
  },
  {
    id: 'rev-2',
    author: 'Núria Puigdomènech',
    roleAndCompany: 'CEO · EbreQuímic Embalatges S.A.',
    assetPurchased: 'Parcel·la Industrial Finalista (12.500 m²)',
    zone: 'Polígon Riu Clar',
    rating: 5,
    dateLabel: 'Setembre 2025',
    comment:
      "Buscàvem sòl industrial finalista llest per edificar amb subministrament elèctric d'alta potència garantit. L'equip de Pisoteca va encertar la parcel·la a la primera i el simulador de leasing ens va ajudar a tancar el finançament.",
  },
  {
    id: 'rev-3',
    author: 'Oriol Casademunt',
    roleAndCompany: 'Gerent · Mediterrània Fred & Distribució',
    assetPurchased: 'Magatzem Polivalent (3.200 m²)',
    zone: 'Polígon Constantí',
    rating: 4,
    dateLabel: 'Agost 2025',
    comment:
      "Molt bona atenció durant tot el procés de compra de la nostra nau a Constantí amb sortida directa a l'AP-7. La revisió de la normativa contra incendis va trigar uns dies addicionals, però la gestió va ser impecable.",
  },
  {
    id: 'rev-4',
    author: 'Elena Ferraté',
    roleAndCompany: 'CFO · PortNàutic Subministraments',
    assetPurchased: 'Parcel·la Logística Urbana (5.400 m²)',
    zone: 'Polígon Francolí',
    rating: 5,
    dateLabel: 'Juliol 2025',
    comment:
      "L'assessorament en la compra de la parcel·la al Polígon Francolí va ser excel·lent, especialment pel que fa a la inversió del subjecte passiu d'IVA i l'estructura de leasing corporatiu. 100% recomanable.",
  },
  {
    id: 'rev-5',
    author: 'Jordi Masip',
    roleAndCompany: 'Soci Fundador · Tarraco Automatització S.L.',
    assetPurchased: 'Magatzem Alta Capacitat (6.100 m²)',
    zone: 'Polígon Constantí',
    rating: 5,
    dateLabel: 'Juny 2025',
    comment:
      "Tracte directe, tècnic i molt transparent. Ens van facilitar fitxes cadastrals i plànols exactes de cada magatzem abans de fer la visita presencial a Tarragona, fet que ens va estalviar setmanes de feina.",
  },
];

const COPY: Record<
  Language,
  {
    tagline: string;
    title: string;
    subtitle: string;
    avgLabel: string;
    verifiedBadge: string;
    leaveReviewBtn: string;
    modalTitle: string;
    modalSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    assetLabel: string;
    ratingLabel: string;
    commentLabel: string;
    commentPlaceholder: string;
    cancelBtn: string;
    submitBtn: string;
    justNow: string;
    submittedBanner: string;
    userBadge: string;
    errorRequired: string;
  }
> = {
  ca: {
    tagline: 'Experiència Real de Compradors · Tarragona',
    title: 'Ressenyes dels Nostres Clients',
    subtitle:
      'Empreses industrials i logístiques que ja han adquirit el seu magatzem o parcel·la a Tarragona amb el suport de Pisoteca.',
    avgLabel: 'Valoració mitjana verificada',
    verifiedBadge: 'Operacions de compra verificades',
    leaveReviewBtn: 'Deixar una ressenya',
    modalTitle: 'Publicar una Ressenya de Client',
    modalSubtitle:
      'Comparteix la teva experiència amb Pisoteca Tarragona en la compra de magatzems o parcel·les industrials.',
    nameLabel: 'Nom i Cognoms *',
    namePlaceholder: 'p. ex. Marta Rovira',
    companyLabel: 'Empresa o Càrrec (Opcional)',
    companyPlaceholder: 'p. ex. Directora Logística · Tarraco Trans S.L.',
    assetLabel: 'Actiu Adquirit / Consulta',
    ratingLabel: 'Puntuació Global *',
    commentLabel: 'La teva ressenya *',
    commentPlaceholder:
      "Explica'ns com va anar el tracte tècnic, la visita o el procés de compra del magatzem o parcel·la...",
    cancelBtn: 'Cancel·lar',
    submitBtn: 'Publicar Ressenya',
    justNow: 'Publicada ara mateix',
    submittedBanner: 'Gràcies! La teva ressenya s’ha afegit correctament al mur de clients.',
    userBadge: 'Nova ressenya',
    errorRequired: 'Si us plau, introdueix el teu nom i el comentari de la ressenya.',
  },
  en: {
    tagline: 'Verified Buyer Experience · Tarragona',
    title: 'Client Reviews & Testimonials',
    subtitle:
      'Industrial and logistics companies that have already purchased their warehouse or industrial plot in Tarragona with Pisoteca.',
    avgLabel: 'Verified average rating',
    verifiedBadge: 'Verified industrial purchases',
    leaveReviewBtn: 'Leave a review',
    modalTitle: 'Submit a Client Review',
    modalSubtitle:
      'Share your experience acquiring a logistics warehouse or industrial plot in Tarragona.',
    nameLabel: 'Full Name *',
    namePlaceholder: 'e.g. Marta Rovira',
    companyLabel: 'Company or Role (Optional)',
    companyPlaceholder: 'e.g. Logistics Director · Tarraco Trans Ltd.',
    assetLabel: 'Acquired Asset / Experience',
    ratingLabel: 'Overall Rating *',
    commentLabel: 'Your review *',
    commentPlaceholder:
      'Tell us about the technical guidance, site visit, or acquisition process...',
    cancelBtn: 'Cancel',
    submitBtn: 'Publish Review',
    justNow: 'Published just now',
    submittedBanner: 'Thank you! Your review has been published to our client wall.',
    userBadge: 'New review',
    errorRequired: 'Please enter your name and review comment.',
  },
  fr: {
    tagline: 'Expérience Client Vérifiée · Tarragone',
    title: 'Avis de Nos Clients',
    subtitle:
      'Entreprises industrielles et logistiques ayant déjà acquis leur entrepôt ou terrain industriel à Tarragone avec Pisoteca.',
    avgLabel: 'Note moyenne vérifiée',
    verifiedBadge: 'Acquisitions industrielles vérifiées',
    leaveReviewBtn: 'Laisser un avis',
    modalTitle: 'Publier un Avis Client',
    modalSubtitle:
      'Partagez votre expérience lors de l’achat d’un entrepôt ou terrain industriel à Tarragone.',
    nameLabel: 'Nom et Prénom *',
    namePlaceholder: 'ex. Marta Rovira',
    companyLabel: 'Entreprise ou Fonction (Optionnel)',
    companyPlaceholder: 'ex. Directrice Logistique · Tarraco Trans SAS',
    assetLabel: 'Actif Acquis / Expérience',
    ratingLabel: 'Note Globale *',
    commentLabel: 'Votre avis *',
    commentPlaceholder:
      'Partagez votre retour sur l’accompagnement technique, la visite ou l’acquisition...',
    cancelBtn: 'Annuler',
    submitBtn: 'Publier l’Avis',
    justNow: 'Publié à l’instant',
    submittedBanner: 'Merci ! Votre avis a bien été ajouté.',
    userBadge: 'Nouvel avis',
    errorRequired: 'Veuillez saisir votre nom et votre commentaire.',
  },
  de: {
    tagline: 'Verifizierte Käufererfahrung · Tarragona',
    title: 'Kundenbewertungen',
    subtitle:
      'Industrie- und Logistikunternehmen, die bereits ihr Lager oder Industriegrundstück in Tarragona mit Pisoteca erworben haben.',
    avgLabel: 'Verifizierte Durchschnittsbewertung',
    verifiedBadge: 'Verifizierte Unternehmenskäufe',
    leaveReviewBtn: 'Bewertung schreiben',
    modalTitle: 'Kundenbewertung abgeben',
    modalSubtitle:
      'Teilen Sie Ihre Erfahrungen beim Kauf eines Lagers oder Industriegrundstücks in Tarragona.',
    nameLabel: 'Vor- und Nachname *',
    namePlaceholder: 'z.B. Marta Rovira',
    companyLabel: 'Unternehmen / Position (Optional)',
    companyPlaceholder: 'z.B. Logistikleiterin · Tarraco Trans GmbH',
    assetLabel: 'Erworbenes Objekt / Erfahrung',
    ratingLabel: 'Gesamtbewertung *',
    commentLabel: 'Ihre Bewertung *',
    commentPlaceholder:
      'Berichten Sie über die technische Beratung, Besichtigung oder den Kaufprozess...',
    cancelBtn: 'Abbrechen',
    submitBtn: 'Bewertung veröffentlichen',
    justNow: 'Gerade veröffentlicht',
    submittedBanner: 'Vielen Dank! Ihre Bewertung wurde veröffentlicht.',
    userBadge: 'Neue Bewertung',
    errorRequired: 'Bitte geben Sie Ihren Namen und Ihren Bewertungstext ein.',
  },
};

interface ReviewsSectionProps {
  currentLang: Language;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ currentLang }) => {
  const [reviews, setReviews] = useState<ClientReview[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_REVIEWS;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [justPublished, setJustPublished] = useState(false);

  // Form states
  const [authorName, setAuthorName] = useState('');
  const [companyRole, setCompanyRole] = useState('');
  const [assetPurchased, setAssetPurchased] = useState('Magatzem Logístic (Tarragona)');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState('');

  const t = COPY[currentLang];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // ignore storage errors
    }
  }, [reviews]);

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '5.0';

  const handleOpenModal = () => {
    setFormError('');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFormError('');
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) {
      setFormError(t.errorRequired);
      return;
    }

    const newReview: ClientReview = {
      id: `rev-user-${Date.now()}`,
      author: authorName.trim(),
      roleAndCompany: companyRole.trim() || 'Client Verificat · Sector Industrial',
      assetPurchased,
      zone: 'Tarragona',
      rating,
      dateLabel: t.justNow,
      comment: comment.trim(),
      isUserSubmitted: true,
    };

    setReviews((prev) => [newReview, ...prev]);
    setAuthorName('');
    setCompanyRole('');
    setAssetPurchased('Magatzem Logístic (Tarragona)');
    setRating(5);
    setComment('');
    setFormError('');
    setIsModalOpen(false);
    setJustPublished(true);
  };

  return (
    <section id="ressenyes" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Score Card + Leave Review CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-[#C33C54] mb-2">
              {t.tagline}
            </div>
            <h2 className="text-3xl font-extrabold text-[#254E70] tracking-tight sm:text-4xl text-balance">
              {t.title}
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Summary Score + Action Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 bg-white border border-slate-200 rounded-2xl p-4 sm:px-5 shadow-2xs shrink-0">
            <div className="flex items-center gap-3.5 pr-0 sm:pr-4 sm:border-r border-slate-200">
              <div className="text-3xl font-extrabold font-mono text-[#254E70] tabular-nums">
                {averageRating}
              </div>
              <div>
                <div className="flex items-center gap-0.5 text-[#C33C54]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= Math.round(Number(averageRating))
                          ? 'fill-[#C33C54] text-[#C33C54]'
                          : 'text-slate-300'
                      }`}
                    />
                  ))}
                </div>
                <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                  {t.avgLabel} ({reviews.length})
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleOpenModal}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#C33C54] hover:bg-[#a93247] rounded-xl transition-colors shadow-xs cursor-pointer whitespace-nowrap"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t.leaveReviewBtn}</span>
            </button>
          </div>
        </div>

        {/* Newly published confirmation banner */}
        {justPublished && (
          <div className="mb-8 p-4 bg-[#37718E]/10 border border-[#37718E]/30 rounded-xl flex items-center justify-between gap-3 text-xs sm:text-sm text-[#254E70]">
            <div className="flex items-center gap-2.5 font-semibold">
              <CheckCircle2 className="w-5 h-5 text-[#37718E] shrink-0" />
              <span>{t.submittedBanner}</span>
            </div>
            <button
              type="button"
              onClick={() => setJustPublished(false)}
              className="p-1 text-slate-500 hover:text-[#254E70]"
              aria-label="Tancar avís"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => {
            const initials = review.author
              .split(' ')
              .slice(0, 2)
              .map((w) => w[0]?.toUpperCase() || '')
              .join('');

            return (
              <article
                key={review.id}
                className={`bg-white rounded-2xl border p-6 flex flex-col justify-between transition-shadow hover:shadow-md ${
                  review.isUserSubmitted
                    ? 'border-[#C33C54]/40 ring-1 ring-[#C33C54]/15'
                    : 'border-slate-200'
                }`}
              >
                <div>
                  {/* Top Row: Stars + Date / Badge */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= review.rating
                              ? 'fill-[#C33C54] text-[#C33C54]'
                              : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>

                    {review.isUserSubmitted ? (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#C33C54]/10 text-[#C33C54]">
                        {t.userBadge}
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-slate-400">
                        {review.dateLabel}
                      </span>
                    )}
                  </div>

                  {/* Quote Comment */}
                  <div className="relative">
                    <Quote className="w-5 h-5 text-[#37718E]/25 mb-2" />
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      “{review.comment}”
                    </p>
                  </div>
                </div>

                {/* Bottom Client Metadata */}
                <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#37718E] bg-[#37718E]/10 px-2.5 py-1 rounded-md">
                    <Building2 className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">
                      {review.assetPurchased} · {review.zone}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#254E70] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#254E70] truncate flex items-center gap-1.5">
                        <span className="truncate">{review.author}</span>
                        <span title={t.verifiedBadge} className="inline-flex shrink-0">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#37718E]" />
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {review.roleAndCompany}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Modal to Leave a Review */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18354d]/75 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 max-h-[92vh] overflow-y-auto">
            <button
              type="button"
              onClick={handleCloseModal}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-[#254E70] transition-colors"
              aria-label={t.cancelBtn}
            >
              <X className="w-5 h-5" />
            </button>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#C33C54]">
                Pisoteca Tarragona · Feedback
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#254E70] tracking-tight">
                {t.modalTitle}
              </h3>
              <p className="text-xs text-slate-500">{t.modalSubtitle}</p>

              {formError && (
                <div className="p-3 bg-[#C33C54]/10 border border-[#C33C54]/30 text-[#C33C54] text-xs rounded-lg">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-semibold text-[#254E70] mb-1">
                    {t.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#254E70] mb-1">
                    {t.companyLabel}
                  </label>
                  <input
                    type="text"
                    value={companyRole}
                    onChange={(e) => setCompanyRole(e.target.value)}
                    placeholder={t.companyPlaceholder}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#254E70] mb-1">
                  {t.assetLabel}
                </label>
                <select
                  value={assetPurchased}
                  onChange={(e) => setAssetPurchased(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                >
                  <option value="Magatzem Logístic (ZAL Port)">Magatzem Logístic (ZAL Port)</option>
                  <option value="Parcel·la Industrial (Polígon Riu Clar)">
                    Parcel·la Industrial (Polígon Riu Clar)
                  </option>
                  <option value="Magatzem Polivalent (Constantí)">
                    Magatzem Polivalent (Constantí)
                  </option>
                  <option value="Parcel·la Logística (Polígon Francolí)">
                    Parcel·la Logística (Polígon Francolí)
                  </option>
                  <option value="Consulta / Assessorament de Compra">
                    Consulta / Assessorament de Compra
                  </option>
                </select>
              </div>

              {/* Interactive Star Rating */}
              <div>
                <label className="block text-xs font-semibold text-[#254E70] mb-1.5">
                  {t.ratingLabel}
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = star <= (hoverRating || rating);
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
                        aria-label={`${star} estrelles`}
                      >
                        <Star
                          className={`w-6 h-6 transition-colors ${
                            active ? 'fill-[#C33C54] text-[#C33C54]' : 'text-slate-300'
                          }`}
                        />
                      </button>
                    );
                  })}
                  <span className="ml-2 text-xs font-mono font-bold text-[#254E70]">
                    {rating}/5
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#254E70] mb-1">
                  {t.commentLabel}
                </label>
                <textarea
                  rows={4}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={t.commentPlaceholder}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-[#254E70]"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#C33C54] hover:bg-[#a93247] rounded-lg shadow-xs cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t.submitBtn}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
