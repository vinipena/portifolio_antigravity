import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class AboutComponent {
  skills = [
    {
      name: 'Frontend',
      techs: ['Angular', 'TypeScript', 'HTML5/CSS3', 'UI/UX Design', 'Flutter']
    },
    {
      name: 'Backend',
      techs: ['C# .NET Core', 'Node.js', 'Python', 'Go', 'PHP', 'Django', 'Java']
    },
    {
      name: 'Database',
      techs: ['MSSQL', 'T-SQL', 'SQL Server']
    },
    {
      name: 'Outros',
      techs: ['Git', 'Scrum/Agile', 'English (Advanced)']
    }
  ];
}
