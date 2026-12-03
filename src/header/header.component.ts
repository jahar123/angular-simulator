import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../app/toast.service';
import { MessageType } from '../enums/MessageType';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { INavItem } from '../interfaces/INavItem';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faSpinner, faMountain, faSun, faMoon } from '@fortawesome/free-solid-svg-icons';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ThemeName, ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-header',
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    RouterLinkActive,
    FontAwesomeModule,
    ToggleSwitchModule,
    SelectButtonModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {

  toastService: ToastService = inject(ToastService);
  themeService: ThemeService = inject(ThemeService);
  private cdr: ChangeDetectorRef = inject(ChangeDetectorRef);
  spinnerIcon: IconDefinition = faSpinner;
  logoIcon: IconDefinition = faMountain;
  sunIcon: IconDefinition = faSun;
  moonIcon: IconDefinition = faMoon;
  companyTitle: string = 'РУМТИБЕТ';
  isLoading: boolean = true;
  activeMode: string = 'date';
  currentDate: string = '';
  clickerCount: number = 0;
  messageType: typeof MessageType = MessageType;
  themes: ThemeName[] = ['Aura', 'Lara', 'Nora'];

  navItems: INavItem[] = [
    { title: 'Главная', link: '' },
    { title: 'Пользователи', link: 'users' }
  ];

  constructor() {
    setInterval(() => {
      this.currentDate = new Date().toLocaleString();
      this.cdr.detectChanges();
    }, 1000);
    setTimeout(() => {
      this.isLoading = false;
      this.cdr.detectChanges();
    }, 1500);
  }

  onDarkModeChange(isDark: boolean): void {
    this.themeService.setDarkMode(isDark);
  }

  onThemeChange(theme: ThemeName): void {
    if (theme) {
      this.themeService.setTheme(theme);
    }
  }

}
