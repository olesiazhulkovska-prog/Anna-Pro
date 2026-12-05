import logo from "@/assets/site/anna-saienko-logo.webp.asset.json";
import portrait from "@/assets/site/anna-portrait.webp.asset.json";
import heroPhoto from "@/assets/site/anna-cafe-hero-wide.webp.asset.json";
import jobeq from "@/assets/site/jobeq.webp.asset.json";
import pfp from "@/assets/site/professional-fellows-program.webp.asset.json";
import mccourt from "@/assets/site/mccourt-georgetown.webp.asset.json";
import csr from "@/assets/site/csr-ukraine.webp.asset.json";
import wci from "@/assets/site/world-coach-institute.webp.asset.json";
import udemyNavigator from "@/assets/site/udemy-career-navigator.webp.asset.json";
import udemyAssessments from "@/assets/site/udemy-career-assessments.webp.asset.json";
import udemyGrow from "@/assets/site/udemy-grow-coaching.webp.asset.json";
import bacs from "@/assets/site/business-academy-case-study.webp.asset.json";
import swedish from "@/assets/site/swedish-institute.webp.asset.json";

export const logoUrl = logo.url;
export const portraitUrl = portrait.url;
export const heroPhotoUrl = heroPhoto.url;

export type Certificate = { src: string; alt: string; title: string; issuer: string };

export const certificates: Certificate[] = [
  {
    src: "/cert-coachingup-professional-coach.webp",
    alt: "Диплом International-Level Professional Coach, CoachingUp International University — акредитації ICF Level 2, EMCC EQA Senior Practitioner та AC",
    title: "International-Level Professional Coach",
    issuer: "CoachingUp International University",
  },
  {
    src: "/cert-coachingup-icf-level-2.webp",
    alt: "Диплом International-Level Professional Coach, CoachingUp International University — програма акредитована ICF Level 2, 137 годин",
    title: "Professional Coach · ICF Level 2",
    issuer: "CoachingUp International University",
  },
  {
    src: "/cert-coachingup-emcc-ac.webp",
    alt: "Диплом International-Level Professional Coach, CoachingUp International University — акредитації EMCC EQA Senior Practitioner (164 години) та AC AADCT (241 година)",
    title: "Professional Coach · EMCC EQA та AC",
    issuer: "CoachingUp International University",
  },
  {
    src: wci.url,
    alt: "Сертифікат Certified Professional Coach, World Coach Institute",
    title: "Certified Professional Coach",
    issuer: "World Coach Institute",
  },
  {
    src: jobeq.url,
    alt: "Сертифікат сертифікованої експертки JobEQ — «I Company How to Use», professional level",
    title: "Сертифікована експертка JobEQ",
    issuer: "I Company · professional level",
  },
  {
    src: pfp.url,
    alt: "Сертифікат Professional Fellows Program, Державний департамент США",
    title: "Professional Fellows Program",
    issuer: "Державний департамент США",
  },
  {
    src: mccourt.url,
    alt: "Сертифікат програми McCourt School of Public Policy, Джорджтаунський університет",
    title: "McCourt School of Public Policy",
    issuer: "Джорджтаунський університет",
  },
  {
    src: csr.url,
    alt: "Сертифікат курсу з HR-консалтингу «Три вулиці для сміливих», CSR Ukraine та Career Hub",
    title: "«Три вулиці для сміливих»",
    issuer: "CSR Ukraine та Career Hub",
  },
  {
    src: udemyNavigator.url,
    alt: "Сертифікат курсу «Career Navigator: A Manager's Guide to Career Development», Udemy",
    title: "Career Navigator",
    issuer: "Udemy",
  },
  {
    src: udemyAssessments.url,
    alt: "Сертифікат курсу «Career Assessments», Udemy",
    title: "Career Assessments",
    issuer: "Udemy",
  },
  {
    src: udemyGrow.url,
    alt: "Сертифікат курсу «Life and Career Coaching for Yourself using the GROW Model», Udemy",
    title: "GROW Model для себе",
    issuer: "Udemy",
  },
  {
    src: bacs.url,
    alt: "Сертифікат курсу кар’єрного коучингу та консультування, Business Academy Case Study",
    title: "Кар’єрний коучинг і консультування",
    issuer: "Business Academy Case Study",
  },
  {
    src: swedish.url,
    alt: "Диплом Swedish Institute Summer Academy for Young Professionals",
    title: "Summer Academy for Young Professionals",
    issuer: "Swedish Institute",
  },
];
