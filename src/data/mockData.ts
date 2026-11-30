import { Property, BlogPost, ServiceCard } from '../types';

import heroLogisticsImg from '../assets/images/hero_tarragona_logistics_1794327587908.jpg';
import warehouseLogisticsImg from '../assets/images/magatzem_logistic_nau_1794328464091.jpg';
import industrialPlotImg from '../assets/images/parcela_industrial_zal_1794328464463.jpg';
import industrialFacilityImg from '../assets/images/nau_industrial_poligon_1794328465979.jpg';

export const HERO_IMAGE = heroLogisticsImg;
export const WAREHOUSE_LOGISTICS_IMAGE = warehouseLogisticsImg;
export const INDUSTRIAL_PLOT_IMAGE = industrialPlotImg;
export const INDUSTRIAL_FACILITY_IMAGE = industrialFacilityImg;

export const PROPERTIES: Property[] = [
  {
    id: 'prop-log-1',
    title: 'Plataforma Logística Cross-Docking d’Última Generació a la ZAL Port de Tarragona',
    type: 'magatzem',
    price: 3450000,
    location: 'Port de Tarragona',
    neighborhood: 'ZAL Port de Tarragona',
    address: 'Avinguda dels Transitaris, Parcel·la Z-12',
    surface: 8500,
    plotSurface: 14200,
    loadingDocks: 18,
    clearHeight: 12.5,
    powerCapacity: '630 kW (Trafo propi)',
    fireProtection: 'Ruixadors ESFR tipus Early Suppression + BIEs 25mm + Alarma sectoritzada',
    maneuverYard: 4200,
    energyRating: 'A+',
    tag: 'Accés Duaner Directe',
    description: 'Magatzem logístic d’alta capacitat preparat per a operadors internacionals de transport, distribució FMCG o comerç exterior. Disposa de 18 molls hidràulics amb abrics d’estanqueïtat, solera de formigó amb planimetria FM2 i resistència de 60 kN/m², coberta fotovoltaica de 250 kW i 600 m² d’oficines corporatives representatives.',
    image: WAREHOUSE_LOGISTICS_IMAGE,
    features: [
      '18 molls de càrrega hidràulics per a tràilers de 40 tones',
      'Alçada lliure útil sota jàssera de 12,50 metres',
      'Pati de maniobres perimetral de 4.200 m² amb doble accés de seguretat',
      'Recinte duaner autoritzat (DDA / ADT) integrat amb l’Autoritat Portuària'
    ],
    cadastralRef: '4390088ZAL0012P0001TT',
    urbanisticStatus: 'Sòl logístic portuari intensiu (ZAL Tarragona) amb concessió llarga durada',
    customsLogisticsAdvantage: 'Connexió multimodal ferroviària i marítima sense tràmits de trànsit exterior.',
    mapCoords: { x: 25, y: 74, gps: '41.0972° N, 1.2156° E' }
  },
  {
    id: 'prop-plot-1',
    title: 'Macro-Parcel·la Industrial i Logística Finalista al Polígon Riu Clar',
    type: 'parcela',
    price: 1850000,
    location: 'Eix Logístic Tarragona',
    neighborhood: 'Polígon Riu Clar',
    address: 'Carrer del Coure, Illa Industrial 4',
    surface: 12800,
    powerCapacity: 'Alta tensió disponible a peu de parcel·la (línia 25 kV)',
    fireProtection: 'Hidrants exteriors municipals connectats a xarxa d’alta pressió',
    energyRating: 'Exempt',
    tag: 'Sòl Finalista Immediat',
    description: 'Parcel·la industrial plana i urbanitzada d’edificabilitat directa clau 14b, situada estratègicament a la sortida de l’autovia A-27 i l’AP-7. Apte per a la construcció d’una nau industrial aïllada tipus C de fins a 8.900 m² de sostre amb alçada màxima de 14 metres.',
    image: INDUSTRIAL_PLOT_IMAGE,
    features: [
      'Superfície de sòl neta de 12.800 m² completament explanada i compactada',
      'Façana de 115 metres lineals amb accés directe per a vehicles pesants',
      'Xarxa d’aigua industrial, sanejament separatiu i fibra òptica dedicada',
      'Llicència d’obres tramitable immediatament sense necessitat de reparcel·lació'
    ],
    cadastralRef: '4392211RC4433K0002MN',
    urbanisticStatus: 'Sòl urbà industrial consolidat - Coeficient d’edificabilitat 0,70 m²st/m²s',
    customsLogisticsAdvantage: 'A 4 minuts del Port de Tarragona i 2 minuts de l’enllaç de l’AP-7 cap a Barcelona i València.',
    mapCoords: { x: 35, y: 39, gps: '41.1248° N, 1.2191° E' }
  },
  {
    id: 'prop-nau-1',
    title: 'Magatzem Logístic i Nau Industrial amb 6 Molls a Constantí',
    type: 'magatzem',
    price: 1650000,
    location: 'Àrea Metropolitana Tarragona',
    neighborhood: 'Polígon Constantí',
    address: 'Avinguda de les Indústries, 18',
    surface: 4200,
    plotSurface: 6100,
    loadingDocks: 6,
    clearHeight: 10.2,
    powerCapacity: '250 kW contractats ampliable a 400 kW',
    fireProtection: 'Xarxa de BIEs i ruixadors interiors, certificat de risc mitjà tipus 5',
    maneuverYard: 1900,
    energyRating: 'A',
    tag: 'Lliurament Immediat',
    description: 'Magatzem industrial d’excel·lent capacitat operativa construït en estructura de formigó prefabricat i panell sandvitx d’alta densitat. Disposa de 3.600 m² de nau diàfana per a magatzem o distribució, 600 m² d’oficines de control logístic amb climatització VRF i 6 molls de càrrega frontals.',
    image: INDUSTRIAL_FACILITY_IMAGE,
    features: [
      '6 molls de càrrega hidràulics + 2 portes TIR a cota zero',
      'Zona d’oficines de gestió logística completament condicionada',
      'Paviment antipols de quars amb capacitat de càrrega de 5.000 kg/m²',
      'Pàrquing privat per a 32 vehicles i zona d’estacionament de tràilers'
    ],
    cadastralRef: '4393344CST8899L0003ZX',
    urbanisticStatus: 'Ús industrial i emmagatzematge categoria 3a i 4a',
    customsLogisticsAdvantage: 'Ubicació estratègica a prop de l’Aeroport de Reus i enllaç ràpid amb l’A-27.',
    mapCoords: { x: 23, y: 21, gps: '41.1536° N, 1.2014° E' }
  },
  {
    id: 'prop-plot-2',
    title: 'Parcel·la Logística Urbana amb Façana a Autovia al Polígon Francolí',
    type: 'parcela',
    price: 980000,
    location: 'Tarragona Sud',
    neighborhood: 'Polígon Francolí',
    address: 'Carrer dels Transports, Solar 9',
    surface: 5400,
    powerCapacity: 'Transformador a peu de solar 400 kW',
    energyRating: 'Exempt',
    tag: 'Última Milla Portuària',
    description: 'Sòl industrial finalista apte per a nau de distribució urbana o magatzem de recanvis industrials. Ubicació immillorable per a empreses que necessiten accés instantani tant al Port de Tarragona com al centre urbà i la xarxa d’autovies.',
    image: INDUSTRIAL_PLOT_IMAGE,
    features: [
      '5.400 m² de parcel·la plana tancada perimetralment amb mur de formigó',
      'Edificabilitat de 3.800 m² de sostre en planta baixa més altell',
      'Accessibilitat directa per a combois especials i tràilers Euro-Modulars',
      'Zona industrial consolidada amb serveis de seguretat privada'
    ],
    cadastralRef: '4391122FR5566D0005OP',
    urbanisticStatus: 'Sòl urbà industrial clau 14a - Ocupació màxima 70%',
    customsLogisticsAdvantage: 'A menys de 800 metres de les portes de control duaner del Port de Tarragona.',
    mapCoords: { x: 39, y: 57, gps: '41.1112° N, 1.2268° E' }
  }
];

