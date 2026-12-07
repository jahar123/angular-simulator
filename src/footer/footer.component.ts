import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faTelegram, faVk, faPinterest, faSkype } from '@fortawesome/free-brands-svg-icons';


@Component({
  selector: 'app-footer',
  imports: [FontAwesomeModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})

export class FooterComponent {

  telegramIcon: IconDefinition = faTelegram;
  vkIcon: IconDefinition = faVk;
  pinterestIcon: IconDefinition = faPinterest;
  skypeIcon: IconDefinition = faSkype;

  servicesList: { id: number; text: string; link: string }[] = [
    { id: 1, text: 'Прогулки в горы летом', link: '#' },
    { id: 2, text: 'Зимние походы в горы', link: '#' },
    { id: 3, text: 'Посещение храмов в горах', link: '#' },
    { id: 4, text: 'Экстремальные виды туризма', link: '#' },
    { id: 5, text: 'Походы в джунглях Амазонки', link: '#' },
    { id: 6, text: 'Поездка в Африку', link: '#' }
  ];

  articlesList: { id: number; text: string; link: string }[] = [
    { id: 1, text: 'Как собрать в долгий поход?', link: '#' },
    { id: 2, text: 'Жизненно важные предметы для похода', link: '#' },
    { id: 3, text: 'Медицинская страховка, гарантия безопасности', link: '#' },
    { id: 4, text: 'Если вы врач - загляните сюда', link: '#' }
  ];

}
