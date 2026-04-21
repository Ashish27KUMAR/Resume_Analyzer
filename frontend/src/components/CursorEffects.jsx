import React, { useEffect, useRef } from 'react';

const CursorEffects = () => {
  const canvasRef = useRef(null);
  const gripRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    let particles = [];
    let mouse = { x: width / 2, y: height / 2 };

    const colors = ['#fde047', '#38bdf8', '#f472b6', '#a78bfa', '#ffffff'];

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    let lastTime = 0;
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      
      const now = Date.now();
      // Throttle star generation slightly to avoid overcrowding
      if (now - lastTime > 20) {
         particles.push(createParticle(mouse.x, mouse.y, 'trail'));
         lastTime = now;
      }
    };

    let currentHoverTarget = null;

    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, .tab-btn');
      
      // Only fire if we are entering a NEW valid target
      if (target && target !== currentHoverTarget) {
        currentHoverTarget = target;
        
        // Create smaller, simpler celebratory blast on hover
        const rect = target.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        for (let i = 0; i < 15; i++) { // Reduced count from 30
          particles.push(createParticle(centerX, centerY, 'blast'));
        }
      } else if (!target) {
        // We moved off a target entirely
        currentHoverTarget = null;
      }
    };

    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      const scrollPercent = window.scrollY / maxScroll;
      
      const distance = Math.abs(scrollPercent - 0.5);
      let mag = 1;
      // Triggers magnification when it reaches the center 20% of the screen
      if (distance < 0.2) {
         // Closer to 0.5 = bigger mag. Max mag is 1.8x original
         mag = 1 + (0.2 - distance) * 4; 
      }
      document.documentElement.style.setProperty('--scroll-mag', mag);

      if (gripRef.current) {
        const offset = (scrollPercent - 0.5) * 38;
        gripRef.current.style.top = `calc(50% + ${offset}px)`;
      }
    };

    setTimeout(handleScroll, 100);

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('scroll', handleScroll);

    function createParticle(x, y, type) {
      const angle = Math.random() * Math.PI * 2;
      const speed = type === 'blast' 
         ? Math.random() * 2 + 0.5  // Reduced explosive burst speed for smaller radius
         : Math.random() * 0.5;     // Slow drift for trailing stars
         
      return {
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: type === 'blast' ? Math.random() * 2 + 1.5 : Math.random() * 4 + 2,
        life: 1,
        decay: type === 'blast' ? Math.random() * 0.03 + 0.02 : Math.random() * 0.03 + 0.02,
        type,
        color: type === 'blast' ? colors[Math.floor(Math.random() * colors.length)] : '#818cf8', // Trail is soft purple/blue
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2
      };
    }

    // Function to draw a 5-pointed star
    function drawStar(ctx, x, y, radius, rotation) {
      ctx.save();
      ctx.beginPath();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      for (let i = 0; i < 5; i++) {
        ctx.lineTo(0, -radius);
        ctx.rotate(Math.PI / 5);
        ctx.lineTo(0, -(radius * 0.4));
        ctx.rotate(Math.PI / 5);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    let animationId;
    function animate() {
      // Create a slight trailing fade effect on canvas
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        let p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        
        // Add minimal gravity to blast particles
        if (p.type === 'blast') {
           p.vy += 0.05; // Reduced gravity to keep it contained
        }

        p.life -= p.decay;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        
        if (p.type === 'trail') {
          // Add glowing effect to stars
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color;
          drawStar(ctx, p.x, p.y, p.size, p.rotation);
          ctx.shadowBlur = 0;
        } else {
          // Circular particle for blast
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      
      ctx.globalAlpha = 1;

      animationId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const handleGripPointerDown = (e) => {
    e.preventDefault();
    const startY = e.clientY;
    const startScrollY = window.scrollY;
    
    // Using simple document vs window ratio allows the delta thumb drag distance
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const screenTravelRange = 38; // Restricted ~0.5cm up and down travel mapping
    // Map pixels of mouse travel to pixels of scroll delta
    const ratio = maxScroll / screenTravelRange;

    const onPointerMove = (moveEvent) => {
      const deltaY = moveEvent.clientY - startY;
      window.scrollTo({
        top: startScrollY + (deltaY * ratio),
        behavior: 'auto'
      });
    };

    const onPointerUp = () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  return (
    <>
      <canvas 
        ref={canvasRef} 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 9998
        }}
      />
      <div 
        className="floating-grip" 
        ref={gripRef}
        onPointerDown={handleGripPointerDown}
      >
         <div className="grip-line large"></div>
         <div className="grip-line small"></div>
         <div className="grip-line large"></div>
         <div className="grip-line small"></div>
      </div>
    </>
  );
};

export default CursorEffects;
