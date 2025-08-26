export interface ContentRequest {
  industry: string;
  topic: string;
  tone: string;
  target_audience: string;
  keywords: string[];
  content_length: string;
  additional_instructions?: string;
}

export interface YoutubeShortRequest extends ContentRequest {
  duration: number;
  include_cta: boolean;
}

export interface SocialPostRequest extends ContentRequest {
  platform: string;
  include_hashtags: boolean;
  number_of_hashtags?: number;
  include_emojis: boolean;
}

export interface ContentResponse {
  id: string;
  content_type: string;
  generated_text: string;
  generated_at: string;
  suggestions?: string[];
  hashtags?: string[];
}

export interface PostScheduleRequest {
  content_id: string;
  platform: string;
  scheduled_time: string;
  caption?: string;
}

export interface Platform {
  name: string;
  value: string;
}

export interface ContentType {
  type: string;
  description: string;
}








export interface VideoGenerationRequest {
  script: string;
  title: string;
  style?: string;
  resolution?: string;
}

export interface VideoGenerationResponse {
  status: string;
  message: string;
  video_id: string;
  estimated_completion: number;
  mock_video_url: string;
}
export interface VideoStatusResponse {
  status: string;
  video_id: string;
  download_url: string;
  local_file_path?: string;
}

