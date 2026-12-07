import { FlyxoneCatalog } from './catalogTypes';
import { SEED_COMPANY, SEED_SERVICES, SEED_WORK_COUNTRIES } from './seedPartA';
import { SEED_STUDENT_DESTINATIONS, SEED_UNIVERSITIES } from './seedPartB';
import {
  SEED_ATTRACTIONS,
  SEED_BLOG_POSTS,
  SEED_LANGUAGE_PROGRAMS,
  SEED_TOUR_PACKAGES,
  SEED_TOURIST_DESTINATIONS,
  SEED_UMRAH_PACKAGES,
} from './seedPartC';

export const SEED_CATALOG: FlyxoneCatalog = {
  company: SEED_COMPANY,
  services: SEED_SERVICES,
  workCountries: SEED_WORK_COUNTRIES,
  studentDestinations: SEED_STUDENT_DESTINATIONS,
  universities: SEED_UNIVERSITIES,
  touristDestinations: SEED_TOURIST_DESTINATIONS,
  attractions: SEED_ATTRACTIONS,
  umrahPackages: SEED_UMRAH_PACKAGES,
  tourPackages: SEED_TOUR_PACKAGES,
  languagePrograms: SEED_LANGUAGE_PROGRAMS,
  blogPosts: SEED_BLOG_POSTS,
};
