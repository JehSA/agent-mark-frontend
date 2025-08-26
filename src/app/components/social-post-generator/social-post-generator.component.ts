import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContentService } from '../../services/content.service';
import { SocialPostRequest, ContentResponse } from '../../interfaces/content.interface';

@Component({
  selector: 'app-social-post-generator',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  template: `
    <div class="container">
      <h2 class="mb-4">Gerador de Post para Mídia Social</h2>

      <div class="row">
        <div class="col-lg-6">
          <div class="card shadow-sm mb-4">
            <div class="card-body">
              <h5 class="card-title">Criar Postagem</h5>

              <form [formGroup]="postForm" (ngSubmit)="onSubmit()">
                <div class="mb-3">
                  <label for="platform" class="form-label">Plataforma</label>
                  <select class="form-select" id="platform" formControlName="platform">
                    <option *ngFor="let platform of platforms" [value]="platform.toLowerCase()">
                      {{platform}}
                    </option>
                  </select>
                </div>

                <div class="mb-3">
                  <label for="industry" class="form-label">Empresa</label>
                  <input type="text" class="form-control" id="industry" formControlName="industry">
                  <div *ngIf="postForm.get('industry')?.invalid && postForm.get('industry')?.touched" class="text-danger">
                    Indústria é obrigatória
                  </div>
                </div>

                <div class="mb-3">
                  <label for="topic" class="form-label">Tópico</label>
                  <input type="text" class="form-control" id="topic" formControlName="topic">
                  <div *ngIf="postForm.get('topic')?.invalid && postForm.get('topic')?.touched" class="text-danger">
                    Tópico é obrigatório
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
                  <div *ngIf="postForm.get('target_audience')?.invalid && postForm.get('target_audience')?.touched" class="text-danger">
                    Público-alvo é obrigatório
                  </div>
                </div>

                <div class="mb-3">
                  <label for="keywords" class="form-label">Palavras-chave (separadas por vírgula)</label>
                  <input type="text" class="form-control" id="keywords" formControlName="keywords">
                </div>

                <div class="mb-3">
                  <label for="content_length" class="form-label">Tamanho do Conteúdo</label>
                  <select class="form-select" id="content_length" formControlName="content_length">
                    <option value="curto">Curto</option>
                    <option value="médio">Médio</option>
                    <option value="longo">Longo</option>
                  </select>
                </div>

                <div class="mb-3 form-check">
                  <input type="checkbox" class="form-check-input" id="include_hashtags" formControlName="include_hashtags">
                  <label class="form-check-label" for="include_hashtags">Incluir Hashtags</label>
                </div>

                <div class="mb-3" *ngIf="postForm.get('include_hashtags')?.value">
                  <label for="number_of_hashtags" class="form-label">Número de Hashtags</label>
                  <input type="number" class="form-control" id="number_of_hashtags" formControlName="number_of_hashtags" min="1" max="30">
                </div>

                <div class="mb-3 form-check">
                  <input type="checkbox" class="form-check-input" id="include_emojis" formControlName="include_emojis">
                  <label class="form-check-label" for="include_emojis">Incluir Emojis</label>
                </div>

                <div class="mb-3">
                  <label for="additional_instructions" class="form-label">Instruções Adicionais (Opcional)</label>
                  <textarea class="form-control" id="additional_instructions" rows="3" formControlName="additional_instructions"></textarea>
                </div>

                <button type="submit" class="btn btn-primary" [disabled]="postForm.invalid || isLoading">
                  <span *ngIf="isLoading" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Gerar Post
                </button>
              </form>
            </div>
          </div>
        </div>

        <div class="col-lg-6">
          <div *ngIf="generatedContent" class="card shadow-sm">
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <h5 class="card-title mb-0">Post Gerado</h5>
                <button class="btn btn-sm btn-outline-primary" (click)="copyToClipboard()">
                  Copiar
                </button>
              </div>

              <div class="post-content">
                <pre>{{generatedContent.generated_text}}</pre>
              </div>

              <div *ngIf="generatedContent.hashtags && generatedContent.hashtags.length > 0" class="mt-4">
                <h6>Hashtags:</h6>
                <div class="hashtags-container">
                  <span *ngFor="let hashtag of generatedContent.hashtags" class="badge bg-info me-2 mb-2">
                    {{hashtag}}
                  </span>
                </div>
              </div>

              <div class="mt-4">
                <button class="btn btn-success" (click)="scheduleContent()">Agendar Este Post</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .post-content {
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
    .hashtags-container {
      display: flex;
      flex-wrap: wrap;
    }
    .badge {
      font-size: 0.85rem;
      padding: 0.5rem;
    }
  `]
})
export class SocialPostGeneratorComponent implements OnInit {
  postForm: FormGroup;
  generatedContent: ContentResponse | null = null;
  isLoading = false;
  platforms: string[] = [];

  constructor(
    private fb: FormBuilder,
    private contentService: ContentService
  ) {
    this.postForm = this.fb.group({
      platform: ['instagram', Validators.required],
      industry: ['', Validators.required],
      topic: ['', Validators.required],
      tone: ['profissional'],
      target_audience: ['', Validators.required],
      keywords: [''],
      content_length: ['médio'],
      include_hashtags: [true],
      number_of_hashtags: [5],
      include_emojis: [true],
      additional_instructions: ['']
    });
  }

  ngOnInit(): void {
    this.contentService.getPlatforms().subscribe(data => {
      this.platforms = data.platforms;
      if (this.platforms.length > 0) {
        this.postForm.get('platform')?.setValue(this.platforms[0].toLowerCase());
      }
    });
  }

  onSubmit() {
    if (this.postForm.invalid) {
      return;
    }

    this.isLoading = true;

    const formValue = this.postForm.value;
    const request: SocialPostRequest = {
      ...formValue,
      keywords: formValue.keywords.split(',').map((k: string) => k.trim()).filter((k: string) => k)
    };

    this.contentService.generateSocialPost(request).subscribe({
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
        alert('Content copied to clipboard!');
      })
      .catch((err) => {
        console.error('Não foi possível copiar o texto: ', err);
      });
  }

  scheduleContent() {
    if (!this.generatedContent) return;

    // In a real app, you might navigate to scheduler component with this content
    alert('Navegue até o agendador com ID de conteúdo: ' + this.generatedContent.id);
    // You could use Router to navigate with state or a shared service to pass the content
  }
}
