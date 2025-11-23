export enum MediaType {
  TV = 'TV',
  RADIO = 'RADIO'
}

export type SourceType = 'DIRECT' | 'YOUTUBE';

export interface Program {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  description: string;
}

export interface Channel {
  id: string;
  name: string;
  number: number;
  type: MediaType;
  sourceType: SourceType; // Added to distinguish between YouTube embeds and direct streams
  logo: string;
  thumbnail: string;
  streamUrl: string; // For YouTube, this will be the Video ID. For Radio, the Stream URL.
  currentProgram: Program;
  category: string;
  tags: string[];
}

export interface UserMessage {
  role: 'user' | 'model';
  text: string;
  recommendedChannelId?: string;
}