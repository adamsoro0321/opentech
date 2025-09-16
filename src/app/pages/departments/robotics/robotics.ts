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
  selector: 'app-robotics',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule],
  templateUrl: './robotics.html',
  styleUrl: './robotics.css',
})
export class RoboticsComponent {
  skills: Skill[] = [
    {
      name: 'Programmation Arduino',
      description: 'Développement de systèmes embarqués avec Arduino',
      icon: 'memory',
    },
    {
      name: 'Capteurs IoT',
      description: 'Intégration et programmation de capteurs connectés',
      icon: 'sensors',
    },
    {
      name: 'Robotique Mobile',
      description: 'Conception et programmation de robots autonomes',
      icon: 'smart_toy',
    },
    {
      name: 'Communication Sans Fil',
      description: 'Protocols IoT : WiFi, Bluetooth, LoRaWAN',
      icon: 'wifi',
    },
    {
      name: 'Intelligence Artificielle',
      description: 'IA embarquée pour la robotique',
      icon: 'psychology',
    },
    {
      name: 'Impression 3D',
      description: 'Prototypage et fabrication de composants',
      icon: 'view_in_ar',
    },
  ];

  projects: Project[] = [
    {
      title: 'AgriBot Cameroun',
      description: "Robot agricole autonome pour l'irrigation intelligente des cultures",
      technologies: ['Raspberry Pi', 'Python', 'TensorFlow Lite', 'Capteurs'],
      status: 'En cours',
    },
    {
      title: 'Smart City Sensors',
      description: "Réseau de capteurs IoT pour monitorer la qualité de l'air urbain",
      technologies: ['Arduino', 'LoRaWAN', 'MQTT', 'Node.js'],
      status: 'Terminé',
    },
    {
      title: 'Educational Robot Kit',
      description: "Kit robotique éducatif pour l'apprentissage du coding",
      technologies: ['Micro:bit', 'Scratch', 'Python', 'Capteurs'],
      status: 'Planifié',
    },
  ];
}
