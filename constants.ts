import { Channel, MediaType } from './types';

// Real YouTube Live IDs (Note: These live streams are generally persistent, but IDs can change occasionally. 
// Using major official channels).
const YOUTUBE_ID_YTN = "GoXFbCTzInw"; // YTN News Live 24
const YOUTUBE_ID_ARIRANG = "5C8r-j5_Q_E"; // Arirang TV World Live
const YOUTUBE_ID_NASA = "21X5lGlDOfg"; // NASA TV Live
const YOUTUBE_ID_LOFI = "jfKfPfyJRdk"; // Lofi Girl (Music/Ambience)
const YOUTUBE_ID_SPORTS = "L1e813hXp0E"; // SPOTV (Example/Placeholder or similar sports highlight channel)

// Real Radio Streams (MP3/AAC accessible via HTTPS)
// Using reliable public streams.
const STREAM_URL_CLASSIC = "https://uk2.internet-radio.com/proxy/veniceclassic?mp=/stream;";
const STREAM_URL_KPOP = "https://stream.zeno.fm/65n35m60228uv"; // Big B Radio - KPOP
const STREAM_URL_JAZZ = "https://stream.zeno.fm/0r0xa792kwzuv"; // Smooth Jazz

export const CHANNELS: Channel[] = [
  {
    id: 'tv-1',
    name: 'YTN News 24',
    number: 24,
    type: MediaType.TV,
    sourceType: 'YOUTUBE',
    logo: '뉴스',
    thumbnail: 'https://img.youtube.com/vi/GoXFbCTzInw/maxresdefault.jpg',
    streamUrl: YOUTUBE_ID_YTN,
    category: 'News',
    tags: ['news', 'live', 'korea', 'politics'],
    currentProgram: {
      id: 'p-1',
      title: 'YTN 실시간 뉴스',
      startTime: '00:00',
      endTime: '24:00',
      description: '대한민국 24시간 뉴스 채널, 생생한 현장을 전달합니다.'
    }
  },
  {
    id: 'tv-2',
    name: 'Arirang TV',
    number: 105,
    type: MediaType.TV,
    sourceType: 'YOUTUBE',
    logo: 'Arirang',
    thumbnail: 'https://img.youtube.com/vi/5C8r-j5_Q_E/maxresdefault.jpg',
    streamUrl: YOUTUBE_ID_ARIRANG,
    category: 'Culture',
    tags: ['korea', 'english', 'culture', 'global'],
    currentProgram: {
      id: 'p-2',
      title: 'Arirang World Live',
      startTime: '00:00',
      endTime: '24:00',
      description: 'Global Insight, Cultural Trends from Korea.'
    }
  },
  {
    id: 'tv-3',
    name: 'NASA TV',
    number: 500,
    type: MediaType.TV,
    sourceType: 'YOUTUBE',
    logo: '🚀',
    thumbnail: 'https://img.youtube.com/vi/21X5lGlDOfg/maxresdefault.jpg',
    streamUrl: YOUTUBE_ID_NASA,
    category: 'Science',
    tags: ['space', 'science', 'universe', 'live'],
    currentProgram: {
      id: 'p-3',
      title: 'NASA Public Channel',
      startTime: '00:00',
      endTime: '24:00',
      description: 'Direct from America\'s space program to your screen.'
    }
  },
  {
    id: 'tv-4',
    name: 'Lofi Girl',
    number: 99,
    type: MediaType.TV,
    sourceType: 'YOUTUBE',
    logo: '☕',
    thumbnail: 'https://img.youtube.com/vi/jfKfPfyJRdk/maxresdefault.jpg',
    streamUrl: YOUTUBE_ID_LOFI, // Reusing for demo
    category: 'Music',
    tags: ['music', 'study', 'relax', 'lofi'],
    currentProgram: {
      id: 'p-4',
      title: 'beats to relax/study to',
      startTime: '00:00',
      endTime: '24:00',
      description: 'Focus music for working and studying.'
    }
  },
  {
    id: 'radio-1',
    name: 'Big B K-POP',
    number: 101.1,
    type: MediaType.RADIO,
    sourceType: 'DIRECT',
    logo: '🎵',
    thumbnail: 'https://picsum.photos/id/145/600/400',
    streamUrl: STREAM_URL_KPOP,
    category: 'K-Pop',
    tags: ['kpop', 'dance', 'idol', 'korea'],
    currentProgram: {
      id: 'rp-1',
      title: 'Asian Pop Radio',
      startTime: '00:00',
      endTime: '24:00',
      description: 'The hottest K-Pop tracks 24/7.'
    }
  },
  {
    id: 'radio-2',
    name: 'Venice Classic',
    number: 93.1,
    type: MediaType.RADIO,
    sourceType: 'DIRECT',
    logo: '🎻',
    thumbnail: 'https://picsum.photos/id/452/600/400',
    streamUrl: STREAM_URL_CLASSIC,
    category: 'Classic',
    tags: ['classic', 'calm', 'italy', 'masterpiece'],
    currentProgram: {
      id: 'rp-2',
      title: 'Golden Classico',
      startTime: '00:00',
      endTime: '24:00',
      description: 'Timeless classical music from Italy.'
    }
  },
  {
    id: 'radio-3',
    name: 'Smooth Jazz',
    number: 89.1,
    type: MediaType.RADIO,
    sourceType: 'DIRECT',
    logo: '🎷',
    thumbnail: 'https://picsum.photos/id/39/600/400',
    streamUrl: STREAM_URL_JAZZ,
    category: 'Jazz',
    tags: ['jazz', 'lounge', 'relax', 'coffee'],
    currentProgram: {
      id: 'rp-3',
      title: 'Jazz Lounge',
      startTime: '00:00',
      endTime: '24:00',
      description: 'Smooth jazz for a relaxing day.'
    }
  }
];