import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContentService } from '../../services/content.service';
import { YoutubeShortRequest, ContentResponse, VideoGenerationRequest, VideoGenerationResponse, VideoStatusResponse } from '../../interfaces/content.interface';

@Component({
  selector: 'app-youtube-short-generator',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="container">
      <h2 class="mb-4">Gerador de YouTube Shorts</h2>

      <div class="row">
        <div class="col-lg-6">
          <div class="card shadow-sm mb-4">
            <div class="card-body">
              <h5 class="card-title">Criar YouTube Short</h5>

              <form [formGroup]="shortForm" (ngSubmit)="onSubmit()">
                <div class="mb-3">
                  <label for="industry" class="form-label">Empresa</label>
                  <input type="text" class="form-control" id="industry" formControlName="industry">
                  <div *ngIf="shortForm.get('industry')?.invalid && shortForm.get('industry')?.touched" class="text-danger">
                    A Empresa é obrigatória
                  </div>
                </div>

                <div class="mb-3">
                  <label for="topic" class="form-label">Tópico</label>
                  <input type="text" class="form-control" id="topic" formControlName="topic">
                  <div *ngIf="shortForm.get('topic')?.invalid && shortForm.get('topic')?.touched" class="text-danger">
                    O tópico é obrigatório
                  </div>
                </div>

                <div class="mb-3">
                  <label for="tone" class="form-label">Tom</label>
                  <select class="form-select" id="tone" formControlName="tone">
                    <option value="profissional">Profissional</option>
                    <option value="casual">Casual</option>
                    <option value="engraçado">Engraçado</option>
                    <option value="inspirador">Inspirador</option>
                    <option value="educacional">Educacional</option>
                  </select>
                </div>

                <div class="mb-3">
                  <label for="target_audience" class="form-label">Público-Alvo</label>
                  <input type="text" class="form-control" id="target_audience" formControlName="target_audience">
                  <div *ngIf="shortForm.get('target_audience')?.invalid && shortForm.get('target_audience')?.touched" class="text-danger">
                    O público-alvo é obrigatório
                  </div>
                </div>

                <div class="mb-3">
                  <label for="keywords" class="form-label">Palavras-chave (separadas por vírgula)</label>
                  <input type="text" class="form-control" id="keywords" formControlName="keywords">
                </div>

                <div class="mb-3">
                  <label for="duration" class="form-label">Duração (segundos)</label>
                  <input type="range" class="form-range" min="15" max="60" id="duration" formControlName="duration">
                  <div class="text-center">{{shortForm.get('duration')?.value}} segundos</div>
                </div>

                <div class="mb-3 form-check">
                  <input type="checkbox" class="form-check-input" id="include_cta" formControlName="include_cta">
                  <label class="form-check-label" for="include_cta">Incluir Chamada para Ação</label>
                </div>

                <div class="mb-3">
                  <label for="content_length" class="form-label">Comprimento do Conteúdo</label>
                  <select class="form-select" id="content_length" formControlName="content_length">
                    <option value="curto">Curto</option>
                    <option value="médio">Médio</option>
                    <option value="longo">Longo</option>
                  </select>
                </div>

                <div class="mb-3">
                  <label for="additional_instructions" class="form-label">Instruções Adicionais (Opcional)</label>
                  <textarea class="form-control" id="additional_instructions" rows="3" formControlName="additional_instructions"></textarea>
                </div>

                <button type="submit" class="btn btn-primary" [disabled]="shortForm.invalid || isLoading">
                  <span *ngIf="isLoading" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Gerar Roteiro do Short
                </button>
              </form>
            </div>
          </div>
        </div>

        <div class="col-lg-6">
          <div *ngIf="generatedContent" class="card shadow-sm mb-4">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <h5 class="card-title mb-0">Roteiro Gerado</h5>
                <button class="btn btn-sm btn-outline-primary" (click)="copyToClipboard()">
                  <i class="bi bi-clipboard"></i> Copiar
                </button>
              </div>

              <div class="script-content">
                <pre>{{generatedContent.generated_text}}</pre>
              </div>

              <div *ngIf="generatedContent.suggestions && generatedContent.suggestions.length > 0" class="mt-4">
                <h6>Títulos Sugeridos:</h6>
                <ul class="list-group">
                  <li *ngFor="let suggestion of generatedContent.suggestions" class="list-group-item">
                    {{suggestion}}
                  </li>
                </ul>
              </div>

              <div class="mt-4 d-flex gap-2">
                <button class="btn btn-success" (click)="scheduleContent()">Agendar Este Conteúdo</button>
                <button class="btn btn-info" (click)="openVideoGenerationModal()">Gerar Vídeo</button>
              </div>
            </div>
          </div>

          <!-- Modal para geração de vídeo -->
          <div *ngIf="showVideoModal" class="card shadow-sm mb-4">
            <div class="card-body">
              <h5 class="card-title">Gerar Vídeo</h5>

              <form [formGroup]="videoForm" (ngSubmit)="generateVideo()">
                <div class="mb-3">
                  <label for="title" class="form-label">Título do Vídeo</label>
                  <input type="text" class="form-control" id="title" formControlName="title">
                  <div *ngIf="videoForm.get('title')?.invalid && videoForm.get('title')?.touched" class="text-danger">
                    O título é obrigatório
                  </div>
                </div>

                <div class="mb-3">
                  <label for="style" class="form-label">Estilo</label>
                  <select class="form-select" id="style" formControlName="style">
                    <option value="modern">Moderno</option>
                    <option value="minimal">Minimalista</option>
                    <option value="creative">Criativo</option>
                    <option value="elegant">Elegante</option>
                  </select>
                </div>

                <div class="mb-3">
                  <label for="resolution" class="form-label">Resolução</label>
                  <select class="form-select" id="resolution" formControlName="resolution">
                    <option value="portrait">Vertical (9:16) - Recomendado para Shorts</option>
                    <option value="landscape">Horizontal (16:9)</option>
                    <option value="square">Quadrado (1:1)</option>
                  </select>
                </div>

                <div class="d-flex gap-2">
                  <button type="submit" class="btn btn-primary" [disabled]="videoForm.invalid || isGeneratingVideo">
                    <span *ngIf="isGeneratingVideo" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Gerar Vídeo
                  </button>
                  <button type="button" class="btn btn-secondary" (click)="closeVideoModal()">Cancelar</button>
                </div>
              </form>
            </div>
          </div>

          <!-- Componente de status do vídeo -->
          <div *ngIf="videoGenerationResponse" class="card shadow-sm mb-4">
            <div class="card-body">
              <h5 class="card-title">Status do Vídeo</h5>

              <div *ngIf="videoStatus === 'completed'" class="my-3">
                <div class="alert alert-success">
                  <i class="bi bi-check-circle-fill me-2"></i>
                  Vídeo gerado com sucesso!
                </div>

                <div *ngIf="videoLocalPath" class="mt-2 mb-3">
                  <div class="alert alert-info">
                    <i class="bi bi-info-circle-fill me-2"></i>
                    <strong>Caminho do arquivo:</strong> {{videoLocalPath}}
                  </div>
                </div>

                <div class="d-grid gap-2 mt-3">
                  <a [href]="videoDownloadUrl" class="btn btn-primary" target="_blank">
                    <i class="bi bi-download me-2"></i>
                    Download do Vídeo
                  </a>
                </div>
              </div>

              <div *ngIf="videoStatus === 'error'" class="my-3">
                <div class="alert alert-danger">
                  <i class="bi bi-exclamation-triangle-fill me-2"></i>
                  Erro ao gerar o vídeo. Por favor, tente novamente.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .script-content {
      background-color: #f8f9fa;
      padding: 1rem;
      border-radius: 4px;
      white-space: pre-wrap;
      max-height: 500px;
      overflow-y: auto;
    }
    pre {
      margin: 0;
      white-space: pre-wrap;
      font-family: inherit;
    }
  `]
})
export class YoutubeShortGeneratorComponent {
  shortForm: FormGroup;
  videoForm: FormGroup;
  generatedContent: ContentResponse | null = null;
  isLoading = false;
  showVideoModal = false;
  isGeneratingVideo = false;
  videoGenerationResponse: VideoGenerationResponse | null = null;
  videoStatus: 'processing' | 'completed' | 'error' = 'processing';
  videoDownloadUrl: string = '';
  videoLocalPath: string | null = null; // Caminho local do vídeo
  videoProgressPercentage: number = 0;
  statusCheckInterval: any;

  constructor(
    private fb: FormBuilder,
    private contentService: ContentService
  ) {
    this.shortForm = this.fb.group({
      industry: ['', Validators.required],
      topic: ['', Validators.required],
      tone: ['profissional'],
      target_audience: ['', Validators.required],
      keywords: [''],
      duration: [30],
      include_cta: [true],
      content_length: ['médio'],
      additional_instructions: ['']
    });

    this.videoForm = this.fb.group({
      title: ['', Validators.required],
      style: ['modern'],
      resolution: ['portrait']
    });
  }

  onSubmit() {
    if (this.shortForm.invalid) {
      return;
    }

    this.isLoading = true;

    const formValue = this.shortForm.value;
    const request: YoutubeShortRequest = {
      ...formValue,
      keywords: formValue.keywords.split(',').map((k: string) => k.trim()).filter((k: string) => k)
    };

    this.contentService.generateYoutubeShort(request).subscribe({
      next: (response) => {
        this.generatedContent = response;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erro ao gerar conteúdo:', error);
        this.isLoading = false;
        alert('Falha ao gerar conteúdo. Tente novamente.');
      }
    });
  }

  copyToClipboard() {
    if (!this.generatedContent) return;

    navigator.clipboard.writeText(this.generatedContent.generated_text)
      .then(() => {
        alert('Conteúdo copiado para a área de transferência!');
      })
      .catch((err) => {
        console.error('Não foi possível copiar o texto: ', err);
      });
  }

  scheduleContent() {
    if (!this.generatedContent) return;
    alert('Navegue até o agendador com ID de conteúdo:' + this.generatedContent.id);
  }

  // Funções para geração de vídeo
  openVideoGenerationModal() {
    if (!this.generatedContent) return;

    // Preencher o título do vídeo com o primeiro título sugerido, se disponível
    if (this.generatedContent.suggestions && this.generatedContent.suggestions.length > 0) {
      this.videoForm.patchValue({
        title: this.generatedContent.suggestions[0]
      });
    } else {
      // Caso não haja sugestões, use o tópico do short como título
      this.videoForm.patchValue({
        title: this.shortForm.get('topic')?.value
      });
    }

    this.showVideoModal = true;
  }

  closeVideoModal() {
    this.showVideoModal = false;
  }

  generateVideo() {
    if (this.videoForm.invalid || !this.generatedContent) return;

    this.isGeneratingVideo = true;

    const request: VideoGenerationRequest = {
      script: this.generatedContent.generated_text,
      title: this.videoForm.get('title')?.value,
      style: this.videoForm.get('style')?.value,
      resolution: this.videoForm.get('resolution')?.value
    };

    this.contentService.generateVideo(request).subscribe({
      next: (response) => {
        this.videoGenerationResponse = response;
        this.videoStatus = 'processing';
        this.isGeneratingVideo = false;
        this.showVideoModal = false;
        this.startStatusCheck(response.video_id);
        this.startProgressAnimation(response.estimated_completion);
      },
      error: (error) => {
        console.error('Erro ao gerar vídeo:', error);
        this.isGeneratingVideo = false;
        this.videoStatus = 'error';
        alert('Falha ao gerar vídeo. Tente novamente.');
      }
    });
  }

  startStatusCheck(videoId: string) {
    // Limpar qualquer intervalo existente
    if (this.statusCheckInterval) {
      clearInterval(this.statusCheckInterval);
    }

    // Verificar o status do vídeo a cada 5 segundos
    this.statusCheckInterval = setInterval(() => {
      this.contentService.checkVideoStatus(videoId).subscribe({
        next: (response) => {
          if (response.status === 'completed') {
            this.videoStatus = 'completed';
            this.videoDownloadUrl = response.download_url;
            this.videoLocalPath = response.local_file_path ?? null;  // Salvar o caminho local
            clearInterval(this.statusCheckInterval);
          }
        },
        error: (error) => {
          console.error('Erro ao verificar status do vídeo:', error);
          this.videoStatus = 'error';
          clearInterval(this.statusCheckInterval);
        }
      });
    }, 5000);
  }

  startProgressAnimation(estimatedCompletion: number) {
    const startTime = Date.now();
    const duration = (estimatedCompletion - (startTime / 1000)) * 1000; // Converter para milissegundos

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      let progress = (elapsed / duration) * 100;

      // Limitar a 99% até que esteja concluído
      if (this.videoStatus !== 'completed' && progress >= 99) {
        progress = 99;
      } else if (this.videoStatus === 'completed') {
        progress = 100;
      }

      this.videoProgressPercentage = Math.min(Math.round(progress), 100);

      if (this.videoStatus !== 'completed' && this.videoStatus !== 'error' && progress < 99) {
        requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
  }

  ngOnDestroy() {
    if (this.statusCheckInterval) {
      clearInterval(this.statusCheckInterval);
    }
  }
}
