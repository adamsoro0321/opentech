import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-data-ai',
  imports: [RouterModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './data-ai.html',
  styleUrl: './data-ai.css',
})
export class DataAiComponent {
  skills = [
    'Machine Learning',
    'Deep Learning',
    'Analyse de données',
    'Python/R',
    'TensorFlow/PyTorch',
    'Big Data',
    'Computer Vision',
    'NLP',
  ];

  projects = [
    {
      title: 'Système de recommandation',
      description: "Développement d'un système de recommandation intelligent pour e-commerce",
      technologies: ['Python', 'TensorFlow', 'MongoDB'],
    },
    {
      title: 'Analyse prédictive',
      description: 'Modèle de prédiction des tendances de marché en Afrique',
      technologies: ['R', 'Scikit-learn', 'Apache Spark'],
    },
    {
      title: 'Chatbot intelligent',
      description: 'Assistant virtuel multilingue pour services clients',
      technologies: ['NLP', 'BERT', 'Python', 'FastAPI'],
    },
  ];
}
