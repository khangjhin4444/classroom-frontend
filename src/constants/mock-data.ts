import { Subject } from "@/types";

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: 1,
    code: "CS101",
    name: "Introduction to Computer Science",
    department: "CS",
    description: "Basics of computer science and programming.",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    code: "MATH201",
    name: "Calculus I",
    department: "MATH",
    description: "Differential and integral calculus.",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    code: "PHYS101",
    name: "General Physics",
    department: "PHYS",
    description: "Fundamental concepts of physics.",
    createdAt: new Date().toISOString(),
  },
];
