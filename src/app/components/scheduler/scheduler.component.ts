import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContentService } from '../../services/content.service';
import { PostScheduleRequest } from '../../interfaces/content.interface';

interface ScheduledContent {
  id: string;
  content_id: string;
  platform: string;
  scheduledTime: string;
  caption?: string;
  status: string;
}

interface SavedContent {
  id: string;
  content_type: string;
  title: string;
  createdAt: string;
  preview: string;
}

@Component({
  selector: 'app-scheduler',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="container">
      <h2 class="mb-4">Agendador de Conteúdo</h2>

      <div class="row">
        <div class="col-lg-6">
          <div class="card shadow-sm mb-4">
            <div class="card-body">
              <h5 class="card-title">Agendar Novo Conteúdo</h5>

              <form [formGroup]="scheduleForm" (ngSubmit)="onSubmit()">
                <div class="mb-3">
                  <label for="content_id" class="form-label">Conteúdo</label>
                  <select class="form-select" id="content_id" formControlName="content_id">
                    <option value="">Selecione um conteúdo para agendar</option>
                    <option *ngFor="let content of savedContents" [value]="content.id">
                      {{content.title}} ({{content.content_type}})
                    </option>
                  </select>
                  <div *ngIf="scheduleForm.get('content_id')?.invalid && scheduleForm.get('content_id')?.touched" class="text-danger">
                    A seleção de conteúdo é obrigatória
                  </div>
                </div>

                <div class="mb-3">
                  <label for="platform" class="form-label">Plataforma</label>
                  <select class="form-select" id="platform" formControlName="platform">
                    <option *ngFor="let platform of platforms" [value]="platform.toLowerCase()">
                      {{platform}}
                    </option>
                  </select>
                </div>

                <div class="mb-3">
                  <label for="scheduled_time" class="form-label">Horário Agendado</label>
                  <input type="datetime-local" class="form-control" id="scheduled_time" formControlName="scheduled_time">
                  <div *ngIf="scheduleForm.get('scheduled_time')?.invalid && scheduleForm.get('scheduled_time')?.touched" class="text-danger">
                    O horário agendado é obrigatório
                  </div>
                </div>

                <div class="mb-3">
                  <label for="caption" class="form-label">Legenda (Opcional)</label>
                  <textarea class="form-control" id="caption" rows="3" formControlName="caption"></textarea>
                </div>

                <button type="submit" class="btn btn-primary" [disabled]="scheduleForm.invalid || isLoading">
                  <span *ngIf="isLoading" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Agendar Conteúdo
                </button>
              </form>
            </div>
          </div>

          <div *ngIf="selectedContent" class="card shadow-sm">
            <div class="card-body">
              <h5 class="card-title">Prévia do Conteúdo</h5>
              <p class="content-preview">{{selectedContent.preview}}</p>
            </div>
          </div>
        </div>

        <div class="col-lg-6">
          <div class="card shadow-sm">
            <div class="card-body">
              <h5 class="card-title">Conteúdos Agendados</h5>

              <div *ngIf="scheduledContents.length === 0" class="text-center p-4">
                <p class="text-muted">Nenhum conteúdo agendado ainda</p>
              </div>

              <div *ngIf="scheduledContents.length > 0" class="scheduled-list">
                <div *ngFor="let item of scheduledContents" class="scheduled-item card mb-3">
                  <div class="card-body">
                    <div class="d-flex justify-content-between align-items-center">
                      <h6 class="mb-0">{{item.platform | titlecase}}</h6>
                      <span [ngClass]="getStatusBadgeClass(item)">{{item.status}}</span>
                    </div>
                    <p class="text-muted small mb-2">
                      ID: {{item.content_id}} | Agendado: {{item.scheduledTime | date:'medium'}}
                    </p>
                    <p *ngIf="item.caption" class="item-caption">{{item.caption}}</p>

                    <div class="d-flex justify-content-end mt-2">
                      <button class="btn btn-sm btn-outline-danger" (click)="cancelSchedule(item)">
                        Cancelar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .scheduled-list {
      max-height: 500px;
      overflow-y: auto;
    }
    .scheduled-item {
      border-left: 4px solid #6c757d;
    }
    .scheduled-item.scheduled-facebook {
      border-left-color: #4267B2;
    }
    .scheduled-item.scheduled-instagram {
      border-left-color: #E1306C;
    }
    .scheduled-item.scheduled-twitter {
      border-left-color: #1DA1F2;
    }
    .scheduled-item.scheduled-youtube {
      border-left-color: #FF0000;
    }
    .content-preview {
      background-color: #f8f9fa;
      padding: 1rem;
      border-radius: 4px;
      max-height: 200px;
      overflow-y: auto;
      white-space: pre-wrap;
    }
    .item-caption {
      font-size: 0.9rem;
      margin-bottom: 0;
    }
  `]
})
export class SchedulerComponent implements OnInit {
  scheduleForm: FormGroup;
  isLoading = false;
  platforms: string[] = [];

  // Mock data - in a real app these would come from API
  savedContents: SavedContent[] = [
    {
      id: 'yt-short-20250424120000',
      content_type: 'youtube_short',
      title: 'Dicas de Marketing',
      createdAt: '2025-04-24T12:00:00',
      preview: 'Neste shorts do YouTube, exploramos as 3 principais estratégias de marketing para pequenas empresas em 2025...'
    },
    {
      id: 'instagram-post-20250424130000',
      content_type: 'instagram_post',
      title: 'Dicas para mídias sociais',
      createdAt: '2025-04-24T13:00:00',
      preview: 'Neste shorts do YouTube, exploramos as 3 principais estratégias de marketing para pequenas empresas. Quer dobrar seu engajamento no Instagram? Aqui estão 5 estratégias comprovadas que realmente funcionam...'
    }
  ];

  scheduledContents: ScheduledContent[] = [
    {
      id: 'sched-1',
      content_id: 'yt-short-20250424120000',
      platform: 'Youtube',
      scheduledTime: '2025-04-25T15:00:00',
      status: 'Scheduled'
    }
  ];

  selectedContent: SavedContent | null = null;

  constructor(
    private fb: FormBuilder,
    private contentService: ContentService
  ) {
    this.scheduleForm = this.fb.group({
      content_id: ['', Validators.required],
      platform: ['instagram'],
      scheduled_time: ['', Validators.required],
      caption: ['']
    });

    // Listen for content_id changes to show preview
    this.scheduleForm.get('content_id')?.valueChanges.subscribe(contentId => {
      this.selectedContent = this.savedContents.find(content => content.id === contentId) || null;
    });
  }

  ngOnInit(): void {
    this.contentService.getPlatforms().subscribe(data => {
      this.platforms = data.platforms;
      if (this.platforms.length > 0) {
        this.scheduleForm.get('platform')?.setValue(this.platforms[0].toLowerCase());
      }
    });

    // Set default date time to tomorrow at current hour
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setMinutes(0);

    this.scheduleForm.get('scheduled_time')?.setValue(
      tomorrow.toISOString().slice(0, 16)
    );
  }

  onSubmit() {
    if (this.scheduleForm.invalid) {
      return;
    }

    this.isLoading = true;

    const formValue = this.scheduleForm.value;
    const request: PostScheduleRequest = {
      content_id: formValue.content_id,
      platform: formValue.platform,
      scheduled_time: formValue.scheduled_time,
      caption: formValue.caption
    };

    this.contentService.schedulePost(request).subscribe({
      next: (response) => {
        // In a real app, you would probably refresh the list from the API
        this.scheduledContents.unshift({
          id: response.schedule_id,
          content_id: request.content_id,
          platform: request.platform,
          scheduledTime: request.scheduled_time,
          caption: request.caption,
          status: 'Scheduled'
        });

        this.scheduleForm.reset({
          platform: this.platforms[0]?.toLowerCase(),
          scheduled_time: this.scheduleForm.get('scheduled_time')?.value
        });

        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erro ao agendar conteúdo:', error);
        this.isLoading = false;
        alert('Falha ao agendar o conteúdo. Tente novamente.');
      }
    });
  }

  cancelSchedule(item: ScheduledContent) {
    // In a real app, you would make an API call to cancel the schedule
    const index = this.scheduledContents.findIndex(content => content.id === item.id);
    if (index !== -1) {
      this.scheduledContents[index].status = 'Cancelled';
      // Or remove it completely:
      // this.scheduledContents.splice(index, 1);
    }
  }

  getStatusBadgeClass(item: ScheduledContent): string {
    switch (item.status.toLowerCase()) {
      case 'scheduled':
        return 'badge bg-primary';
      case 'published':
        return 'badge bg-success';
      case 'cancelled':
        return 'badge bg-danger';
      case 'failed':
        return 'badge bg-warning';
      default:
        return 'badge bg-secondary';
    }
  }
}
