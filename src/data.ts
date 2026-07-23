import { ServiceFeature, SolutionTier, SectorDetail, Testimonial, Partner } from './types';

export const SERVICES_DATA: ServiceFeature[] = [
  {
    title: "Géolocalisation et cartes d’itinéraires",
    description: "Visualisation instantanée et intelligence géographique pour votre flotte.",
    points: [
      "Identifiez en un clic les véhicules les plus proches d’une intervention urgente.",
      "Localisez facilement l'ensemble de votre parc en temps réel 24h/24.",
      "Visualisez la vitesse de vos conducteurs à chaque étape du trajet grâce à un code couleur intelligent."
    ]
  },
  {
    title: "Éco-conduite & Télématique",
    description: "Valorisez la conduite responsable et maîtrisez votre empreinte carbone.",
    points: [
      "Évaluez vos conducteurs via des scores objectifs basés sur la vitesse, les accélérations et les freinages.",
      "Analysez finement le style de conduite pour corriger les comportements à risque.",
      "Sensibilisez vos équipes afin de réduire les accidents, l'usure mécanique et les dépenses de carburant."
    ]
  },
  {
    title: "Carnets de route automatisés",
    description: "Une traçabilité légale et administrative totale de vos ressources mobiles.",
    points: [
      "Recevez des rapports d'activité quotidiens structurés et automatisés.",
      "Accédez à l'historique complet de chaque trajet : horaires exacts, temps d'arrêt et itinéraires.",
      "Contrôlez l'usage des véhicules en dehors des heures de travail et des zones autorisées.",
      "Suivez avec précision le temps passé sur site pour optimiser votre facturation client."
    ]
  },
  {
    title: "GeoFencing et ChronoFencing illimité",
    description: "Définissez vos frontières spatiales et temporelles en ligne.",
    points: [
      "Définissez des zones géographiques (polygones, cercles) et des plages horaires obligatoires ou interdites.",
      "Tracez vos propres corridors et chantiers sur la carte interactive.",
      "Recevez des alertes instantanées (SMS, Email, Notification) en cas d'entrée ou sortie de zone non autorisée.",
      "Soyez alerté immédiatement de toute activité nocturne ou de week-end anormale."
    ]
  },
  {
    title: "Rapports d’activité détaillés",
    description: "Transformez vos données de mobilité connectée en décisions stratégiques.",
    points: [
      "Optimisez le suivi des tournées, des kilométrages et de la productivité.",
      "Libérez vos équipes des tâches administratives chronophages de saisie manuelle.",
      "Accédez à une suite complète de rapports analytiques, configurables et envoyés automatiquement par email.",
      "Exportez instantanément l'ensemble de vos rapports sous format Excel et PDF."
    ]
  },
  {
    title: "Analyse Carte Carburant",
    description: "Contrôlez et optimisez chaque litre de carburant consommé.",
    points: [
      "Suivez vos dépenses réelles en couplant les transactions de cartes carburant aux trajets GPS.",
      "Calculez automatiquement la consommation moyenne pour identifier immédiatement les siphonnages et anomalies.",
      "Encouragez l'éco-conduite pour réduire significativement vos dépenses globales en énergie."
    ]
  }
];

export const SOLUTIONS_DATA: SolutionTier[] = [
  {
    id: "fleet-start",
    name: "FLEET’START",
    badge: "Agilité & Flexibilité",
    contractTerm: "Usage temporaire / court terme",
    description: "Une solution de géolocalisation légère, simple et rapide à déployer. Idéale pour un suivi ponctuel de vos actifs sans engagement de longue durée.",
    recommendedFor: "Recommandé pour les TPE, professionnels indépendants ou structures recherchant une solution plug-and-play, pratique et immédiatement opérationnelle.",
    features: [
      "Géolocalisation GPS en temps réel",
      "Installation ultra-rapide (Plug & Play)",
      "Sans engagement de durée rigide",
      "Interface web et application mobile intuitive",
      "Alertes de base (vitesse et mouvement)",
      "Idéal pour l'assistance temporaire ou les événements"
    ]
  },
  {
    id: "fleet-track",
    name: "FLEET’TRACK",
    badge: "Optimisation PME",
    contractTerm: "Engagement 12 Mois",
    description: "Une solution GPS robuste et complète pour les PME souhaitant rationaliser leurs opérations terrain. Permet un pilotage optimal de l'activité avec une parfaite maîtrise budgétaire.",
    recommendedFor: "Recommandé pour les PME en quête d’efficacité opérationnelle, d'économie de carburant et de suivi rigoureux des temps de trajet de leurs collaborateurs.",
    features: [
      "Suivi GPS haute précision",
      "Engagement flexible sur 12 mois",
      "Analyse approfondie des itinéraires et trajets",
      "Rapports automatisés d'activité",
      "Suivi de la consommation de carburant estimée",
      "GeoFencing et alertes de zones",
      "Support technique client dédié"
    ],
    popular: true
  },
  {
    id: "fleet-pro",
    name: "FLEET’PRO",
    badge: "Télématique Premium",
    contractTerm: "Engagement 36 Mois",
    description: "La solution sur-mesure d'élite basée sur notre technologie avancée Fleet Technology. Offre une intégration télématique totale et une automatisation complète des flottes complexes.",
    recommendedFor: "Recommandé pour les grandes entreprises, institutions et structures multisites à fort volume, exigeant une personnalisation avancée et un support de haut niveau.",
    features: [
      "Technologie embarquée Fleet Technology avancée",
      "Contrat long terme sécurisé sur 36 mois",
      "Éco-conduite avancée avec capteurs accélérométriques",
      "Diagnostic moteur en temps réel (CAN-Bus / OBD)",
      "Intégration d'API personnalisée avec votre ERP",
      "Garantie matérielle intégrale de 36 mois",
      "Support dédié 24h/24 & 7j/7 par un chargé de compte",
      "Simulateur de conduite mobile et formation inclus"
    ]
  }
];

