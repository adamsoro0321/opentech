import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

interface Skill {
  name: string;
  description: string;
  icon: string;
}

interface Project {
  title: string;
  description: string;
  technologies: string[];
  status: string;
}

@Component({
  selector: 'app-cybersecurity',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule],
  templateUrl: './cybersecurity.html',
  styleUrl: './cybersecurity.css',
})
export class CybersecurityComponent {
  skills: Skill[] = [
    {
      name: 'Sécurité des Réseaux',
      description: 'Protection et surveillance des infrastructures réseau',
      icon: 'network_check',
    },
    {
      name: 'Tests de Pénétration',
      description: "Évaluation des vulnérabilités par des tests d'intrusion",
      icon: 'bug_report',
    },
    {
      name: 'Cryptographie',
      description: 'Chiffrement et protection des données sensibles',
      icon: 'enhanced_encryption',
    },
    {
      name: 'Forensique Numérique',
      description: 'Investigation et analyse des incidents de sécurité',
      icon: 'search',
    },
    {
      name: 'Sécurité Cloud',
      description: 'Protection des environnements cloud et hybrides',
      icon: 'cloud_circle',
    },
    {
      name: 'Conformité RGPD',
      description: 'Mise en conformité avec les réglementations',
      icon: 'verified_user',
    },
  ];

  projects: Project[] = [
    {
      title: 'SecureNet Cameroun',
      description: 'Plateforme de monitoring de sécurité réseau pour les PME camerounaises',
      technologies: ['Python', 'Snort', 'ELK Stack', 'Docker'],
      status: 'En cours',
    },
    {
      title: 'CyberEdu Platform',
      description: 'Plateforme éducative de sensibilisation à la cybersécurité',
      technologies: ['React', 'Node.js', 'MongoDB', 'AWS'],
      status: 'Terminé',
    },
    {
      title: 'Mobile Security Scanner',
      description: "Outil d'analyse de sécurité pour applications mobiles",
      technologies: ['Java', 'Android SDK', 'OWASP Mobile Top 10'],
      status: 'Planifié',
    },
  ];
}
