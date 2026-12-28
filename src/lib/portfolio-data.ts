import cvAsset from "@/assets/hassan-nasser-cv.pdf.asset.json";
import photoAsset from "@/assets/hassan-nasser.jpg.asset.json";
import ischoolAsset from "@/assets/ischool-certificate.jpg.asset.json";
import itiAsset from "@/assets/iti-certificate.jpg.asset.json";
import routeAsset from "@/assets/route-certificate.jpg.asset.json";

/** All site content, taken from Hassan's CV and certificates. */
export const profile = {
  name: "Hassan Nasser",
  headline: "Flutter Developer & Coding Instructor",
  location: "Sohag, Egypt",
  email: "hassanmsr03@gmail.com",
  linkedin: "https://www.linkedin.com/in/hassan-nasser-5aab34332/",
  github: "https://github.com/HassanNasser21",
  cvUrl: cvAsset.url,
  photoUrl: photoAsset.url,
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#certificates" },
  { label: "Teaching", href: "#teaching" },
  { label: "Contact", href: "#contact" },
] as const;

export const skillGroups = [
  {
    title: "Mobile Development",
    note: "Cross-platform apps from one codebase.",
    skills: ["Flutter", "Dart", "Flutter Widgets", "Responsive UI", "Cross-Platform Apps"],
  },
  {
    title: "State Management",
    note: "Predictable state, picked per project.",
    skills: ["BLoC", "Cubit", "Provider"],
  },
  {
    title: "Software Architecture",
    note: "Code that stays readable as it grows.",
    skills: ["Clean Architecture", "MVVM", "Repository Pattern", "OOP"],
  },
  {
    title: "Backend & Integration",
    note: "Connecting apps to real data.",
    skills: ["REST APIs", "Firebase", "Dio", "JSON", "Shared Preferences"],
  },
  {
    title: "Programming Fundamentals",
    note: "The base everything else sits on.",
    skills: ["Data Structures & Algorithms", "C", "C++", "Python", "Debugging", "Problem Solving"],
  },
  {
    title: "Tools",
    note: "Version control and collaboration.",
    skills: ["Git", "GitHub"],
  },
] as const;

export type ProjectVisualKind = "attendance" | "islami";

export interface Project {
  name: string;
  tag: string;
  visual: ProjectVisualKind;
  description: string;
  contribution: string;
  highlights: readonly string[];
  tech: readonly string[];
  link?: { label: string; href: string };
}

export const projects: readonly Project[] = [
  {
    name: "Smart Attendance",
    tag: "Graduation project · Team of 8",
    visual: "attendance",
    description:
      "A QR-based attendance system. The instructor generates a QR code for the session, and students scan it with the app to register their attendance.",
    contribution:
      "I built the complete Flutter mobile application — QR code scanning, attendance tracking, secure authentication and a responsive UI.",
    highlights: [
      "MVVM architecture with the Repository Pattern and Cubit to keep the codebase modular and scalable.",
      "REST API integration using Dio for data handling.",
      "Interactive dashboards and adaptive theming.",
    ],
    tech: ["Flutter", "Dart", "MVVM", "Repository Pattern", "Cubit", "Dio", "REST APIs"],
  },
  {
    name: "Islami App",
    tag: "Mobile app",
    visual: "islami",
    description:
      "A companion for daily spiritual activities: Quran Surahs and Ayahs, Hadith and Azkar collections, a digital Tasbeeh counter, location-based prayer times, reciters and live Islamic radio.",
    contribution:
      "I developed the Flutter app using Clean Architecture, working across its features with multiple Flutter packages for a smooth, responsive experience.",
    highlights: [
      "Provider for state management.",
      "REST APIs for dynamic content.",
      "Shared Preferences for local data persistence.",
    ],
    tech: ["Flutter", "Dart", "Clean Architecture", "Provider", "REST APIs", "Shared Preferences"],
    link: {
      label: "View project post",
      href: "https://www.linkedin.com/posts/hassan-nasser-5aab34332_flutter-islamicapp-opensource-activity-7403196261811769344-KuEo/",
    },
  },
];

export const experience = [
  {
    role: "Coding Instructor",
    org: "iSchool",
    period: "Jul 2026 – Present",
    points: [
      "Delivered coding and software development sessions to 600+ students.",
      "Taught Python, Scratch, Software Fundamentals and Algorithms.",
      "Explained technical concepts in a simple, engaging way suited to different student levels.",
      "Guided students through practical exercises, problem-solving activities and programming tasks.",
    ],
  },
  {
    role: "Flutter Intern (Diploma Program)",
    org: "Route Academy",
    period: "Apr 2025 – Sep 2025",
    points: [
      "Built real-world mobile applications with Flutter and Dart, applying OOP, Firebase, REST APIs, Clean Architecture, MVVM, the Repository Pattern, Provider and BLoC.",
      "Developed scalable, maintainable applications following modern software engineering practices.",
    ],
  },
  {
    role: "Head of Flutter Section",
    org: "Ma3refa",
    period: "Feb 2025 – Oct 2025",
    points: [
      "Led Flutter technical sessions and hands-on learning activities for student developers.",
      "Mentored trainees in Flutter development, debugging and problem-solving.",
      "Coordinated learning plans and guided track members throughout their training journey.",
    ],
  },
  {
    role: "Public Relations Specialist",
    org: "Ma3refa",
    period: "Jan 2024 – Sep 2025",
    points: [
      "Participated in organizing events, workshops and community activities, strengthening communication, presentation and teamwork skills.",
    ],
  },
] as const;

export const education = {
  degree: "Bachelor of Computer Science and Artificial Intelligence",
  school: "Faculty of Computers and Artificial Intelligence, Sohag University",
  period: "2022 – 2026",
  gpa: "3.35 / 4.0",
};

export const certificates = [
  {
    title: "Flutter Development Diploma",
    issuer: "Route IT Training Center",
    date: "17 Sep 2025",
    summary:
      "4-month intensive program on building real-world apps with Flutter and Dart — OOP, Firebase, REST APIs, MVVM, Clean Architecture, Provider and BLoC.",
    image: routeAsset.url,
    portrait: false,
  },
  {
    title: "Software Development Fundamentals",
    issuer: "Information Technology Institute (ITI), Sohag Branch",
    date: "14 Jul – 14 Aug 2024",
    summary:
      "120-hour summer course: flowcharts and pseudocode, programming in C, object-oriented programming in C++, and data structures and algorithms.",
    image: itiAsset.url,
    portrait: true,
  },
  {
    title: "Certificate of Completion — Tutor, 2026 Intake",
    issuer: "iSchool",
    date: "14 Nov 2026",
    summary:
      "Awarded for completing the 2026 intake as a tutor, contributing to raising the next generation of tech leaders.",
    image: ischoolAsset.url,
    portrait: false,
  },
] as const;

export const otherCertification = {
  title: "Teaching English as a Second Language (TESL)",
  issuer: "American Egyptian Academy",
  date: "Mar 2024",
};

export const teachingTopics = [
  { name: "Python", detail: "Text-based programming, from first variables to working programs." },
  { name: "Scratch", detail: "Visual, block-based coding that makes logic click for beginners." },
  {
    name: "Software Fundamentals",
    detail: "How software is put together and why structure matters.",
  },
  { name: "Algorithms", detail: "Breaking a problem into clear steps before writing any code." },
] as const;

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Professional working proficiency" },
] as const;
