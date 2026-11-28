import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { usePreset } from '@primeuix/themes';
import { Preset } from '@primeuix/themes/types';
import Aura from '@primeuix/themes/aura';
import Lara from '@primeuix/themes/lara';
import Nora from '@primeuix/themes/nora';

export type ThemeName = 'Aura' | 'Lara' | 'Nora';

@Injectable({
  providedIn: 'root',
})

export class ThemeService {

  private readonly THEME_STORAGE_KEY: string = 'app-theme';
  private readonly DARK_MODE_STORAGE_KEY: string = 'app-dark-mode';

  private readonly presets: Record<ThemeName, Preset> = {
    Aura: Aura,
    Lara: Lara,
    Nora: Nora,
  };

  private themeSubject: BehaviorSubject<ThemeName> = new BehaviorSubject<ThemeName>(
    this.getInitialTheme()
  );
  private isDarkSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(
    this.getInitialDarkMode()
  );

  theme$: Observable<ThemeName> = this.themeSubject.asObservable();
  isDark$: Observable<boolean> = this.isDarkSubject.asObservable();

  constructor() {
    this.applyTheme(this.themeSubject.value);
    this.applyDarkMode(this.isDarkSubject.value);
  }

  setTheme(theme: ThemeName): void {
    this.themeSubject.next(theme);
    localStorage.setItem(this.THEME_STORAGE_KEY, theme);
    this.applyTheme(theme);
  }

  setDarkMode(isDark: boolean): void {
    this.isDarkSubject.next(isDark);
    localStorage.setItem(this.DARK_MODE_STORAGE_KEY, JSON.stringify(isDark));
    this.applyDarkMode(isDark);
  }

  private getInitialTheme(): ThemeName {
    const savedTheme: string | null = localStorage.getItem(this.THEME_STORAGE_KEY);
    if (savedTheme === 'Aura' || savedTheme === 'Lara' || savedTheme === 'Nora') {
      return savedTheme;
    }
    return 'Aura';
  }

  private getInitialDarkMode(): boolean {
    const savedMode: string | null = localStorage.getItem(this.DARK_MODE_STORAGE_KEY);
    return savedMode === 'true';
  }

  private applyTheme(theme: ThemeName): void {
    usePreset(this.presets[theme]);
  }

  private applyDarkMode(isDark: boolean): void {
    document.documentElement.classList.toggle('app-dark', isDark);
  }

}
