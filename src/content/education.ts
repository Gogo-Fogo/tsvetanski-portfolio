/** Degrees and their skills, shared by the About page and the home-page education strip. */
export type EducationEntry = {
  school: string;
  degree: string;
  short: string;
  period: string;
  skills: readonly string[];
};

export const education: readonly EducationEntry[] = [
  {
    school: 'University of Baltimore',
    degree: "Bachelor's, Simulation and Game Design (design, coding and development track)",
    short: 'B.S. Simulation & Game Design',
    period: '2025 – present',
    skills: ['Systems Design', 'Interactive Worlds', 'Simulation Prototyping'],
  },
  {
    school: 'University of Baltimore',
    degree: 'M.S., Interaction Design and Information Architecture',
    short: 'M.S. Interaction Design & IA',
    period: 'Accelerated program',
    skills: ['User Flow', 'Usability', 'Information Architecture'],
  },
  {
    school: 'University of Maryland, College Park',
    degree: "Bachelor's, Digital Media and Communication",
    short: 'B.A. Digital Media & Communication',
    period: 'Completed in 2024',
    skills: ['Strategic Communication', 'Rhetoric', 'Media Analysis'],
  },
  {
    school: 'Montgomery College',
    degree: "Associate's, Digital Animation",
    short: 'A.A. Digital Animation',
    period: 'Completed in 2023',
    skills: ['Visual Storytelling', '2D / 3D Pipelines', 'Animation Principles'],
  },
];
