import { AfterViewInit, Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { AnimationController } from '@ionic/angular';
import { ScrollService } from 'src/app/Services/scroll.service';
import { NavigationService } from 'src/app/Services/navigation.service';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit, AfterViewInit {

  // Seleciona todos os elementos marcados com #fadeEl no HTML
  @ViewChildren('fadeEl', { read: ElementRef }) fadeElements!: QueryList<ElementRef>;

  @ViewChild('projectsSection') projectsSection!: ElementRef;
  @ViewChild('homeSection') homeSection!: ElementRef;
  @ViewChild('techSection') techSection!: ElementRef;
  @ViewChild('experiencesSection') experiencesSection!: ElementRef;
  @ViewChild('contactSection') contactSection!: ElementRef;

  private sectionsMap: { [key: string]: ElementRef } = {};
  private observer!: IntersectionObserver;

  constructor(
    private animationCtrl: AnimationController,
    private scrollService: ScrollService,
    private navigationService: NavigationService
  ) { }


  ngOnInit(): void {
    this.scrollService.scrollRequest$.subscribe(sectionId => {
      this.scrollToSection(sectionId);
    });
  }

  ngAfterViewInit() {
    this.fadeElements.forEach(el => {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Fade-in
            this.animationCtrl
              .create()
              .addElement(el.nativeElement)
              .duration(800)
              .easing('ease-out')
              .fromTo('opacity', '0', '1')
              .fromTo('transform', 'translateY(20px)', 'translateY(0)')
              .play();
          } else {
            // Fade-out
            this.animationCtrl
              .create()
              .addElement(el.nativeElement)
              .duration(600)
              .easing('ease-in')
              .fromTo('opacity', '1', '0')
              .fromTo('transform', 'translateY(0)', 'translateY(20px)')
              .play();
          }
        });
      }, { threshold: 0.1 });

      observer.observe(el.nativeElement);
    });

    this.sectionsMap = {
      projectsSection: this.projectsSection,
      homeSection: this.homeSection,
      techSection: this.techSection,
      experiencesSection: this.experiencesSection,
      contactSection: this.contactSection,
    };
    this.setupIntersectionObserver();
  }

  scrollToSection(sectionId: string) {
    const target = this.sectionsMap[sectionId]?.nativeElement;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }


  private setupIntersectionObserver() {
    const options = { root: null, threshold: 0.5 };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = Object.keys(this.sectionsMap).find(
            key => this.sectionsMap[key].nativeElement === entry.target
          );
          if (sectionId) {
            // AQUI ESTÁ A MUDANÇA PRINCIPAL:
            // Em vez de manipular o DOM, notificamos o serviço.
            this.navigationService.setActiveSection(sectionId);
          }
        }
      });
    }, options);

    Object.values(this.sectionsMap).forEach(section => {
      this.observer.observe(section.nativeElement);
    });
  }

  //* ===== Rotacionar imagem ao rolar a página ===== *//
  onScroll(event: any) {
    const scrollTop = event.detail.scrollTop;
    const maxScroll = 200;
    const rotation = Math.max(0, 10 - (scrollTop / maxScroll) * 10);

    const img = document.getElementById('profile-pic') as HTMLElement;
    if (img) {
      img.style.transform = `rotate(${rotation}deg)`;
    }
  }
  //* ===== Rotacionar imagem ao rolar a página ===== *//

  //* ===== Dados das experiencias ===== *//
  //? ~~~~~ Experiencias de trabalho ~~~~~ ?//
  jobExperiences = [
    {
      image: 'https://media.licdn.com/dms/image/v2/D4D0BAQHtN8HYxLRFTA/company-logo_100_100/B4DZkKyHLwHYAU-/0/1756822533358/gnoq_logo?e=1759968000&v=beta&t=tohRG2sf-jO-l56tmDHyaPG9N9BGDVFK_YzZ6FmUp9A',
      title: 'Desenvolvedor',
      company: 'GNOQ - Global Node of Quantum',
      period: 'Jan. 2024 - Presente',
      description: 'Desenvolvimento Fullstack Web',
    },
    {
      image: 'https://media.licdn.com/dms/image/v2/C4D0BAQGjrrYpq-wXCA/company-logo_100_100/company-logo_100_100/0/1652206042803/alphainfo_tecnologia_logo?e=1759968000&v=beta&t=81eInCV-iJI38zYoFzdtpYWMeD4YYAu2az60UB6SieM',
      title: 'Suporte Técnico',
      company: 'AlphaInfo Tecnologia',
      period: 'Ago. 2023 - Dez. 2024',
      description: 'Atendimento e suporte ao Cliente, Implantação de Sistema ERP, Treinamento de utilização da ferramenta, Teste e Análise de Banco de dados para identificação e resolução de problemas relacionados ao software',
    },
    {
      image: 'https://media.licdn.com/dms/image/v2/C4D0BAQGjrrYpq-wXCA/company-logo_100_100/company-logo_100_100/0/1652206042803/alphainfo_tecnologia_logo?e=1759968000&v=beta&t=81eInCV-iJI38zYoFzdtpYWMeD4YYAu2az60UB6SieM',
      title: 'Estágiario de Suporte Técnico',
      company: 'AlphaInfo Tecnologia',
      period: 'Mar. 2023 - Ago. 2023',
      description: 'Atendimento e suporte ao Cliente',
    },
    {
      image: 'https://media.licdn.com/dms/image/v2/C4D03AQGPZiPr5jxcHA/profile-displayphoto-shrink_100_100/profile-displayphoto-shrink_100_100/0/1623692750790?e=1759968000&v=beta&t=MOpDkymikFemxLSyY5ULLPQi13ShAXMsC3K3phRqKaE',
      title: 'Auxiliar Administrativo',
      company: 'Apeiron Automação Comércio e Indústria LTDA',
      period: 'Dez. 2021 - Jun. 2022',
      description: 'Contas a pagar e receber e Administração geral',
    },
  ]
  //? ~~~~~ Experiencias de trabalho ~~~~~ ?//

  //? ~~~~~ Experiencias escolares ~~~~~ ?//
  schoolExperiences = [
    //* UNA
    {
      image: 'https://media.licdn.com/dms/image/v2/C4D0BAQFx2XuglwyZEw/company-logo_200_200/company-logo_200_200/0/1633350538567?e=1759968000&v=beta&t=zKlK-6adoWeFchHEnnnE75AqFV-YVTtCYp9wnlq0P3Q',
      title: 'Bacharelado em Ciência da Computação',
      company: 'Centro Universitário Una',
      period: 'Jan. 2022 - Dez. 2025',
      description: 'Em andamento.',
    },
    //* SENAI
    {
      image: 'https://media.licdn.com/dms/image/v2/D4D0BAQEXQZMYuhyf3A/company-logo_200_200/B4DZfF0q9fGkAM-/0/1751370608886/senaisp_logo?e=1759968000&v=beta&t=2Td49rKEg_GLIWfAow62QBDqc0nQiqIS8KxywUg23Rc',
      title: 'Técnico em Eletrotécnica',
      company: 'Serviço Nacional de Aprendizagem Nacional (SENAI) ACR',
      period: 'Abr. 2019 - Dez. 2021',
      description: 'Concluído.',
    },
    {
      image: 'https://media.licdn.com/dms/image/v2/D4D0BAQE8YCeuxxfCNQ/company-logo_100_100/B4DZfF02bdGYAQ-/0/1751370655848/sesisp_logo?e=1759968000&v=beta&t=Sg_GXrIvcGR2f0OmLyywqPol5HFDUqSoD5JxXTQO-QE',
      title: 'Ensino Médio',
      company: 'SESI Alvimar Carneiro de Rezende',
      period: 'Fev. 2019 - Dez. 2021',
      description: 'Concluído.',
    },
    {
      image: '../../assets/images/experiences-images/Montessori.jpeg',
      title: 'Ensino Fundamental I e II',
      company: 'Instituto Maria Montessori',
      period: 'Fev. 2015 - Dez. 2017',
      description: 'Concluído.',
    },
  ]
  //? ~~~~~ Experiencias escolares ~~~~~ ?//
  //* ===== Dados das experiencias ===== *//

  //* ===== Dados dos cards dos projetos ===== *//
  projects = [
    {
      image: '../../assets/images/project-images/ducklingBot.jpeg',
      title: '🐣Duckling Bot',
      description: 'Um bot para servidores Discord, que mostra os jogos que estão gratuitos na Steam e Epic Games Store.',
      technologies: ['Node.js', 'Discord.js', 'JavaScript'],
      repoLink: 'https://github.com/vinimagod/promoDucklingBot'
    },
  ];
  //* ===== Dados dos cards dos projetos ===== *//
}
