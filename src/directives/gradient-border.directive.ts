import { Directive, ElementRef, HostListener, Input, OnDestroy, Renderer2 } from '@angular/core';

export interface GradientConfiguration {
  delay?: number;
  colors?: string[];
  thickness?: string;
}

@Directive({
  selector: '[appGradientBorder]',
})
export class GradientBorderDirective implements OnDestroy {

  @Input('GradientConfiguration') config?: GradientConfiguration;

  private timerId: ReturnType<typeof setTimeout> | null = null;
  private readonly defaultColors: string[] = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#ff6b6b'];

  constructor(
    private elementRef: ElementRef,
    private renderer: Renderer2,
  ) {}

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.clearTimer();

    const delay: number = this.config?.delay ?? 1000;
    const colors: string[] = this.config?.colors?.length ? this.config.colors : this.defaultColors;
    const thickness: string = this.config?.thickness ?? '2px';

    this.timerId = setTimeout((): void => {
      const gradientColors: string = colors.join(', ');
      this.renderer.setStyle(this.elementRef.nativeElement, '--gradient-colors', gradientColors);
      this.renderer.setStyle(this.elementRef.nativeElement, '--gradient-thickness', thickness);
      this.renderer.addClass(this.elementRef.nativeElement, 'gradient-border-active');
    }, delay);
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.resetEffect();
  }

  ngOnDestroy(): void {
    this.resetEffect();
  }

  private clearTimer(): void {
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  private resetEffect(): void {
    this.clearTimer();
    this.renderer.removeClass(this.elementRef.nativeElement, 'gradient-border-active');
    this.renderer.removeStyle(this.elementRef.nativeElement, '--gradient-colors');
    this.renderer.removeStyle(this.elementRef.nativeElement, '--gradient-thickness');
  }

}
