export const conversations = [
  {
    id: 1,
    name: 'Camille Durand',
    role: 'Design',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face',
    lastMessage: 'Le prototype est prêt pour la revue',
    time: '09:42',
    unread: 2,
    online: true,
  },
  {
    id: 2,
    name: 'Salon Produit',
    role: 'Groupe',
    avatar:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=120&h=120&fit=crop',
    lastMessage: 'Lucas : On valide le sprint demain',
    time: '09:18',
    unread: 5,
    online: false,
  },
  {
    id: 3,
    name: 'Thomas Leroy',
    role: 'Engineering',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face',
    lastMessage: 'WebSocket stabilisé en staging',
    time: '08:55',
    unread: 0,
    online: true,
  },
  {
    id: 4,
    name: 'Support Client',
    role: 'Salon',
    avatar:
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=120&h=120&fit=crop',
    lastMessage: 'Ticket #4821 résolu',
    time: 'Hier',
    unread: 0,
    online: false,
  },
];

export const chatMessages = [
  {
    id: 1,
    from: 'them',
    text: 'Bonjour ! Le déploiement de FluxChat est planifié pour 14h.',
    time: '09:30',
  },
  {
    id: 2,
    from: 'me',
    text: 'Parfait. Les tests de charge sont validés ?',
    time: '09:32',
  },
  {
    id: 3,
    from: 'them',
    text: 'Oui, 12k connexions simultanées sans latence perceptible.',
    time: '09:33',
  },
  {
    id: 4,
    from: 'me',
    text: 'Excellent. On active les notifications push aussi.',
    time: '09:35',
  },
  {
    id: 5,
    from: 'them',
    text: 'Fichier joint : rapport-securite.pdf',
    time: '09:36',
    file: true,
  },
];

export const features = [
  {
    title: 'Messagerie temps réel',
    description:
      'Échanges privés 1 à 1 instantanés via WebSocket sécurisé (WSS).',
    accent: '#007BFF',
  },
  {
    title: 'Salons & groupes',
    description:
      'Créez des espaces thématiques pour vos équipes et projets.',
    accent: '#40E0D0',
  },
  {
    title: 'Partage de fichiers',
    description:
      'Documents, images et pièces jointes protégés et analysés.',
    accent: '#00C9FF',
  },
  {
    title: 'Notifications push',
    description:
      'Alertes web et mobiles pour ne manquer aucun message critique.',
    accent: '#92FE9D',
  },
  {
    title: 'Historique & recherche',
    description:
      'Retrouvez chaque conversation grâce à une recherche puissante.',
    accent: '#7B1FA2',
  },
  {
    title: 'Rôles & droits RBAC',
    description:
      'Administrateurs, modérateurs et utilisateurs sous contrôle fin.',
    accent: '#007BFF',
  },
];

export const steps = [
  {
    num: '01',
    title: 'Cadrage',
    text: 'Choix de la plateforme, de l’hébergement et de la solution.',
  },
  {
    num: '02',
    title: 'Infrastructure',
    text: 'Sécurisation réseau, SSL/TLS, pare-feu et ports contrôlés.',
  },
  {
    num: '03',
    title: 'Déploiement',
    text: 'Configuration du service, tests charge et multi-appareils.',
  },
  {
    num: '04',
    title: 'Mise en service',
    text: 'Go-live, documentation et prise en main des administrateurs.',
  },
];

export const roles = [
  {
    name: 'Administrateur',
    perms: ['Comptes', 'Rôles', 'Salons', 'Journaux', 'Sécurité'],
    color: '#007BFF',
  },
  {
    name: 'Modérateur',
    perms: ['Modération', 'Salons', 'Historique'],
    color: '#40E0D0',
  },
  {
    name: 'Utilisateur',
    perms: ['Messages', 'Fichiers', 'Notifications'],
    color: '#92FE9D',
  },
];

export const stats = [
  { label: 'Messages / jour', value: '2,4 M' },
  { label: 'Latence moyenne', value: '< 40 ms' },
  { label: 'Disponibilité', value: '99,99 %' },
  { label: 'Chiffrement', value: 'TLS 1.3' },
];
