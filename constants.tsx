import { TeamMember } from './types';
import { BookOpen, Calculator, Home, Users, Youtube, Star, MessageCircle, HelpCircle, Map } from 'lucide-react';

// We export the component itself, not an instance (JSX), to avoid React context issues in constants
export const NAV_LINKS = [
  { name: 'Home', href: '#home', icon: Home },
  { name: 'How it Works', href: '#process', icon: Map },
  { name: 'Calculator', href: '#calculator', icon: Calculator },
  { name: 'Meet the Team', href: '#team', icon: Users },
  { name: 'Reviews', href: '#reviews', icon: Star },
  { name: 'FAQ', href: '#faq', icon: HelpCircle },
  { name: 'Knowledge Base', href: '#knowledge', icon: BookOpen },
];

export const BRAND_ASSETS = {
  headshot: 'https://storage.googleapis.com/msgsndr/pu8w6RnWTzseSsdMoPnG/media/6819483d891672a272a65d93.png',
  logoFullColor: 'https://storage.googleapis.com/msgsndr/pu8w6RnWTzseSsdMoPnG/media/688301350e62fe32b3f56e5f.png',
  logoFullWhite: 'https://storage.googleapis.com/msgsndr/pu8w6RnWTzseSsdMoPnG/media/688301cd3303847fd4ad40bb.png',
  logoIconColor: 'https://storage.googleapis.com/msgsndr/pu8w6RnWTzseSsdMoPnG/media/66e6a8d549587112a5d722a2.png',
  logoIconWhite: 'https://storage.googleapis.com/msgsndr/pu8w6RnWTzseSsdMoPnG/media/692ccfeb82f4c57b00375a65.png',
  equalHousingLogo: 'https://storage.googleapis.com/msgsndr/pu8w6RnWTzseSsdMoPnG/media/2b2c94a8-22f2-4a12-8551-a7d95cfd4e8e.png',
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'steve',
    name: 'Steve Marks',
    role: 'Mortgage Broker & Owner',
    nmls: 'NMLS #1683233',
    bio: 'Father, gamer, and board game enthusiast. I help families in Kapolei and beyond build wealth through real estate without the corporate bank nonsense.',
    imageUrl: BRAND_ASSETS.headshot,
  },
  {
    id: 'gina',
    name: 'Gina Aliotta',
    role: 'Loan Officer Assistant & Sr Loan Processor',
    nmls: 'NMLS #1734084',
    bio: 'The engine that keeps your loan moving. I make sure every document is perfect so you close on time, every time.',
    imageUrl: 'https://storage.googleapis.com/msgsndr/pu8w6RnWTzseSsdMoPnG/media/692ded0673043a3e42093c46.png',
  },
  {
    id: 'alex',
    name: 'Alex Panida',
    role: 'Loan Officer',
    nmls: 'NMLS #1922704',
    bio: 'Helping you navigate the market with confidence. Dedicated to finding the right strategy for your unique financial picture.',
    imageUrl: 'https://storage.googleapis.com/msgsndr/pu8w6RnWTzseSsdMoPnG/media/692dec4afd073a864ea16526.png',
  },
  {
    id: 'louis',
    name: 'Louis Su',
    role: 'Loan Officer',
    nmls: 'NMLS #2608305',
    bio: 'Passionate about helping families secure their slice of paradise. I’m here to guide you through every step of the mortgage journey.',
    imageUrl: 'https://picsum.photos/id/1005/400/400', // Placeholder
  }
];

export const YOUTUBE_VIDEOS = [
  {
    id: '1',
    title: 'VA Loans Explained: What Veterans Need to Know',
    thumbnail: 'https://picsum.photos/id/1/600/340',
    views: '1.2K'
  },
  {
    id: '2',
    title: 'Buying in Hawaiʻi? Watch this first.',
    thumbnail: 'https://picsum.photos/id/10/600/340',
    views: '3.5K'
  },
  {
    id: '3',
    title: 'Interest Rates Update - Q4 2024',
    thumbnail: 'https://picsum.photos/id/20/600/340',
    views: '800'
  }
];

export const REVIEWS = [
  {
    id: 1,
    name: "Sarah Jenkins",
    text: "Steve and the team were absolutely incredible. We thought buying in Kapolei was out of reach, but they showed us options our bank never mentioned. Truly ʻOhana style service!",
    rating: 5,
    date: "2 months ago"
  },
  {
    id: 2,
    name: "Michael Chen",
    text: "The communication was top notch. Gina kept us updated every single day. We closed in 21 days! Highly recommend for anyone looking for a stress-free mortgage.",
    rating: 5,
    date: "1 month ago"
  },
  {
    id: 3,
    name: "David & Leilani K.",
    text: "As veterans, we wanted someone who understood VA loans. Steve is an expert. He saved us thousands in closing costs. Mahalo nui loa!",
    rating: 5,
    date: "3 weeks ago"
  },
  {
    id: 4,
    name: "Jessica P.",
    text: "I was rejected by two other lenders before finding Ohana Mortgage. They took the time to understand my self-employment income and got it done.",
    rating: 5,
    date: "4 months ago"
  }
];

export const FAQS = [
  {
    question: "Can I buy a home in Hawaiʻi with $0 down payment?",
    answer: "Yes! If you are an eligible Veteran or active duty service member, the VA Loan offers 0% down payment. Additionally, certain rural areas in Hawaiʻi may qualify for USDA loans which are also 0% down. For other buyers, we have programs starting as low as 3% or 3.5% down."
  },
  {
    question: "I'm self-employed. Is it harder to get a mortgage?",
    answer: "It doesn't have to be! While big banks often struggle with self-employed tax returns, we have access to 'Bank Statement Loans' where we qualify you based on your business deposits rather than your tax returns. This is perfect for business owners with complex write-offs."
  },
  {
    question: "What is the difference between Pre-Qualification and Pre-Approval?",
    answer: "A Pre-Qualification is a rough estimate based on what you tell us. A Pre-Approval is verified. We review your documents (income, assets, credit) and issue a letter that tells sellers you are a serious buyer who can actually close. In this market, you need a Pre-Approval."
  },
  {
    question: "How long does it take to close a mortgage loan?",
    answer: "The national average is around 30-45 days, but the ʻOhana Mortgage Team moves faster. With our efficient process and in-house processing, we often clear loans to close in 21 days or less, provided documents are submitted promptly."
  }
];