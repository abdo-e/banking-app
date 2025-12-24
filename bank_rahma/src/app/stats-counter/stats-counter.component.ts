import { Component, Input, OnInit, ElementRef, ViewChild, OnDestroy } from '@angular/core';

@Component({
    selector: 'app-stats-counter',
    templateUrl: './stats-counter.component.html',
    styleUrls: ['./stats-counter.component.css']
})
export class StatsCounterComponent implements OnInit, OnDestroy {
    @Input() endValue: number = 0;
    @Input() suffix: string = '';
    @Input() prefix: string = '';
    @Input() label: string = '';
    @Input() duration: number = 2000;
    @Input() icon: string = '📊';

    @ViewChild('counter') counterRef!: ElementRef;

    currentValue: number = 0;
    displayValue: string = '0';
    hasAnimated: boolean = false;
    private observer!: IntersectionObserver;

    ngOnInit(): void {
        this.setupIntersectionObserver();
    }

    private setupIntersectionObserver(): void {
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.hasAnimated) {
                    this.animateCount();
                    this.hasAnimated = true;
                }
            });
        }, options);
    }

    ngAfterViewInit(): void {
        if (this.counterRef) {
            this.observer.observe(this.counterRef.nativeElement);
        }
    }

    private animateCount(): void {
        const startTime = Date.now();
        const startValue = 0;

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / this.duration, 1);

            // Easing function (ease-out-cubic)
            const easeProgress = 1 - Math.pow(1 - progress, 3);

            this.currentValue = Math.floor(startValue + (this.endValue - startValue) * easeProgress);
            this.displayValue = this.formatNumber(this.currentValue);

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                this.displayValue = this.formatNumber(this.endValue);
            }
        };

        requestAnimationFrame(animate);
    }

    private formatNumber(num: number): string {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }

    ngOnDestroy(): void {
        if (this.observer) {
            this.observer.disconnect();
        }
    }
}
