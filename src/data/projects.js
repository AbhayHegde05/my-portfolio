// DYNAMIC CONTENT — will move to backend API (see portfolio.js header).
// Projects selected for showcase: the 3 from the resume + 4 add-on builds.

export const projects = [
  {
    id: 'cultural-heritage',
    title: 'Cultural Heritage Preservation',
    category: 'Digital Preservation Platform',
    description:
      'A digital conservation platform where communities upload and safeguard their culture — manuscripts, rituals, and heritage sites — that are fragile or impossible to preserve physically.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Cloud Storage'],
    highlights: [
      'Users contribute and curate digital records of culture & heritage',
      'Secure upload & archival of manuscripts and historical artifacts',
      'Interactive heritage-site maps with rich media storytelling',
    ],
    year: '2025',
    status: 'In Development',
    featured: true,
    links: { live: '#', repo: '#' },
  },
  {
    id: 'pet-nest',
    title: 'Pet Nest',
    category: 'Pet Care & Commerce Platform',
    description:
      'An all-in-one pet-friendly platform to buy or adopt pets, with dedicated veterinarians and nutritionists, an inbuilt shop for supplements and food, and full vaccination/injection tracking.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'SQL'],
    highlights: [
      'Pet adoption & marketplace with verified breeders/sellers',
      'In-app vet & nutritionist consultations and appointment booking',
      'Built-in shop for food, supplements & medicines with vaccination records',
    ],
    year: '2025',
    status: 'In Development',
    featured: true,
    links: { live: '#', repo: '#' },
  },
  {
    id: 'movie-bot',
    title: 'CineBrief — Telegram Movie Bot',
    category: 'Telegram Bot · AI Recommendations',
    description:
      'A Telegram bot that recommends movies and serves up a brief of the story, reviews, and ratings — your personal movie companion right inside chat.',
    tech: ['Python', 'Telegram Bot API', 'TMDB API', 'NLP'],
    highlights: [
      'Personalized movie recommendations by genre, mood & taste',
      'Instant story briefs, critic + audience reviews, and ratings',
      'Natural-language queries ("something like Inception but lighter")',
    ],
    year: '2024',
    status: 'Live',
    featured: true,
    links: { live: '#', repo: '#' },
  },
  {
    id: 'dr-appointment',
    title: 'MediConnect — Doctor Appointment App',
    category: 'Healthcare · Booking Platform',
    description:
      'An online doctor appointment platform with routine and urgent/emergency booking, plus instant call connectivity with doctors when every second counts.',
    tech: ['React', 'Node.js', 'Express.js', 'SQL', 'WebRTC'],
    highlights: [
      'Routine & urgent/emergency appointment booking',
      'One-tap emergency call/connect with on-call doctors',
      'Doctor profiles, availability slots & visit history',
    ],
    year: '2025',
    status: 'In Development',
    featured: false,
    links: { live: '#', repo: '#' },
  },
  {
    id: 'book-resell',
    title: 'Second Hand Book Reselling Platform',
    category: 'Marketplace',
    description:
      'A marketplace to buy and sell used books, making reading affordable by connecting student sellers with buyers in a trusted, lightweight flow.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    highlights: [
      'List, search & filter used books by course, author & condition',
      'Chat between buyers and sellers with secure listings',
      'Lightweight, mobile-first reselling experience',
    ],
    year: '2024',
    status: 'Live',
    featured: false,
    links: { live: '#', repo: '#' },
  },
  {
    id: 'saraswathi-kala',
    title: 'Saraswathi Kala Trust Website',
    category: 'Institutional Website',
    description:
      'A clean, content-rich website for the Saraswathi Kala Trust to showcase initiatives, events, and cultural activities to members and the public.',
    tech: ['React', 'Node.js', 'Express.js', 'SQL'],
    highlights: [
      'Event & initiative showcases with media galleries',
      'Membership and contact flows for the trust',
      'CMS-friendly content model for easy updates',
    ],
    year: '2024',
    status: 'Live',
    featured: false,
    links: { live: '#', repo: '#' },
  },
  {
    id: 'kisan-bazar',
    title: 'Kisan Bazar',
    category: 'Agri-Marketplace',
    description:
      'A farmer-first marketplace connecting growers directly with buyers, cutting out middlemen and bringing transparency to agricultural trade.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    highlights: [
      'Direct farmer-to-buyer listings with live pricing',
      'Crop categories, location-based discovery & ordering',
      'Transparent trade without intermediaries',
    ],
    year: '2023',
    status: 'Prototype',
    featured: false,
    links: { live: '#', repo: '#' },
  },
];
