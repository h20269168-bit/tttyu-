export interface BornStage {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  coordinates: string;
  depth: string;
  visualSnippet: string;
}

export interface SchoolChapter {
  id: 'elementary' | 'middle' | 'high' | 'university';
  type: string;
  name: string;
  period: string;
  title: string;
  description: string;
  details: {
    title: string;
    description: string;
    tag?: string;
  }[];
  accentColor?: string;
}

export interface PersonalityTrait {
  id: string;
  title: string;
  concept: string;
  description: string;
  starPosition: { x: number; y: number }; // Percentage position on constellation canvas
}

export interface FutureCareer {
  id: string;
  title: string;
  description: string;
  vision: string;
  iconName: string;
}
