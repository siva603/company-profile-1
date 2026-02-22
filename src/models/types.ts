export interface TeamMember {
  id: number;
  name: string;
  position: string;
  bio: string;
  expertise: string[];
  image: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
  duration: string;
  level: string;
  syllabus: string[];
  timeline: { week: string; topic: string }[];
  galleryImages: string[];
}

export interface Blog {
  id: number;
  title: string;
  description: string;
  content: string;
  author: string;
  image: string;
  tag: string;
  date: string;
}

export interface Placement {
  id: number;
  studentName: string;
  company: string;
  role: string;
  image: string;
  testimonial: string;
}
