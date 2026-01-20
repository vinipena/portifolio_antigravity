import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class ExperienceComponent {
  jobs = [
    {
      company: 'Target Sistemas',
      role: 'Analista de Sistemas Pleno I',
      period: '01/2022 - Atual',
      summary: 'Empresa de software com um ERP desenvolvido para empresas de distribuição e supply-chain.',
      activities: [
        'Suporte a equipe de consultoria para correção de problemas nos clientes.',
        'Desenvolver funcionalidades novas em nosso sistema de gestão e melhorias em funcionalidades existentes.',
        'Participar da análise das alterações e demandas, conduzindo boas práticas, tecnologias e arquitetura dos projetos.',
        'Participação no desenvolvimento de novos produtos desde sua concepção inicial.',
        'Responsável por todos os desenvolvimentos da modernização do ERP para equipe Fiscal.',
        'Referência no desenvolvimento em Angular e na integração com back-end em .Net Core.',
        'Mentoria de desenvolvedores juniores e estagiários.'
      ]
    },
    {
      company: 'Helmut Fischer Brasil',
      role: 'Técnico de serviços de campo',
      period: '07/2021 - 12/2021',
      activities: [
        'Atendimento in-loco para manutenção preventiva, reparos e calibrações dos instrumentos.',
        'Manutenção no laboratório interno da empresa para instrumentos de medição de camada.',
        'Suporte técnico a equipe de vendas e suporte a vendas de contratos de manutenção.'
      ]
    },
    {
      company: 'Anton Paar Brasil',
      role: 'Técnico de serviços de campo',
      period: '06/2014 - 06/2021',
      activities: [
        'Backup da liderança técnica, auxiliando o administrativo na organização de agendas.',
        'Responsável pela região nordeste do país (3 anos).',
        'Atuação na manutenção preventiva, corretiva e calibração de instrumentos laboratoriais.',
        'Atendimento e suporte a diversos clientes de grande porte (Coca-Cola, Ambev, Petrobras).'
      ]
    },
    {
      company: 'e-Vertical Tecnologia',
      role: 'Auxiliar Técnico de Instalações Prediais',
      period: '01/2014 - 03/2014',
      activities: ['Automação predial, segurança e controle de acessos.']
    },
    {
      company: 'ASV Magazine',
      role: 'Técnico Eletrônico',
      period: '08/2012 - 08/2013',
      activities: []
    }
  ];
}
