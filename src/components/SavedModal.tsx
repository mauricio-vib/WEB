import React from 'react';
import { X, Trash2, ArrowRight, Home, Calculator } from 'lucide-react';
import { Property } from '../types';
import { PROPERTIES } from '../data/mockData';
import { SafeImage } from './SafeImage';

interface SavedModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedPropertyIds: string[];
  onRemoveSaved: (id: string) => void;
  onClearAll: () => void;
  onSelectProperty: (property: Property) => void;
  onCalculateMortgage: (property: Property) => void;
}

export const SavedModal: React.FC<SavedModalProps> = ({
  isOpen,
  onClose,
  savedPropertyIds,
  onRemoveSaved,
  onClearAll,
  onSelectProperty,
  onCalculateMortgage,
}) => {
  if (!isOpen) return null;

  const savedProperties = PROPERTIES.filter((p) => savedPropertyIds.includes(p.id));

  const formatEuro = (amount: number) => {
    return new Intl.NumberFormat('ca-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18354d]/75 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 max-h-[85vh] flex flex-col">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-slate-100 text-slate-500 hover:text-[#254E70] transition-colors"
          aria-label="Tancar preferits"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-4">
          <h3 className="text-xl font-bold text-[#254E70]">
            Dossier d'Actius Industrials Guardats ({savedProperties.length})
          </h3>
          <p className="text-xs text-slate-500">
            Magatzems, parcel·les i naus seleccionats per a comparativa d'implantació i finançament a Tarragona.
          </p>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {savedProperties.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <Home className="w-10 h-10 mx-auto mb-2 opacity-50 text-[#37718E]" />
              <p className="text-sm font-semibold text-[#254E70]">Encara no has desat cap actiu al dossier</p>
              <p className="text-xs text-slate-500 mt-1">
                Fes clic a la icona de marcador a qualsevol fitxa de magatzem o parcel·la per afegir-la a l'estudi.
              </p>
            </div>
          ) : (
            savedProperties.map((prop) => (
              <div
                key={prop.id}
                className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl border border-[#37718E]/20 hover:border-[#37718E]/50 transition-colors"
              >
                <SafeImage
                  src={prop.image}
                  alt={prop.title}
                  fallbackTitle={prop.title}
                  className="w-16 h-16 rounded-lg object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-[#37718E] truncate">{prop.neighborhood}</div>
                  <h4 className="text-xs font-bold text-[#254E70] truncate">{prop.title}</h4>
                  <div className="text-xs font-mono font-extrabold text-[#254E70] mt-0.5">
                    {formatEuro(prop.price)} · <span className="text-slate-500 font-normal">{prop.surface} m²</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => {
                      onClose();
                      onSelectProperty(prop);
                    }}
                    className="p-2 text-xs font-semibold bg-white border border-[#37718E]/25 hover:bg-[#37718E]/5 rounded-lg text-[#254E70]"
                    title="Veure fitxa completa"
                  >
                    Detalls
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      onCalculateMortgage(prop);
                    }}
                    className="p-2 text-xs font-semibold bg-[#C33C54] hover:bg-[#a93247] text-white rounded-lg"
                    title="Calcular finançament"
                  >
                    <Calculator className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onRemoveSaved(prop.id)}
                    className="p-2 text-slate-400 hover:text-[#C33C54] transition-colors"
                    title="Eliminar de favorits"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {savedProperties.length > 0 && (
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-4">
            <button
              onClick={onClearAll}
              className="text-xs text-slate-500 hover:text-[#C33C54] transition-colors underline"
            >
              Buidar llista
            </button>
            <button
              onClick={onClose}
              className="px-5 py-2 text-xs font-semibold text-white bg-[#254E70] rounded-lg hover:bg-[#1b3a54]"
            >
              Continuar explorant
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
