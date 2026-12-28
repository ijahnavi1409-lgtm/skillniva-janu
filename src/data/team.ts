export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  quote: string;
  bio: string;
  focus: string;
  imageUrl: string;
  imageAlt: string;
}

export const LEADERSHIP_TEAM: LeaderProfile[] = [
  {
    id: 'jahnavi',
    name: 'Ms. I. Jahnavi Snakirtana',
    role: 'Founder & CSO – SkillNiva',
    quote: 'Empowering learners with future-ready skills in the age of AI.',
    bio: 'Leads the vision, academic strategy, and curriculum direction behind SKILLNIVA, ensuring every online course equips learners for practical engineering and AI-driven careers.',
    focus: 'Vision · Strategy · AI Curriculum',
    imageUrl: '/assets/aistudio/SkillNiva_Founder__Empowering_Future-Ready_Learners_c2e74fa5.png',
    imageAlt: 'Ms. I. Jahnavi Snakirtana, Founder & CSO – SkillNiva'
  },
  {
    id: 'ram-mohan-midde',
    name: 'Mr. Ram Mohan Midde',
    role: 'CEO – SkillNiva',
    quote: 'Building Skills, Shaping Futures with SkillNiva.',
    bio: 'Oversees organizational growth, learner operations, and academy partnerships to deliver accessible, high-impact online technical education across all six tracks.',
    focus: 'Operations · Growth · Partnerships',
    imageUrl: '/assets/aistudio/SkillNiva_CEO_Promotional_Profile_Poster_ce76b71c.png',
    imageAlt: 'Mr. Ram Mohan Midde, CEO of SKILLNIVA'
  },
  {
    id: 'vasudeva',
    name: 'Mr. Vasudeva',
    role: 'Master Trainer – SkillNiva',
    quote: 'Building Skills, Shaping Futures with SkillNiva.',
    bio: 'Spearheads hands-on online instruction, live coding workshops, and capstone mentoring across programming languages, databases, generative AI, and cybersecurity.',
    focus: 'Live Training · Code Labs · Mentoring',
    imageUrl: '/assets/aistudio/SkillNiva_Master_Trainer_Poster_06675c82.png',
    imageAlt: 'Mr. Vasudeva, Master Trainer at SKILLNIVA'
  }
];
