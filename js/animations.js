// GSAP enhancements only. The site is fully usable if GSAP fails to load.
window.addEventListener('load', () => {
  if (!window.gsap || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const art = document.querySelector('.hero-art');
  if (!art) return;
  gsap.from('.hero-art', { opacity: 0, scale: 1.06, duration: 2, ease: 'power2.out' });
  gsap.from('.hero-copy > *', { y: 28, opacity: 0, duration: 1.2, stagger: .15, ease: 'power3.out', delay: .2 });
  gsap.from('.features', { y: 60, opacity: 0, duration: 1.2, delay: .8, ease: 'power3.out' });
  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to('.hero-art', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', scrub: true } });
    gsap.to('.rings', { y: -80, ease: 'none', scrollTrigger: { trigger: '.experience', scrub: true } });



    // OUR STORY IMAGE REVEAL
    const storyImage = document.querySelector('.story-img img');

    if (storyImage) {
      gsap.from(storyImage, {
        opacity: 0,
        y: 45,
        scale: 1.04,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.story-img',
          start: 'top 80%',
          once: true
        }
      });
    }




    // OUR STORY - SCROLL FALLING RING
    const story = document.querySelector('.story');
    const ring = document.querySelector('.story-ring');

    if (story && ring) {

      const ringMedia = gsap.matchMedia();

      ringMedia.add('(min-width: 1025px)', () => {

        gsap.set(ring, {
          opacity: 1,
          y: () => -window.innerHeight * 0.55,
          rotation: 0,
          rotationX: 0,
          rotationY: 0,
          transformOrigin: '50% 50%'
        });

        gsap.to(ring, {
          y: () => story.offsetHeight * 0.65,
          opacity: 0,
          ease: 'none',

          scrollTrigger: {
            trigger: story,
            start: 'top 75%',
            end: 'bottom top',
            scrub: 1,
            invalidateOnRefresh: true
          }
        });

      });

    }

  }
});


// AURELIA - GOLD DUST PARTICLES
(() => {
    const canvas = document.querySelector('.story-particles');
    const story = document.querySelector('.story');

    if (!canvas || !story) return;

    const ctx = canvas.getContext('2d');

    let particles = [];
    let width = 0;
    let height = 0;
    let animationFrame;
    let isVisible = false;

    const particleCount = 65;

    function resizeCanvas() {
        const rect = story.getBoundingClientRect();

        width = rect.width;
        height = rect.height;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        particles = Array.from({ length: particleCount }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 1.8 + 0.5,
            speed: Math.random() * 0.45 + 0.15,
            opacity: Math.random() * 0.65 + 0.2,
            phase: Math.random() * Math.PI * 2,
            drift: Math.random() * 0.35 - 0.175
        }));
    }

    function drawParticles() {
        if (!isVisible) return;

        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            p.y -= p.speed;
            p.x += Math.sin(p.phase) * p.drift;
            p.phase += 0.012;

            if (p.y < -5) {
                p.y = height + 5;
                p.x = Math.random() * width;
            }

            const glow = 0.5 + Math.sin(p.phase * 2) * 0.5;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

            ctx.fillStyle = `rgba(212, 175, 55, ${p.opacity * glow})`;
            ctx.shadowBlur = 8;
            ctx.shadowColor = '#d4af37';
            ctx.fill();
            ctx.shadowBlur = 0;
        });

        animationFrame = requestAnimationFrame(drawParticles);
    }

    function startAnimation() {
        if (isVisible) return;
        isVisible = true;
        drawParticles();
    }

    function stopAnimation() {
        isVisible = false;
        cancelAnimationFrame(animationFrame);
    }

    resizeCanvas();

    const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            startAnimation();
        } else {
            stopAnimation();
        }
    }, {
        threshold: 0
    });

    observer.observe(story);

    window.addEventListener('resize', resizeCanvas);
})();