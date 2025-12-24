import { Component, Input, HostListener, ElementRef } from '@angular/core';

@Component({
    selector: 'app-feature-card',
    templateUrl: './feature-card.component.html',
    styleUrls: ['./feature-card.component.css']
})
export class FeatureCardComponent {
    @Input() icon: string = '💳';
    @Input() title: string = 'Feature Title';
    @Input() description: string = 'Feature description goes here';
    @Input() gradient: 'cyan' | 'purple' | 'pink' = 'cyan';

    rotateX = 0;
    rotateY = 0;
    glowX = 50;
    glowY = 50;

    constructor(private el: ElementRef) { }

    onMouseMove(event: MouseEvent): void {
        const rect = this.el.nativeElement.querySelector('.card').getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        this.rotateX = (y - centerY) / 10;
        this.rotateY = (centerX - x) / 10;

        this.glowX = (x / rect.width) * 100;
        this.glowY = (y / rect.height) * 100;
    }

    onMouseLeave(): void {
        this.rotateX = 0;
        this.rotateY = 0;
        this.glowX = 50;
        this.glowY = 50;
    }

    getGradientClass(): string {
        switch (this.gradient) {
            case 'cyan': return 'from-cyber-cyan/20 to-cosmic-blue/10';
            case 'purple': return 'from-cyber-purple/20 to-neon-pink/10';
            case 'pink': return 'from-neon-pink/20 to-cyber-purple/10';
            default: return 'from-cyber-cyan/20 to-cosmic-blue/10';
        }
    }

    getBorderColor(): string {
        switch (this.gradient) {
            case 'cyan': return 'rgba(0, 245, 255, 0.3)';
            case 'purple': return 'rgba(191, 0, 255, 0.3)';
            case 'pink': return 'rgba(255, 0, 170, 0.3)';
            default: return 'rgba(0, 245, 255, 0.3)';
        }
    }

    getIconGlow(): string {
        switch (this.gradient) {
            case 'cyan': return 'drop-shadow(0 0 20px rgba(0, 245, 255, 0.5))';
            case 'purple': return 'drop-shadow(0 0 20px rgba(191, 0, 255, 0.5))';
            case 'pink': return 'drop-shadow(0 0 20px rgba(255, 0, 170, 0.5))';
            default: return 'drop-shadow(0 0 20px rgba(0, 245, 255, 0.5))';
        }
    }
}
