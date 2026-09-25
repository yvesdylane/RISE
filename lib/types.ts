export interface IconTile {
  icon: string;
  title: string;
  body: string;
}

export interface JourneyStep extends IconTile {
  step: string;
}

export interface AudienceSegment extends IconTile {
  tags: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
  tone: number;
  photo?: string;
  facebook: string;
  linkedin: string;
}

export interface ProblemSilo extends IconTile {
  tag: string;
}

export interface PlaybookStep extends IconTile {
  step: string;
}