export const SERVICES: ServiceCard[] = [
  {
    id: 'srv-magatzem-zal',
    internalRef: 'PIS-VND-MAG-01',
    technicalCode: 'CODI TÈCNIC: TAR-ZAL-CL14 · TIPUS C',
    categoryTag: 'Venda · Magatzems Logístics Cross-Docking',
    assetFilterType: 'magatzem',
    title: 'Venda de Magatzems Logístics de Gran Capacitat (ZAL Port)',
    definition:
      'Comercialització i transmissió patrimonial d’actius immobiliaris logístics d’última generació en règim de compravenda directa o leasing immobiliari. Plataformes dissenyades per a emmagatzematge intensiu i càrrega/descàrrega ràpida, ubicades en sòl portuari estratègic del Port de Tarragona.',
    image: WAREHOUSE_LOGISTICS_IMAGE,
    keySpecs: [
      {
        parameter: 'Superfície Construïda / Parcel·la',
        value: '8.500 m² const. sobre 14.200 m² sòl',
        normative: 'POUM ZAL Portuari',
      },
      {
        parameter: 'Solera Industrial & Planimetria',
        value: '60 kN/m² · Planimetria làser FM2',
        normative: 'Norma TR34 / EN 15620',
      },
      {
        parameter: 'Dotació de Molls i Alçada Lliure',
        value: '18 molls hidràulics · 12,50 m útils',
        normative: 'Gàlib Tràiler 40t EU',
      },
      {
        parameter: 'Protecció Incendis i Energia',
        value: 'Ruixadors ESFR + 630 kW + 250 kW FV',
        normative: 'RSCIEI RD 2267/2004 (A+)',
      },
    ],
    deliverables: [
      'Nota simple registral i certificació cadastral verificada',
      'Certificat d’eficiència energètica A+ i llicència d’activitat tipus C',
      'Plànols estructurals d’enginyeria, solera FM2 i instal·lació PCI',
      'Estructuració fiscal mitjançant inversió del subjecte passiu d’IVA (AJD 1,5%)',
    ],
    applicableNorms:
      'Reglament de Seguretat Contra Incendis en Establiments Industrials (RSCIEI Tipus C), CTE DB-SE i Pla Especial Portuari de la ZAL de Tarragona.',
  },
  {
    id: 'srv-parcela-finalista',
    internalRef: 'PIS-VND-SOL-02',
    technicalCode: 'CODI TÈCNIC: UR-14A/14B · SÒL FINALISTA',
    categoryTag: 'Venda · Parcel·les Industrials Finalistes',
    assetFilterType: 'parcela',
    title: 'Venda de Parcel·les Industrials Finalistes Urbanitzades',
    definition:
      'Compravenda de solars industrials plenament urbanitzats i explanats als polígons Riu Clar i Francolí (Tarragona). Terrenys amb qualificació urbanística directa que permeten sol·licitar llicència d’obra major immediata per edificar naus o magatzems a mida.',
    image: INDUSTRIAL_PLOT_IMAGE,
    keySpecs: [
      {
        parameter: 'Superfície de Sòl Disponible',
        value: '5.400 m² a 12.800 m² nets',
        normative: 'Qualificació Clau 14a / 14b',
      },
      {
        parameter: 'Edificabilitat i Ocupació Màxima',
        value: '0,70 m²st/m²s · Ocupació 70% · H 14m',
        normative: 'POUM Tarragona Industrial',
      },
      {
        parameter: 'Subministrament Elèctric i Serveis',
        value: 'Línia 25 kV / 400 kW a peu de solar',
        normative: 'REBT & Xarxa Separativa',
      },
      {
        parameter: 'Façana i Accessos Pesants',
        value: 'Fins a 115 m lineals · Enllaç A-27 / AP-7',
        normative: 'Apte per a Euro-Modulars',
      },
    ],
    deliverables: [
      'Cèdula i certificat d’aprofitament urbanístic municipal vigent',
      'Estudi topogràfic i geotècnic de capacitat portant del terreny',
      'Acreditació de connexions a xarxa elèctrica MT, aigua i fibra òptica',
      'Acompanyament notarial i simulació financera per a societats (SL/SA)',
    ],
    applicableNorms:
      'Text Refós de la Llei d’Urbanisme de Catalunya (TRLUC), Ordenances d’Edificació Industrial Clau 14a/14b de Tarragona i normativa d’accessibilitat pesant.',
  },
  {
    id: 'srv-nau-polivalent',
    internalRef: 'PIS-VND-NAU-03',
    technicalCode: 'CODI TÈCNIC: CST-IND-RM5 · LLIURAMENT IMMEDIAT',
    categoryTag: 'Venda · Magatzems i Naus Polivalents',
    assetFilterType: 'magatzem',
    title: 'Venda de Naus i Magatzems Polivalents Clau en Mà (Constantí)',
    definition:
      'Venda directa d’edificacions industrials i magatzems mitjans de lliurament immediat al Polígon Industrial de Constantí. Dissenyats amb estructura de formigó prefabricat, pati de maniobres privat i oficines corporatives integrades per a implantació ràpida.',
    image: INDUSTRIAL_FACILITY_IMAGE,
    keySpecs: [
      {
        parameter: 'Superfície Nau + Oficines',
        value: '4.200 m² const. (3.600 + 600) / 6.100 m²',
        normative: 'Categoria 3a i 4a',
      },
      {
        parameter: 'Paviment i Càrrega Admissible',
        value: '5.000 kg/m² quars antipols',
        normative: 'Alçada lliure 10,20 m',
      },
      {
        parameter: 'Accessos i Pati de Maniobres',
        value: '6 molls hidràulics + 2 portes TIR · 1.900 m²',
        normative: '32 places pàrquing privat',
      },
      {
        parameter: 'Potència i Risc d’Incendi',
        value: '250 kW (amp. 400 kW) · Risc Mitjà 5',
        normative: 'Certificació Energètica A',
      },
    ],
    deliverables: [
      'Projecte tècnic visat i certificat final d’obra de la nau industrial',
      'Memòria d’instal·lacions PCI (BIEs i ruixadors) i butlletí elèctric BT/MT',
      'Planimetria d’oficines climatitzades VRF i distribució de pati privat',
      'Modelització de quota de leasing o hipoteca corporativa amb deducció IS 25%',
    ],
    applicableNorms:
      'RSCIEI Risc Mitjà Nivell 5, Reglament d’Instal·lacions Tèrmiques en Edificis (RITE) i Ordenança Industrial del Polígon de Constantí.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Per què les empreses logístiques escullen Tarragona per a la seva expansió',
    date: '10 de febrer de 2026',
    readTime: '5 min de lectura',
    category: 'Estratègia & Hub Portuari',
    excerpt: 'L’encreuament privilegiat entre el Port de Tarragona, l’ample de via europeu del Corredor Mediterrani i l’autovia A-27 converteixen Tarragona en la ubicació més competitiva del sud d’Europa.',
    content: 'Tarragona ofereix avantatges competitius insuperables per a les empreses industrials i logístiques que cerquen créixer. Amb una disponibilitat de sòl a preus molt més competitius que la primera corona de Barcelona i una connectivitat directa amb les principals rutes marítimes i terrestres, la Zona d’Activitats Logístiques (ZAL) i el Polígon Riu Clar s’han convertit en pols d’atracció per a empreses i operadors multinacionals. A Pisoteca facilitem aquesta implantació amb la compravenda de magatzems logístics i parcel·les industrials llestes per edificar.',
    author: 'Equip d’Anàlisi Immobiliària Pisoteca'
  },
  {
    id: 'blog-2',
    title: 'Comprar una nau o parcel·la a través de Societat (SL/SA): Fiscalitat i Deduccions',
    date: '28 de gener de 2026',
    readTime: '6 min de lectura',
    category: 'Fiscalitat Corporativa & Finançament',
    excerpt: 'Inversió del subjecte passiu d’IVA, deducció d’amortització a l’Impost de Societats (25%) i claus del leasing immobiliari per a naus a Tarragona.',
    content: 'Quan una empresa adquireix un magatzem logístic o un solar industrial, l’operació es pot estructurar sota la renúncia a l’exempció d’IVA i aplicació de la inversió del subjecte passiu, eliminant la necessitat d’avançar l’impost i liquidant únicament l’AJD (1,5% a Catalunya). A més, les quotes d’interès del préstec o leasing i la depreciació de la construcció són 100% deduïbles en l’Impost sobre Societats. El nostre simulador financer corporatiu incorpora aquests criteris per a una decisió d’inversió informada.',
    author: 'Departament Financer Corporatiu'
  },
  {
    id: 'blog-3',
    title: 'Guia de Sòl Industrial a Tarragona: Riu Clar, Francolí, ZAL i Constantí',
    date: '15 de gener de 2026',
    readTime: '4 min de lectura',
    category: 'Urbanisme & Polígons',
    excerpt: 'Anàlisi comparatiu de preus de metre quadrat, accessos per a vehicles pesants de gran tonatge i potència elèctrica disponible per zones.',
    content: 'La tria del polígon industrial depèn de la naturalesa de l’activitat empresarial. El Polígon Riu Clar és ideal per a empreses de transport i logística pesant amb trànsit diari de tràilers. La ZAL del Port de Tarragona està concebuda per a empreses amb tràfic marítim i valor afegit duaner (ADT/DDA). Constantí ofereix parcel·les de grans dimensions amb preus ajustats a prop de l’aeroport. A Pisoteca disposem d’un mapa d’oportunitats actualitzat per guiar la implantació del teu negoci.',
    author: 'Àrea de Sòl Industrial Pisoteca'
  }
];
