import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AiService } from '../../services/ai.service';

@Component({
  selector: 'app-ia-prompt',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ia-prompt.component.html',
  styleUrls: ['./ia-prompt.component.css']
})
export class IaPromptComponent {
  prompt = '';
  resposta = '';
  carregando = false;

  constructor(private aiService: AiService) {}

  gerar() {
    this.carregando = true;
    this.resposta = '';

    this.aiService.generateText(this.prompt).subscribe({
      next: (res) => {
        this.resposta = res.response;
        this.carregando = false;
      },
      error: () => {
        this.resposta = 'Erro ao gerar resposta.';
        this.carregando = false;
      }
    });
  }
}