export const SECTORS_DATA: SectorDetail[] = [
  {
    id: "logistique",
    title: "Logistique & Supply Chain",
    tagline: "Fluidité & Traçabilité totale",
    description: "Le secteur de la logistique exige une rapidité et une précision sans faille. Efficient Technology digitalise votre chaîne d'approvisionnement pour offrir une visibilité absolue sur vos flux terrain, de l'entrepôt au client final.",
    points: [
      "Suivi à la minute près des véhicules de livraison pour éliminer les retards.",
      "Planification intelligente des itinéraires pour éviter les détours coûteux.",
      "Alertes d'arrêts prolongés suspectifs ou d'ouverture de porte non autorisée."
    ],
    whyUs: [
      "Réactivité maximale grâce aux alertes en direct.",
      "Solutions modulaires adaptées à vos flux et hubs géographiques.",
      "Optimisation prouvée du taux de service client (SLA)."
    ]
  },
  {
    id: "transport",
    title: "Transport & Distribution",
    tagline: "Performance au long cours",
    description: "Pilier de l'économie, le transport longue distance fait face à des enjeux stricts de rentabilité, de sécurité des cargaisons et de conformité réglementaire. Nos technologies de pointe préservent vos marges opérationnelles.",
    points: [
      "Suivi en temps réel des camions et de la cargaison sur l'ensemble du réseau national.",
      "Suivi des temps de conduite pour préserver la sécurité des chauffeurs.",
      "Analyses approfondies de la consommation de carburant par trajet."
    ],
    whyUs: [
      "Parfaite conformité avec les réglementations de transport marocaines.",
      "Réduction significative du vol de carburant et de marchandises.",
      "Fiabilité d'une solution de télématique éprouvée sur plus de 15 000 véhicules."
    ]
  },
  {
    id: "btp",
    title: "BTP & Construction",
    tagline: "Sécurité & Rendement des chantiers",
    description: "Gérer un parc d'engins lourds et de véhicules légers répartis sur de multiples chantiers est un défi complexe. Nos solutions d'une grande robustesse physique résistent aux conditions de terrain les plus difficiles.",
    points: [
      "Localisation exacte et suivi d'utilisation des engins de chantier en temps réel.",
      "Planification rigoureuse de la maintenance préventive basée sur les heures moteur.",
      "Protection contre le vol d'engins et le siphonnage de carburant sur site."
    ],
    whyUs: [
      "Matériel robuste, étanche et hautement résistant adapté aux chantiers.",
      "Suivi précis de l'utilisation réelle des engins pour réduire les temps de ralenti inutiles.",
      "Amélioration directe de la rentabilité et du respect des plannings de vos chantiers."
    ]
  },
  {
    id: "assistance",
    title: "Assistance Automobile",
    tagline: "Réactivité absolue en urgence",
    description: "Lorsqu'un automobiliste est en détresse, chaque seconde compte. Notre système permet aux compagnies d'assistance de coordonner leurs dépanneuses avec une efficacité et une transparence maximales.",
    points: [
      "Localisation instantanée de l'intégralité de votre flotte de dépanneuses.",
      "Attribution automatique de l'intervention au technicien le plus proche.",
      "Rapports détaillés d'activité pour certification auprès des assureurs partenaires."
    ],
    whyUs: [
      "Réduction majeure du temps d'attente des clients en panne.",
      "Preuve de service indiscutable avec traçabilité complète des interventions.",
      "Amélioration des performances de vos équipes de dépannage."
    ]
  },
  {
    id: "energies",
    title: "Énergies & Environnement",
    tagline: "Durabilité, Sécurité & RSE",
    description: "Que ce soit pour la distribution d'eau, d'électricité, de gaz ou la collecte de déchets, la gestion des équipes d'intervention d'urgence requiert une planification minutieuse et une sécurité sans faille.",
    points: [
      "Géolocalisation continue des techniciens d'intervention pour assurer leur sécurité.",
      "Optimisation des tournées périodiques pour réduire la consommation énergétique globale.",
      "Suivi d'utilisation des équipements spéciaux (pompes, génératrices)."
    ],
    whyUs: [
      "Soutien direct de vos objectifs de réduction des émissions de CO2 (RSE).",
      "Traçabilité rigoureuse indispensable pour les délégataires de services publics.",
      "Haute fiabilité des systèmes pour la gestion des infrastructures d'utilité publique."
    ]
  },
  {
    id: "medical",
    title: "Services Médicaux & Urgences",
    tagline: "Coordination vitale & Sécurité",
    description: "Pour les cliniques, ambulances et services de soins, la gestion des déplacements est une question de santé publique. Nous garantissons une coordination fluide pour la sécurité des soignants et la réactivité des soins.",
    points: [
      "Suivi prioritaire en direct des ambulances pour fluidifier les urgences.",
      "Optimisation logistique du transport d'équipements sensibles et de prélèvements.",
      "Contrôle de l'entretien rigoureux et régulier des véhicules sanitaires."
    ],
    whyUs: [
      "Sécurité absolue et confidentialité stricte des données collectées.",
      "Optimisation des temps de réponse lors des interventions critiques de santé.",
      "Garantie de continuité de service pour les établissements médicaux."
    ]
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "test-1",
    text: "Grâce aux solutions de télématique d’Efficient Technology, nous avons optimisé nos tournées de maintenance et réduit considérablement nos émissions de CO₂. La plateforme nous offre une visibilité en temps réel sur nos véhicules, ce qui nous permet de combiner performance opérationnelle et engagement environnemental.",
    author: "M. Youssef Alami",
    role: "Directeur Logistique",
    company: "Entreprise Énergie Verte / Énergies et Environnement",
    rating: 5
  },
  {
    id: "test-2",
    text: "La géolocalisation GPS et le suivi avancé de notre flotte nous ont permis de réduire les délais de livraison et d’améliorer la satisfaction client. Nos chauffeurs bénéficient d’un accompagnement précis, et nous avons gagné en sécurité comme en productivité.",
    author: "Mme. Kenza Bensouda",
    role: "Responsable Flotte & Transport",
    company: "Maroc Logistique Express",
    rating: 5
  },
  {
    id: "test-3",
    text: "Dans le secteur du BTP, la maîtrise des engins et véhicules est cruciale. Avec Efficient Technology, nous avons une gestion optimisée des chantiers et un meilleur contrôle de l’utilisation des ressources. Résultat : une réduction des coûts de carburant et une meilleure fiabilité des plannings.",
    author: "M. Tarik El Fassi",
    role: "Directeur des Opérations",
    company: "Atlas Bâtiment & Génie Civil",
    rating: 5
  },
  {
    id: "test-4",
    text: "Nos interventions d’urgence exigent rapidité et précision. Les solutions de géolocalisation d’Efficient Technology nous permettent de localiser immédiatement le véhicule le plus proche et de garantir une prise en charge plus rapide des bénéficiaires. C’est un véritable gain de réactivité et de sécurité.",
    author: "Dr. Amine Chraibi",
    role: "Médecin Chef & Coordinateur",
    company: "Service Ambulancier de Casablanca",
    rating: 5
  },
  {
    id: "test-5",
    text: "Nous avons pu sécuriser et digitaliser le suivi de nos équipes terrain grâce aux outils d’Efficient Technology. Le contrôle des trajets, la planification des interventions et la remontée d’informations en temps réel renforcent notre efficacité dans la gestion des réseaux d’eau et d’assainissement.",
    author: "M. Mehdi Saidi",
    role: "Chef de Division Réseaux",
    company: "Société des Eaux et Assainissement",
    rating: 5
  }
];

