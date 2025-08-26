import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ContentService } from '../../services/content.service';
import { ContentType } from '../../interfaces/content.interface';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container">
      <h1 class="mb-4 text-center">Painel do Agente de Marketing com IA</h1>

      <div class="row">
        <div class="col-md-6 mb-4">
          <div class="card shadow-sm h-100">
            <div class="card-body">
              <h5 class="card-title">Tipos de Conteúdo</h5>
              <p class="card-text">Selecione um tipo de conteúdo para gerar:</p>
              <div class="list-group">
                <a *ngFor="let type of contentTypes"
                  [routerLink]="getRouteForContentType(type.type)"
                  class="list-group-item list-group-item-action">
                  {{ type.description }}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div class="col-md-6 mb-4">
          <div class="card shadow-sm h-100">
            <div class="card-body">
              <h5 class="card-title">Plataformas</h5>
              <p class="card-text">Plataformas de mídia social suportadas:</p>
              <div class="d-flex flex-wrap gap-2">
                <span *ngFor="let platform of platforms" class="badge bg-primary p-2">
                  {{ platform }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="row mt-4">
        <div class="col-12">
          <div class="card shadow-sm">
            <div class="card-body">
              <h5 class="card-title">Atalhos</h5>
              <div class="d-flex flex-wrap gap-3 mt-3">
                <a routerLink="/youtube-short" class="btn btn-primary">
                  Criar YouTube Short
                </a>
                <a routerLink="/social-post" class="btn btn-success">
                  Gerar Post para Redes Sociais
                </a>
                <a routerLink="/scheduler" class="btn btn-info">
                  Agendar Conteúdo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      transition: transform 0.3s;
      border-radius: 8px;
    }
    .card:hover {
      transform: translateY(-5px);
    }
    .badge {
      font-size: 0.9rem;
    }
  `]
})
export class DashboardComponent implements OnInit {
  platforms: string[] = [];
  contentTypes: ContentType[] = [];

  constructor(private contentService: ContentService) {}

  ngOnInit(): void {
    this.contentService.getPlatforms().subscribe(data => {
      this.platforms = data.platforms;
    });

    this.contentService.getContentTypes().subscribe(data => {
      this.contentTypes = data.content_types;
    });
  }

  getRouteForContentType(type: string): string {
    switch (type) {
      case 'youtube_short':
        return '/youtube-short';
      case 'social_post':
        return '/social-post';
      default:
        return '/';
    }
  }
}
