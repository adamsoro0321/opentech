import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterModule, MatButtonModule, MatCardModule, MatIconModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {
  departments = [
    {
      title: 'Data & IA',
      description:
        'Intelligence artificielle, machine learning et analyse de données pour révolutionner les solutions technologiques.',
      icon: 'psychology',
      route: '/departments/data-ai',
      color: '#4A90E2',
    },
    {
      title: 'Cybersécurité',
      description:
        'Protection des systèmes et données contre les menaces numériques avec les dernières technologies de sécurité.',
      icon: 'security',
      route: '/departments/cybersecurity',
      color: '#E74C3C',
    },
    {
      title: 'Robotique & IoT',
      description:
        'Internet des objets et robotique pour connecter et automatiser notre environnement.',
      icon: 'precision_manufacturing',
      route: '/departments/robotics-iot',
      color: '#9B59B6',
    },
    {
      title: 'Cloud Computing',
      description:
        "Solutions cloud scalables et infrastructures modernes pour l'entreprise de demain.",
      icon: 'cloud',
      route: '/departments/cloud',
      color: '#3498DB',
    },
    {
      title: 'Vulgarisation Numérique',
      description:
        'Démocratisation des technologies et formation accessible pour tous les niveaux.',
      icon: 'school',
      route: '/departments/digital',
      color: '#F39C12',
    },
  ];

  programs = [
    {
      title: 'Academy',
      description: 'Formation et acquisition de compétences dans les domaines technologiques',
      icon: 'library_books',
      route: '/programs/academy',
    },
    {
      title: 'ShareIt',
      description: 'Partage et visibilité pour les projets tech des étudiants',
      icon: 'share',
      route: '/programs/shareit',
    },
    {
      title: 'TechTour',
      description: "Visite d'entreprises technologiques pour découvrir le monde professionnel",
      icon: 'business',
      route: '/programs/techtour',
    },
    {
      title: 'Webinaires',
      description: 'Sessions de sensibilisation et formation sur les thématiques tech',
      icon: 'videocam',
      route: '/programs/webinars',
    },
  ];
}