export const PARTNERS_DATA: Partner[] = [
  {
    name: "Royal Automobile Club Marocain (RACM)",
    description: "Institution historique marocaine, engagée depuis 1958 dans la promotion de la sécurité routière, du développement du sport automobile et de la mobilité durable au Maroc.",
    collaboration: "Efficient Technology collabore activement avec le RACM pour équiper des caravanes de formation à la prévention routière et intégrer des outils technologiques d'analyse de conduite auprès des conducteurs professionnels."
  }
];

export const HISTORY_TIMELINE = [
  {
    year: "2007",
    title: "Origines & Fondation",
    description: "Création d'Efficient Technology en tant que distributeur de solutions de géolocalisation de pointe. Première introduction de traceurs GPS à haute sensibilité sur le marché marocain."
  },
  {
    year: "2018",
    title: "Intégration & R&D",
    description: "Transition majeure : Efficient Technology devient intégrateur de solutions et développe son propre écosystème de logiciels, d'interfaces et de rapports analytiques adaptés au contexte réglementaire et routier marocain."
  },
  {
    year: "2023",
    title: "Mobilité Connectée & Élite",
    description: "Lancement de la plateforme avancée Fleet Technology et déploiement à grande échelle de projets nationaux. Ouverture du premier centre de formation de sécurité routière avec simulateur de conduite mobile unique au Maroc."
  }
];
