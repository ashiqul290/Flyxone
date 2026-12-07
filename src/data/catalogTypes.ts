export type VisaType = 'work' | 'student' | 'tourist';

export interface WorkVisaCountry {
  slug: string;
  name: string;
  flag: string;
  region: string;
  imageUrl: string;
  imageAlt: string;
  categories: string[];
  summary: string;
  introduction: string;
  jobSectors: string[];
  eligibility: string[];
  educationReq: string;
  experienceReq: string;
  languageReq: string;
  requiredDocuments: string[];
  applicationProcedure: string[];
  importantNotes: string[];
  faqs: { question: string; answer: string }[];
}

export interface UniversityItem {
  id: string;
  countrySlug: string;
  name: string;
  shortCode: string;
  location: string;
  imageUrl?: string;
  overview: string;
  popularFields: string[];
  websiteUrl: string;
  intakeSeasons: string;
  studyNote: string;
}

export interface StudentDestination {
  slug: string;
  name: string;
  flag: string;
  region: string;
  imageUrl: string;
  imageAlt: string;
  summary: string;
  introduction: string;
  admissionGuidance: string;
  scholarshipInfo: string;
  tuitionGuidance: string;
  generalEligibility: string[];
  languageRequirements: string;
  requiredDocuments: string[];
  visaProcessSteps: string[];
}

export interface TouristAttraction {
  id: string;
  countrySlug: string;
  name: string;
  location: string;
  imageUrl: string;
  description: string;
  bestTime: string;
  highlightTag: string;
}

export interface TouristDestination {
  slug: string;
  name: string;
  flag: string;
  region: string;
  imageUrl: string;
  imageAlt: string;
  summary: string;
  introduction: string;
  visaOverview: string;
  visaCategories: string[];
  eligibility: string[];
  requiredDocuments: string[];
  applicationProcedure: string[];
  travelInfo: {
    bestSeason: string;
    currency: string;
    timezone: string;
    entryNote: string;
  };
  bestPlaces: string[];
  travelTips: string[];
  faqs: { question: string; answer: string }[];
}

export interface UmrahPackage {
  slug: string;
  tier: 'Economy' | 'Standard' | 'Premium';
  title: string;
  duration: string;
  price: string;
  availability: string;
  imageUrl: string;
  summary: string;
  makkahHotel: string;
  madinahHotel: string;
  flightInfo: string;
  transportation: string;
  inclusions: string[];
  exclusions: string[];
  itinerary: { day: string; title: string; details: string }[];
}

export type TourCategory =
  | 'Family Tours'
  | 'Couple Tours'
  | 'Group Tours'
  | 'Adventure Tours'
  | 'International Holidays'
  | 'Luxury Travel';

export interface TourPackage {
  slug: string;
  title: string;
  destination: string;
  category: TourCategory;
  duration: string;
  price: string;
  imageUrl: string;
  summary: string;
  accommodation: string;
  transportation: string;
  inclusions: string[];
  exclusions: string[];
  itinerary: { day: string; title: string; details: string }[];
}

export interface LanguageProgram {
  slug: 'russian' | 'japanese';
  title: string;
  subtitle: string;
  heroImageUrl: string;
  introduction: string;
  duration: string;
  schedule: string;
  fee: string;
  instructor: {
    name: string;
    credentials: string;
    bio: string;
  };
  levels: {
    name: string;
    code: string;
    focus: string;
    duration: string;
  }[];
  skills: {
    title: string;
    description: string;
  }[];
  curriculumModules: string[];
}

export interface ServiceDetail {
  id: string;
  slug: string;
  route: string;
  title: string;
  category: 'Visa' | 'Travel' | 'Language';
  icon: string;
  shortDesc: string;
  introduction: string;
  eligibility: string[];
  documents: string[];
  procedure: string[];
  faqs: { question: string; answer: string }[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  imageUrl: string;
  content: string[];
}

export interface CompanyProfile {
  name: string;
  tagline: string;
  officeAddress: string;
  phone: string;
  whatsapp: string;
  email: string;
  officeHours: string;
  story: string;
  mission: string;
  vision: string;
  commitment: string;
  stats: { label: string; value: string; note: string }[];
  coreValues: { title: string; description: string }[];
  team: { name: string; role: string; specialty: string; initials: string }[];
}

export interface FlyxoneCatalog {
  company: CompanyProfile;
  services: ServiceDetail[];
  workCountries: WorkVisaCountry[];
  studentDestinations: StudentDestination[];
  universities: UniversityItem[];
  touristDestinations: TouristDestination[];
  attractions: TouristAttraction[];
  umrahPackages: UmrahPackage[];
  tourPackages: TourPackage[];
  languagePrograms: LanguageProgram[];
  blogPosts: BlogPost[];
}

export type SubmissionType =
  | 'general-inquiry'
  | 'work-visa'
  | 'student-consultation'
  | 'tourist-visa'
  | 'business-family-visa'
  | 'umrah-booking'
  | 'tour-booking'
  | 'flight-request'
  | 'language-registration';

export interface SubmissionRecord {
  id: string;
  type: SubmissionType;
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  country?: string;
  status: 'New' | 'In Review' | 'Contacted' | 'Closed';
  details: Record<string, string>;
  createdAt: string;
}
