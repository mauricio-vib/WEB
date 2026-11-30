import React from 'react';
import { X, Shield, BookOpen, Cookie, GraduationCap } from 'lucide-react';

interface LegalModalProps {
  type: 'avis-legal' | 'privacitat' | 'cookies' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18354d]/75 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 max-h-[85vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-[#254E70] transition-colors"
          aria-label="Tancar modal legal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Student Project Badge */}
        <div className="p-3 bg-[#37718E]/10 border border-[#37718E]/25 rounded-xl mb-4 flex items-center gap-2 text-xs text-[#254E70] font-medium">
          <GraduationCap className="w-4 h-4 text-[#C33C54] shrink-0" />
          <span>
            <strong>Projecte acadèmic estudiantil:</strong> Aquesta web i els seus termes són de caràcter estrictament docent i fictici.
          </span>
        </div>

        {type === 'avis-legal' && (
          <div className="space-y-4 text-xs text-slate-600 leading-relaxed">
            <h3 className="text-xl font-bold text-[#254E70] mb-2">Avís Legal Fictici</h3>
            <p>
              En compliment de la Llei 34/2002 de Serveis de la Societat de la Informació i de Comerç Electrònic (LSSI-CE), s'informa que aquesta plataforma anomenada <strong>Pisoteca</strong> és un projecte acadèmic de simulació web especialitzat exclusivament en la venda de magatzems logístics i parcel·les industrials a Tarragona.
            </p>
            <p>
              <strong>Titular fictici:</strong> Pisoteca Sòl i Magatzems Industrials S.L. (Entitat Didàctica Simulada)<br />
              <strong>CIF Fictici:</strong> B-43000000<br />
              <strong>Domicili didàctic:</strong> Rambla Nova, 42, 43003 Tarragona<br />
              <strong>Contacte:</strong> expansio@pisoteca-tarragona.cat
            </p>
            <p>
              Els preus, càlculs de leasing financer i referències cadastrals mostrats són recreacions simulades per a finalitats formatives i no constitueixen una oferta comercial vinculant ni un assessorament financer homologat pel Banc d'Espanya.
            </p>
          </div>
        )}

        {type === 'privacitat' && (
          <div className="space-y-4 text-xs text-slate-600 leading-relaxed">
            <h3 className="text-xl font-bold text-[#254E70] mb-2">Política de Privacitat Fictícia</h3>
            <p>
              D'acord amb el Reglament General de Protecció de Dades (RGPD UE 2016/679) i la LOPDGDD 3/2018, t'informem que les dades introduïdes en els formularis d'aquesta web de demostració no són emmagatzemades en servidors de producció ni cedides a terceres empreses.
            </p>
            <p>
              <strong>Finalitat:</strong> Demostració formativa de formulari de contacte i simulador de viabilitat financera.<br />
              <strong>Legitimació:</strong> Consentiment de la persona usuària en entorn de prova estudiantil.<br />
              <strong>Drets ARCO:</strong> En ser una web acadèmica sense base de dades persistent, no es realitzen perfilats de navegació.
            </p>
          </div>
        )}

        {type === 'cookies' && (
          <div className="space-y-4 text-xs text-slate-600 leading-relaxed">
            <h3 className="text-xl font-bold text-[#254E70] mb-2">Política de Cookies Didàctica</h3>
            <p>
              Aquest lloc web utilitza exclusivament cookies tècniques i emmagatzematge local de sessió (localStorage) per recordar els immobles guardats i els paràmetres del simulador hipotecari en el teu navegador.
            </p>
            <p>
              No s'utilitzen cookies de tercers amb finalitat publicitària o de rastreig creuat. Pots esborrar l'emmagatzematge local en qualsevol moment des de les preferències del teu navegador web.
            </p>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-white bg-[#254E70] rounded-lg hover:bg-[#1b3a54]"
          >
            Entès
          </button>
        </div>
      </div>
    </div>
  );
};
