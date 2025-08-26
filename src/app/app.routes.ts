import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'youtube-short',
    loadComponent: () => import('./components/youtube-short-generator/youtube-short-generator.component').then(m => m.YoutubeShortGeneratorComponent)
  },
  {
    path: 'social-post',
    loadComponent: () => import('./components/social-post-generator/social-post-generator.component').then(m => m.SocialPostGeneratorComponent)
  },
  {
    path: 'scheduler',
    loadComponent: () => import('./components/scheduler/scheduler.component').then(m => m.SchedulerComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
