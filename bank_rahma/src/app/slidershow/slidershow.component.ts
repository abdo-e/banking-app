import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-slidershow',
  templateUrl: './slidershow.component.html',
  styleUrls: ['./slidershow.component.css']
})
export class SlidershowComponent implements OnInit, OnDestroy {
  images = [
    { src: '../../assets/img/sah.png', alt: 'Future Rewards' },
    { src: '../../assets/img/2.png', alt: 'Global Access' },
    { src: '../../assets/img/aa.png', alt: 'Secure Portal' }
  ];
  currentIndex = 0;
  autoSlideInterval: any;
  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }

  startAutoSlide() {
    this.autoSlideInterval = setInterval(() => {
      this.nextSlide();
    }, 4000);
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevSlide() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  setSlide(index: number) {
    this.currentIndex = index;
  }
}