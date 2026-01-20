import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.html',
  styleUrl: './education.css'
})
export class EducationComponent {
  education = [
    {
      course: 'Bacharel em Engenharia da Computação',
      institution: 'Univesp',
      year: '2025'
    },
    {
      course: 'Bacharel em Tecnologia da Informação',
      institution: 'Univesp',
      year: '2025'
    },
    {
      course: 'Tecnólogo em Automação Industrial',
      institution: 'Fatec Osasco',
      year: '2016'
    },
    {
      course: 'Técnico em Eletrônica',
      institution: 'Etec Albert Einstein',
      year: '2010'
    }
  ];
}
