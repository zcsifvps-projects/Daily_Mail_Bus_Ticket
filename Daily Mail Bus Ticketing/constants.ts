import { PaperEdition, SubscriptionPlan } from './types';

// Branding Colors
export const COLORS = {
  primary: 'rgb(0, 172, 238)',
  accent: 'rgb(218, 65, 128)',
  corporate: 'rgb(0, 172, 238)', // Added corporate gold color
};

export const LOGO_URL = "https://res.cloudinary.com/dsztrq47q/image/upload/v1765523284/448548081_859939552834338_4471402166259621762_n.jpg_geqktg.jpg";

export const PLANS: SubscriptionPlan[] = [
  {
    id: 'daily',
    name: 'Daily',
    price: 'ZMW 10',
    duration: 'day',
    features: ['Access to today\'s edition', 'Basic support'],
    isRecommended: false,
  },
  {
    id: 'weekly',
    name: 'Weekly',
    price: 'ZMW 70',
    duration: 'week',
    features: ['Access to 7 editions', 'Priority support'],
    isRecommended: false,
  },
  {
    id: 'monthly',
    name: 'Monthly',
    price: 'ZMW 280',
    duration: 'month',
    features: ['Access to all monthly editions', 'Premium support'],
    isRecommended: true,
  },
  {
    id: 'Quarter',
    name: 'Full Quarter',
    price: 'ZMW 840',
    duration: '3 months',
    features: ['Full quarterly access', 'Priority support', 'Exclusive content'],
    isRecommended: false,
  },
  {
    id: 'annual',
    name: 'Annual',
    price: 'ZMW 3660',
    duration: 'year',
    features: ['Full year access', 'Priority support', 'Exclusive content', 'Free gifts'],
    isRecommended: false,
  },
  {
    id: 'corporate',
    name: 'Corporate',
    price: 'Custom',
    duration: 'month',
    features: [
      '10-50+ Staff Readers',
      'Centralized Billing & Management',
      'Dedicated Account Manager',
      'Usage Analytics Dashboard',
      'Custom Reader Limits',
      'Priority Support 24/7',
      'Bulk User Management',
      'Custom Integration Options',
      'SLA Guarantee'
    ],
    isRecommended: false,
    isCorporate: true
  },
];

export const MOCK_PAPERS: PaperEdition[] = [
  {
    id: 'latest',
    date: 'Friday, October 27, 2025',
    thumbnail: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1000&auto=format&fit=crop', 
    title: 'Daily Mail - Weekend Edition',
    headline: 'PRESIDENT COMMISSIONS NEW COPPERBELT DAM',
    issueNumber: 'Vol. 102 No. 245',
    price: 'K10',
    isLatest: true,
    isPremium: true,
    category: 'Politics'
  },
  {
    id: 'arch-1',
    date: 'Thursday, October 26, 2025',
    thumbnail: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1000&auto=format&fit=crop',
    title: 'Daily Mail - Thursday',
    headline: 'KWACHA GAINS STRENGTH AGAINST DOLLAR',
    issueNumber: 'Vol. 102 No. 244',
    price: 'K10',
    isLatest: false,
    isPremium: true,
    category: 'Business'
  },
  {
    id: 'arch-2',
    date: 'Wednesday, October 25, 2025',
    thumbnail: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1000&auto=format&fit=crop',
    title: 'Daily Mail - Wednesday',
    headline: 'PARLIAMENT PASSES NEW MINING BILL',
    issueNumber: 'Vol. 102 No. 243',
    price: 'K10',
    isLatest: false,
    isPremium: true,
    category: 'Politics'
  },
  {
    id: 'arch-3',
    date: 'Tuesday, October 24, 2025',
    thumbnail: 'https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?q=80&w=1000&auto=format&fit=crop',
    title: 'Daily Mail - Tuesday',
    headline: 'CHIPOLOPOLO SQUAD ANNOUNCED FOR AFCON',
    issueNumber: 'Vol. 102 No. 242',
    price: 'K10',
    isLatest: false,
    isPremium: true,
    category: 'Sports'
  },
  {
    id: 'arch-4',
    date: 'Monday, October 23, 2025',
    thumbnail: 'https://images.unsplash.com/photo-1473186578172-c8876e2124aa?q=80&w=1000&auto=format&fit=crop',
    title: 'Daily Mail - Monday',
    headline: 'BUMPER HARVEST EXPECTED THIS SEASON',
    issueNumber: 'Vol. 102 No. 241',
    price: 'K10',
    isLatest: false,
    isPremium: true,
    category: 'Agriculture'
  },
];

// Additional mock data specifically for the Search Results (Articles)
export const MOCK_SEARCH_RESULTS: PaperEdition[] = [
  ...MOCK_PAPERS,
  {
    id: 'art-1',
    date: 'Friday, October 27, 2025',
    thumbnail: 'https://images.unsplash.com/photo-1574607383476-f517b260d35b?q=80&w=1000&auto=format&fit=crop',
    title: 'Local Markets Thrive',
    headline: 'Small Businesses See 20% Growth',
    issueNumber: 'Web Exclusive',
    price: 'Free',
    isLatest: false,
    isPremium: false,
    category: 'Business',
    description: 'A deep dive into how local markets are outperforming expectations this quarter due to new policy changes.'
  },
  {
    id: 'art-2',
    date: 'Friday, October 27, 2025',
    thumbnail: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1000&auto=format&fit=crop',
    title: 'Weekend Sports Preview',
    headline: 'Top 5 Matches to Watch',
    issueNumber: 'Web Exclusive',
    price: 'Free',
    isLatest: false,
    isPremium: false,
    category: 'Sports',
    description: 'Get ready for the weekend with our comprehensive guide to the local league fixtures.'
  },
  {
    id: 'art-3',
    date: 'Wednesday, October 25, 2025',
    thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1000&auto=format&fit=crop',
    title: 'Tech Summit 2023',
    headline: 'Innovators Gather in Lusaka',
    issueNumber: 'Special Report',
    price: 'K10',
    isLatest: false,
    isPremium: true,
    category: 'Technology',
    description: 'Exclusive coverage of the annual technology summit revealing the future of digital infrastructure.'
  }
];

// Corporate-specific features
export const CORPORATE_FEATURES = {
  management: [
    'Centralized user management dashboard',
    'Bulk user provisioning and deprovisioning',
    'Role-based access control',
    'Usage analytics and reporting',
    'Single sign-on (SSO) integration'
  ],
  support: [
    'Dedicated account manager',
    '24/7 priority support',
    'SLA with 99.9% uptime guarantee',
    'Custom training sessions',
    'Quarterly business reviews'
  ],
  pricing: [
    'Volume-based discounts',
    'Annual billing options',
    'Flexible payment terms',
    'No setup fees',
    '30-day money-back guarantee'
  ]
};