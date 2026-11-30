import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Factory,
  Loader2,
  MessageSquare,
} from 'lucide-react';
import { Language, TRANSLATIONS } from '../i18n/translations';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xvkadweg';

interface ContactSectionProps {
  currentLang: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ currentLang }) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    inquiryType: 'consulta_general',
    requiredSurface: 'no-aplica',
    message: '',
    privacyAccepted: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const t = TRANSLATIONS[currentLang].contact;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg(
        currentLang === 'en'
          ? 'Please fill all required fields (name, email, and message).'
          : currentLang === 'de'
          ? 'Bitte füllen Sie alle Pflichtfelder aus (Name, E-Mail und Nachricht).'
          : currentLang === 'fr'
          ? 'Veuillez remplir tous les champs obligatoires (nom, courriel et message).'
          : 'Si us plau, omple els camps obligatoris (nom, correu i missatge).'
      );
      return;
    }

    if (!formData.privacyAccepted) {
      setErrorMsg(
        currentLang === 'en'
          ? 'Please accept the privacy policy to continue.'
          : currentLang === 'de'
          ? 'Bitte akzeptieren Sie die Datenschutzerklärung.'
          : currentLang === 'fr'
          ? 'Veuillez accepter la politique de confidentialité.'
          : 'Has d’acceptar la política de privacitat per continuar.'
      );
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          company: formData.company.trim() || 'Consulta particular / No indicada',
          email: formData.email.trim(),
          phone: formData.phone.trim() || 'No especificat',
          inquiryType: formData.inquiryType,
          requiredSurface: formData.requiredSurface,
          message: formData.message.trim(),
          language: currentLang,
          _subject: `[Pisoteca Tarragona] Nova consulta de ${formData.name.trim()}`,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const apiError =
          data && Array.isArray(data.errors) && data.errors.length > 0
            ? data.errors.map((err: { message?: string }) => err.message).filter(Boolean).join(', ')
            : '';
        throw new Error(apiError || 'Formspree request failed');
      }

      const randomTicket = `MSG-TGN-${Math.floor(100000 + Math.random() * 900000)}`;
      setTicketId(randomTicket);
      setSubmitted(true);
    } catch {
      setErrorMsg(
        currentLang === 'en'
          ? 'Could not send your message right now. Please verify your email and try again.'
          : currentLang === 'de'
          ? 'Ihre Nachricht konnte derzeit nicht gesendet werden. Bitte prüfen Sie Ihre Angaben.'
          : currentLang === 'fr'
          ? 'Impossible d’envoyer votre message pour le moment. Veuillez réessayer.'
          : 'No s’ha pogut enviar el missatge en aquest moment. Revisa el correu i torna-ho a provar.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      inquiryType: 'consulta_general',
      requiredSurface: 'no-aplica',
      message: '',
      privacyAccepted: false,
    });
    setErrorMsg('');
    setSubmitted(false);
  };

  return (
    <section id="contacte" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Office Information & Coverage (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <h3 className="text-base font-bold text-[#254E70] border-b border-slate-200 pb-3">
                {t.officeTitle}
              </h3>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-[#C33C54]/10 text-[#C33C54] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-slate-500">{t.addressLabel}</div>
                  <div className="text-sm font-semibold text-[#254E70] mt-0.5">
                    {t.addressVal}
                  </div>
                  <div className="text-xs text-slate-600">{t.addressSub}</div>
                  <div className="text-[11px] text-[#C33C54] font-medium mt-1">
                    {t.addressNote}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-[#254E70]/10 text-[#254E70] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-slate-500">{t.phoneLabel}</div>
                  <a
                    href="tel:+34977248819"
                    className="text-sm font-semibold text-[#254E70] hover:text-[#C33C54] transition-colors block mt-0.5 font-mono"
                  >
                    {t.phoneVal}
                  </a>
                  <div className="text-xs text-slate-500">{t.phoneSub}</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-[#37718E]/15 text-[#37718E] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-slate-500">{t.emailLabel}</div>
                  <a
                    href="mailto:expansio@pisoteca-tarragona.cat"
                    className="text-sm font-semibold text-[#254E70] hover:text-[#C33C54] transition-colors block mt-0.5"
                  >
                    {t.emailVal}
                  </a>
                  <div className="text-xs text-slate-500">{t.emailSub}</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-lg bg-[#37718E]/15 text-[#37718E] shrink-0">
                  <Factory className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase text-slate-500">{t.coverageLabel}</div>
                  <div className="text-xs font-medium text-[#254E70] mt-0.5">
                    {t.coverageVal1}
                  </div>
                  <div className="text-xs text-slate-600">
                    {t.coverageVal2}
                  </div>
                </div>
              </div>
            </div>

            {/* Strategic Logistics Badge */}
            <div className="p-4 bg-[#254E70] text-white rounded-xl border border-[#37718E]">
              <div className="text-xs font-bold text-sky-200 uppercase">{t.offmarketTitle}</div>
              <p className="text-xs text-slate-200 mt-1">
                {t.offmarketDesc}
              </p>
            </div>
          </div>

          {/* Right: Operational Messages & Inquiries Formspree Form (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs">
            {submitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 bg-[#37718E]/15 text-[#37718E] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-[#254E70]">
                  {t.successTitle}
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  {t.successDesc}
                </p>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg max-w-xs mx-auto text-xs font-mono text-slate-700">
                  <span className="text-slate-400 block text-[11px]">{t.ticketPrefix}</span>
                  <strong className="text-[#C33C54] text-sm">{ticketId}</strong>
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#C33C54] hover:bg-[#a62e44] rounded-lg transition-colors"
                  >
                    {t.anotherInquiryBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form
                action={FORMSPREE_ENDPOINT}
                method="POST"
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#37718E]">
                  <MessageSquare className="w-4 h-4 text-[#C33C54]" />
                  <span>
                    {currentLang === 'en'
                      ? 'Direct Messaging & Inquiries Channel'
                      : currentLang === 'de'
                      ? 'Direkter Nachrichten- & Anfragekanal'
                      : currentLang === 'fr'
                      ? 'Canal Direct de Messages & Demandes'
                      : 'Canal Directe de Missatges i Consultes'}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#254E70] mb-1">
                  {t.formTitle}
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  {t.formSubtitle}
                </p>

                {errorMsg && (
                  <div className="p-3 bg-[#C33C54]/10 border border-[#C33C54]/30 text-[#C33C54] text-xs rounded-lg flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Nom */}
                  <div>
                    <label htmlFor="name-input" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.nameLabel}
                    </label>
                    <input
                      id="name-input"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t.namePlaceholder}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                    />
                  </div>

                  {/* Empresa */}
                  <div>
                    <label htmlFor="company-input" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.companyLabel}
                    </label>
                    <input
                      id="company-input"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder={t.companyPlaceholder}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Correu */}
                  <div>
                    <label htmlFor="email-input" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.emailFormLabel}
                    </label>
                    <input
                      id="email-input"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={t.emailFormPlaceholder}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                    />
                  </div>

                  {/* Telèfon */}
                  <div>
                    <label htmlFor="phone-input" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.phoneFormLabel}
                    </label>
                    <input
                      id="phone-input"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+34 600 000 000"
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Motiu de la consulta / Tipus d'actiu */}
                  <div>
                    <label htmlFor="inquiry-type-select" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.assetTypeLabel}
                    </label>
                    <select
                      id="inquiry-type-select"
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                    >
                      <option value="consulta_general">
                        {currentLang === 'en'
                          ? 'General Inquiry / Direct Message'
                          : currentLang === 'de'
                          ? 'Allgemeine Anfrage / Direkte Nachricht'
                          : currentLang === 'fr'
                          ? 'Demande Générale / Message Direct'
                          : 'Consulta general o missatge directe'}
                      </option>
                      <option value="magatzem_logistic">
                        {currentLang === 'en'
                          ? 'Cross-Docking Logistics Warehouse'
                          : currentLang === 'de'
                          ? 'Cross-Docking Logistiklager'
                          : currentLang === 'fr'
                          ? 'Entrepôt Logistique Cross-Docking'
                          : 'Magatzem Logístic amb Molls (Cross-Docking)'}
                      </option>
                      <option value="parcela_industrial">
                        {currentLang === 'en'
                          ? 'Ready Industrial Plot for Construction'
                          : currentLang === 'de'
                          ? 'Voll erschlossenes Industriegrundstück'
                          : currentLang === 'fr'
                          ? 'Terrain Industriel Viabilisé'
                          : 'Parcel·la Industrial Finalista per Edificar'}
                      </option>
                      <option value="magatzem_constanti">
                        {currentLang === 'en'
                          ? 'Multipurpose Logistics Warehouse (Constanti)'
                          : currentLang === 'de'
                          ? 'Industrielles Logistiklager (Constanti)'
                          : currentLang === 'fr'
                          ? 'Entrepôt Industriel Polyvalent (Constanti)'
                          : 'Magatzem Industrial Polivalent (Constantí)'}
                      </option>
                      <option value="parcela_francoli">
                        {currentLang === 'en'
                          ? 'Urban Logistics Plot (Francoli Park)'
                          : currentLang === 'de'
                          ? 'Logistikgrundstück (Park Francoli)'
                          : currentLang === 'fr'
                          ? 'Terrain Logistique (Parc Francoli)'
                          : 'Parcel·la Logística Urbana (Polígon Francolí)'}
                      </option>
                      <option value="visita_o_pressupost">
                        {currentLang === 'en'
                          ? 'Technical Visit or Information Request'
                          : currentLang === 'de'
                          ? 'Besichtigung oder Informationsanfrage'
                          : currentLang === 'fr'
                          ? 'Demande de Visite Technique ou Information'
                          : 'Sol·licitud de visita tècnica o informació'}
                      </option>
                    </select>
                  </div>

                  {/* Metres Quadrats Estimats */}
                  <div>
                    <label htmlFor="surface-select" className="block text-xs font-semibold text-slate-700 mb-1">
                      {t.surfaceLabel}
                    </label>
                    <select
                      id="surface-select"
                      name="requiredSurface"
                      value={formData.requiredSurface}
                      onChange={(e) => setFormData({ ...formData, requiredSurface: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                    >
                      <option value="no-aplica">
                        {currentLang === 'en'
                          ? 'Not applicable / General question'
                          : currentLang === 'de'
                          ? 'Nicht zutreffend / Allgemeine Frage'
                          : currentLang === 'fr'
                          ? 'Non applicable / Question générale'
                          : 'No aplica / Consulta general'}
                      </option>
                      <option value="fins-a-2000">&lt; 2.000 m²</option>
                      <option value="2000-5000">2.000 m² – 5.000 m²</option>
                      <option value="5000-10000">5.000 m² – 10.000 m²</option>
                      <option value="mes-de-10000">&gt; 10.000 m²</option>
                    </select>
                  </div>
                </div>

                {/* Consulta Operativa / Missatge */}
                <div>
                  <label htmlFor="message-textarea" className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.messageLabel}
                  </label>
                  <textarea
                    id="message-textarea"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t.messagePlaceholder}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#37718E]"
                  />
                </div>

                {/* Checkbox de privacitat */}
                <div className="flex items-start gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="privacy-check"
                    checked={formData.privacyAccepted}
                    onChange={(e) => setFormData({ ...formData, privacyAccepted: e.target.checked })}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#C33C54] focus:ring-[#C33C54]"
                  />
                  <label htmlFor="privacy-check" className="text-[11px] text-slate-600 cursor-pointer">
                    {t.privacyLabel}
                  </label>
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-6 py-3 text-xs font-bold text-white bg-[#C33C54] hover:bg-[#a62e44] disabled:opacity-60 disabled:cursor-not-allowed rounded-lg transition-all shadow-xs flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>
                          {currentLang === 'en'
                            ? 'Sending...'
                            : currentLang === 'de'
                            ? 'Wird gesendet...'
                            : currentLang === 'fr'
                            ? 'Envoi en cours...'
                            : 'Enviant missatge...'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>{t.submitBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
