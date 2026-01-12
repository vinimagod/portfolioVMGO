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
      image: '../../assets/images/experiences-images/gnoq_logo.jpg',
      title: 'Desenvolvedor',
      company: 'GNOQ - Global Node of Quantum',
      period: 'Jan. 2024 - Presente',
      description: 'Desenvolvimento Fullstack Web',
    },
    {
      image: '../../assets/images/experiences-images/alphainfo_logo.jpg',
      title: 'Suporte Técnico',
      company: 'AlphaInfo Tecnologia',
      period: 'Ago. 2023 - Dez. 2024',
      description: 'Atendimento e suporte ao Cliente, Implantação de Sistema ERP, Treinamento de utilização da ferramenta, Teste e Análise de Banco de dados para identificação e resolução de problemas relacionados ao software',
    },
    {
      image: '../../assets/images/experiences-images/alphainfo_logo.jpg',
      title: 'Estágiario de Suporte Técnico',
      company: 'AlphaInfo Tecnologia',
      period: 'Mar. 2023 - Ago. 2023',
      description: 'Atendimento e suporte ao Cliente',
    },
    {
      image: '../../assets/images/experiences-images/PSA_logo.jpg',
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
      image: '../../assets/images/experiences-images/una_logo.jpg',
      title: 'Bacharelado em Ciência da Computação',
      company: 'Centro Universitário Una',
      period: 'Jan. 2022 - Dez. 2025',
      description: 'Concluído',
    },
    //* SENAI
    {
      image: '../../assets/images/experiences-images/senai_logo.jpg',
      title: 'Técnico em Eletrotécnica',
      company: 'Serviço Nacional de Aprendizagem Nacional (SENAI) ACR',
      period: 'Abr. 2019 - Dez. 2021',
      description: 'Concluído.',
    },
    {
      image: '../../assets/images/experiences-images/sesi_logo.jpg',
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
