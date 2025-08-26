import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));

/*import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideAnimations()
  ]
}).catch(err => console.error(err));

// models/content.model.ts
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
  scheduled_time: Date;
  caption?: string;
}*/
