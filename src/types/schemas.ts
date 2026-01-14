// Core Data Models based on PRD v1.0

export type Role = 'SUPER_ADMIN' | 'HEAD_COACH' | 'ASSISTANT_COACH' | 'SPECIALIST_COACH';

export type SquadName = 'U12' | 'U14' | 'U16' | 'U18' | 'SENIORS';
export type PlayerTier = 'GOLD' | 'SILVER' | 'BRONZE';
export type PlayingRole = 'BATTER' | 'BOWLER' | 'ALLROUNDER' | 'KEEPER';

export interface User {
  uid: string;
  email: string;
  displayName: string;
  role: Role;
  assignedSquads: SquadName[]; // Head coaches "own" these lists
  gmailTokens?: {
    accessToken: string;
    refreshToken: string;
    expiry: number;
  };
}

export interface Player {
  id: string; // UUID
  firstName: string;
  lastName: string;
  dateOfBirth: string; // ISO Date String
  contactEmail: string;
  
  currentSquad: SquadName;
  currentTier: PlayerTier;
  playingRoles: PlayingRole[];
  
  medicalNotes?: string;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  
  isActive: boolean;
  profilePhotoUrl?: string;
  tags?: string[];
  
  // Auditing
  createdAt: number;
  updatedAt: number;
}

export interface Squad {
  id: string;
  name: SquadName;
  season: string; // e.g., "2025/26"
  headCoachId: string;
  assistantCoachIds: string[];
  capacity: number;
}

// Skill Assessment Models
export type SkillScale = 1 | 2 | 3 | 4 | 5;

export interface BattingSkills {
  technique: SkillScale;
  shotSelection: SkillScale;
  powerGeneration: SkillScale;
  strikeRotation: SkillScale;
  temperament: SkillScale;
  gameAwareness: SkillScale;
}

export interface BowlingSkills {
  actionQuality: SkillScale;
  accuracy: SkillScale;
  variations: SkillScale;
  pressureBowling: SkillScale;
}

export interface SkillAssessment {
  id: string;
  playerId: string;
  assessedByCoachId: string;
  date: number;
  
  batting?: BattingSkills;
  bowling?: BowlingSkills;
  
  notes: string;
  videoEvidenceUrl?: string; // Link to video
}
