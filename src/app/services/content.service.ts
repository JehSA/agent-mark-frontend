import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  ContentResponse,
  YoutubeShortRequest,
  SocialPostRequest,
  PostScheduleRequest,
  Platform,
  ContentType,
  VideoGenerationRequest,
  VideoGenerationResponse,
  VideoStatusResponse
} from '../interfaces/content.interface';

@Injectable({
  providedIn: 'root'
})
export class ContentService {
  private apiUrl = 'http://localhost:8000';

  constructor(private http: HttpClient) { }

  generateYoutubeShort(request: YoutubeShortRequest): Observable<ContentResponse> {
    return this.http.post<ContentResponse>(`${this.apiUrl}/generate/youtube-short`, request);
  }

  /*generateYoutubeShort(data: any): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<any>(`${this.apiUrl}/generate/youtube-short`, data, { headers });
  }*/

  generateSocialPost(request: SocialPostRequest): Observable<ContentResponse> {
    return this.http.post<ContentResponse>(`${this.apiUrl}/generate/social-post`, request);
  }

  schedulePost(request: PostScheduleRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/schedule-post`, request);
  }

  getPlatforms(): Observable<{ platforms: string[] }> {
    return this.http.get<{ platforms: string[] }>(`${this.apiUrl}/platforms`);
  }

  getContentTypes(): Observable<{ content_types: ContentType[] }> {
    return this.http.get<{ content_types: ContentType[] }>(`${this.apiUrl}/content-types`);
  }

  generateGenericContent(prompt: string): Observable<{ response: string }> {
    return this.http.post<{ response: string }>(`${this.apiUrl}/generate`, { prompt });
  }








  generateVideo(request: VideoGenerationRequest): Observable<VideoGenerationResponse> {
    return this.http.post<VideoGenerationResponse>(`${this.apiUrl}/generate/video`, request);
  }

  checkVideoStatus(videoId: string): Observable<VideoStatusResponse> {
    return this.http.get<VideoStatusResponse>(`${this.apiUrl}/videos/${videoId}/status`);
  }
}
