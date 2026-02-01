
export enum Board {
  CBSE = 'CBSE',
  ICSE = 'ICSE',
  STATE_BOARD = 'State Board',
  IB = 'IB'
}

export enum MaterialType {
  NOTES = 'Notes',
  PYQ = 'Previous Year Papers',
  SOLUTION = 'Solutions',
  SUMMARY = 'Concept Summaries'
}

export interface StudyMaterial {
  id: string;
  title: string;
  class: number;
  subject: string;
  board: Board;
  type: MaterialType;
  driveUrl: string;
  thumbnail: string;
}

export interface VideoLecture {
  id: string;
  title: string;
  youtubeId: string;
  class: number;
  subject: string;
  chapter: string;
  thumbnail: string;
}

export interface Product {
  id: string;
  type: 'book' | 'course';
  title: string;
  price: number;
  originalPrice: number;
  description: string;
  thumbnail: string;
  author?: string;
  instructor?: string;
  rating: number;
}

export interface User {
  name: string;
  email: string;
  class: number;
  board: Board;
  recentActivity: string[];
}
