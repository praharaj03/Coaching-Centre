'use client';

import { useEffect } from 'react';

export default function StudentsCarousel() {
  useEffect(() => {
    let currentSlide = 0;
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
    
    // Initialize
    updateCarousel();
    
    // Add click listeners to dots
    document.addEventListener('click', handleDotClick);
    
    return () => {
      document.removeEventListener('click', handleDotClick);
    };
  }, []);
  
  return null;
}