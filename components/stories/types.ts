export interface StorySegment {
  id: string;
  // local asset reference via require or remote uri
  uri: any;
  durationMs?: number;
  type?: 'image' | 'video';
}

export interface StoryItem {
  id: string;
  title: string;
  subtitle?: string;
  // local asset reference via require
  image: any;
  avatar?: any;
  segments?: StorySegment[];
}


