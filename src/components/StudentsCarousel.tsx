'use client';

import { useEffect } from 'react';

export default function StudentsCarousel() {
  useEffect(() => {
    let currentSlide = 0;
    let startX = 0;
    let isDragging = false;
    const totalSlides = 3;
    
    const updateCarousel = () => {
      const carousel = document.getElementById('students-carousel');
      const dots = document.querySelectorAll('.carousel-dot');
      
      if (carousel && dots.length > 0) {
        carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        dots.forEach((dot, index) => {
          if (index === currentSlide) {
            dot.classList.add('active');
          } else {
            dot.classList.remove('active');
          }
        });
      }
    };
    
    const handleDotClick = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.classList.contains('carousel-dot')) {
        const slideValue = target.getAttribute('data-slide');
        currentSlide = parseInt(slideValue || '0', 10);
        updateCarousel();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      isDragging = true;
      e.preventDefault();
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!isDragging) return;
      
      const endX = e.changedTouches[0].clientX;
      const diffX = startX - endX;
      
      if (Math.abs(diffX) > 30) {
        if (diffX > 0 && currentSlide < totalSlides - 1) {
          currentSlide++;
        } else if (diffX < 0 && currentSlide > 0) {
          currentSlide--;
        }
        updateCarousel();
      }
      
      isDragging = false;
    };
    
    const carousel = document.getElementById('students-carousel');
    
    updateCarousel();
    
    document.addEventListener('click', handleDotClick);
    if (carousel) {
      carousel.addEventListener('touchstart', handleTouchStart, { passive: false });
      carousel.addEventListener('touchend', handleTouchEnd, { passive: false });
    }
    
    return () => {
      document.removeEventListener('click', handleDotClick);
      if (carousel) {
        carousel.removeEventListener('touchstart', handleTouchStart);
        carousel.removeEventListener('touchend', handleTouchEnd);
      }
    };
  }, []);
  
  return null;
}