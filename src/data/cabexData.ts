export interface IsoStandard {
  code: string;
  title: string;
  category: 'Qualité' | 'HSE & Énergie' | 'Alimentaire & Médical' | 'Sécurité IT';
  objective: string;
  summary: string;
  benefits: string[];
  featuredInFiche: boolean;
}

export interface AuditService {
  id: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface Commitment {
  title: string;
  description: string;
}

export const CABEX_COMPANY = {
  legalName: 'EURL CAB.EX Certification',
  brandMark: 'CAB.EX — Contrôle & Expertise',
  subtitle: 'CAB.EX – CERTIFICATION ALGERIA',
  partnerName: 'B-ADVANCY CERTIFICATION LTD UK',
  partnerShort: 'B-ADVANCY',
  territory: 'Algérie',
  address: 'La petite Zone industrielle n° 27, Dar El Beida, Alger, Algérie',
  phones: [
    '+213 (0) 540 76 15 30',
    '+213 (0) 661 74 27 39',
    '+213 (0) 560 42 70 25',
  ],
  emails: ['certification@cabex.dz', 'mbedra@cabex.dz'],
  primaryEmail: 'certification@cabex.dz',
  website: 'www.cabex.dz',
  docRefs: {
    header: 'EN/CR/000-00',
    fiche: 'EN/CR/001-00',
    effectiveDate: '01-06-2025',
  },
  legalPlaceholders: {
    rc: '[À compléter par EURL CAB.EX]',
    nif: '[À compléter par EURL CAB.EX]',
    nis: '[À compléter par EURL CAB.EX]',
    article: '[À compléter par EURL CAB.EX]',
  },
};

export const ACCREDITATIONS = [
  {
    name: 'ASIB',
    role: 'Reconnaissance internationale d’accréditation',
  },
  {
    name: 'Global ISO Register',
    role: 'Registre mondial des certificats délivrés',
  },
  {
    name: 'Exemplar Global Inc.',
    role: 'Qualification et certification des auditeurs',
  },
  {
    name: 'IAF Cert Search',
    role: 'Vérification et traçabilité internationale',
  },
];

export const ISO_STANDARDS: IsoStandard[] = [
  {
    code: 'ISO 9001:2015',
    title: 'Management de la qualité',
    category: 'Qualité',
    objective: 'Management de la qualité',
    summary:
      'Structuration de vos processus internes, maîtrise de la satisfaction client et amélioration continue de la performance opérationnelle.',
    benefits: [
      'Accès facilité aux appels d’offres nationaux et internationaux',
      'Standardisation et fiabilité des processus métier',
      'Maîtrise des risques et satisfaction client mesurée',
    ],
    featuredInFiche: true,
  },
  {
    code: 'ISO 14001:2015',
    title: 'Management environnemental',
    category: 'HSE & Énergie',
    objective: 'Management environnemental',
    summary:
      'Maîtrise des impacts environnementaux, conformité aux exigences réglementaires et optimisation de l’utilisation des ressources.',
    benefits: [
      'Prévention des pollutions et gestion maîtrisée des déchets',
      'Preuve de conformité réglementaire face aux inspections',
      'Valorisation RSE auprès des donneurs d’ordre',
    ],
    featuredInFiche: true,
  },
  {
    code: 'ISO 45001:2018',
    title: 'Santé et sécurité au travail',
    category: 'HSE & Énergie',
    objective: 'Santé et sécurité au travail',
    summary:
      'Prévention des accidents du travail et des maladies professionnelles grâce à une gouvernance proactive des risques SST.',
    benefits: [
      'Réduction des incidents et arrêts de travail sur site',
      'Conformité stricte aux standards HSE industriels et BTP',
      'Engagement visible envers la protection des collaborateurs',
    ],
    featuredInFiche: true,
  },
  {
    code: 'ISO 22000:2018',
    title: 'Sécurité des denrées alimentaires',
    category: 'Alimentaire & Médical',
    objective: 'Sécurité des denrées alimentaires (HACCP intégré)',
    summary:
      'Maîtrise complète de la chaîne alimentaire de la réception à la distribution, intégrant les principes HACCP.',
    benefits: [
      'Sécurisation sanitaire de la production et du catering',
      'Traçabilité renforcée sur toute la chaîne logistique',
      'Conformité exigée par la grande distribution et l’export',
    ],
    featuredInFiche: true,
  },
  {
    code: 'ISO 50001:2018',
    title: 'Management de l’énergie',
    category: 'HSE & Énergie',
    objective: 'Management de l’énergie',
    summary:
      'Suivi systématique des consommations énergétiques, réduction des coûts d’exploitation et amélioration de l’efficacité énergétique.',
    benefits: [
      'Maîtrise des postes énergivores sur sites industriels',
      'Réduction durable des coûts opérationnels',
      'Alignement avec les objectifs de transition énergétique',
    ],
    featuredInFiche: false,
  },
  {
    code: 'ISO 27001:2022',
    title: 'Sécurité de l’information',
    category: 'Sécurité IT',
    objective: 'Sécurité de l’information',
    summary:
      'Protection de la confidentialité, de l’intégrité et de la disponibilité des actifs informationnels et systèmes IT.',
    benefits: [
      'Gouvernance structurée des risques cyber et données sensibles',
      'Confiance renforcée des partenaires bancaires, IT et publics',
      'Conformité aux exigences de sécurité des systèmes d’information',
    ],
    featuredInFiche: false,
  },
  {
    code: 'ISO 13485:2016',
    title: 'Dispositifs médicaux',
    category: 'Alimentaire & Médical',
    objective: 'Qualité pour les dispositifs médicaux',
    summary:
      'Exigences réglementaires spécifiques pour la conception, la fabrication, le stockage et la distribution de dispositifs médicaux.',
    benefits: [
      'Traçabilité rigoureuse et maîtrise des risques cliniques',
      'Conformité aux cahiers des charges du secteur de la santé',
      'Accès sécurisé aux marchés médicaux et hospitaliers',
    ],
    featuredInFiche: false,
  },
];

export const AUDIT_SERVICES: AuditService[] = [
  {
    id: 'initial',
    title: 'Certification initiale',
    subtitle: '1er cycle — Audit de phase 1 et phase 2',
    description:
      'Évaluation complète en deux étapes : revue documentaire de préparation (Phase 1), puis audit approfondi de conformité sur site (Phase 2).',
  },
  {
    id: 'surveillance',
    title: 'Audits de surveillance',
    subtitle: 'Année 1 et Année 2',
    description:
      'Vérifications annuelles permettant d’attester le maintien efficace du système de management et l’amélioration continue.',
  },
  {
    id: 'renouvellement',
    title: 'Audits de renouvellement',
    subtitle: 'Fin de cycle de 3 ans',
    description:
      'Réévaluation complète à l’issue du cycle triennal en vue de la reconduction officielle de votre certificat.',
  },
  {
    id: 'combines',
    title: 'Audits combinés (QSE / Multi-normes)',
    subtitle: 'ISO 9001 + 14001 + 45001, etc.',
    description:
      'Planification mutualisée des audits pour les entreprises engagées sur plusieurs référentiels, optimisant délais et coûts.',
  },
  {
    id: 'transfert',
    title: 'Audits de transfert',
    subtitle: 'Changement d’organisme certificateur',
    description:
      'Reprise encadrée de votre certification existante vers B-ADVANCY via EURL CAB.EX sans rupture de validité.',
  },
  {
    id: 'distance',
    title: 'Audits à distance',
    subtitle: 'Sous conditions d’éligibilité',
    description:
      'Conduite sécurisée de vérifications documentaires et d’entretiens à distance lorsque le référentiel et le contexte le permettent.',
  },
  {
    id: 'fournisseurs',
    title: 'Accompagnement aux audits fournisseurs',
    subtitle: 'Chaînes d’approvisionnement',
    description:
      'Appui méthodologique et évaluations ciblées pour fiabiliser la conformité qualité et sécurité de vos sous-traitants et partenaires.',
  },
];

export const ADDED_VALUES = [
  'Reconnaissance internationale de vos certificats',
  'Accès facilité aux marchés internationaux et appels d’offres',
  'Amélioration continue de la qualité, de la sécurité et de l’environnement',
  'Preuve de conformité réglementaire face aux inspections ou contrôles',
  'Image de marque professionnelle renforcée',
];

export const COVERED_SECTORS = [
  'Industrie manufacturière et transformation',
  'Pétrole et gaz',
  'Agroalimentaire et logistique',
  'Automobile et sous-traitance industrielle',
  'BTP et maintenance industrielle',
  'Catering et prestations de services',
  'IT, services, transport et distribution',
];

export const LOCAL_COMMITMENTS: Commitment[] = [
  {
    title: 'Proximité',
    description:
      'Nous parlons votre langue, intervenons sur tout le territoire algérien et comprenons vos réalités opérationnelles terrain.',
  },
  {
    title: 'Réactivité',
    description:
      'Étude rapide de votre fiche de renseignements (EN/CR/001-00) et planification fluide de vos dates d’audit.',
  },
  {
    title: 'Neutralité',
    description:
      'Audits impartiaux, rigoureux et constructifs menés selon les exigences strictes d’indépendance de la certification.',
  },
  {
    title: 'Accompagnement',
    description:
      'Soutien administratif et documentaire structuré pour préparer sereinement chaque étape du cycle d’audit.',
  },
];
