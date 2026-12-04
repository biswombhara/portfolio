import React, { useEffect, useRef } from 'react';

export default function BackgroundEffect({ theme }) {
  const canvasRef = useRef(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle count: scaled for mobile vs desktop performance
    const isMobile = width < 768;
    const particleCount = isMobile ? 28 : 58;
    const connectionDistance = isMobile ? 95 : 135;
    const mouseDistance = 160;

    // Mouse coordinates (default off-screen)
    const mouse = { x: -1000, y: -1000, isActive: false };

    // Colors matching current theme
    const colors = isDark
      ? {
          particle: 'rgba(96, 165, 250, ',      // bright azure
          particleAccent: 'rgba(56, 189, 248, ',// cyan
          line: 'rgba(96, 165, 250, ',
          mouseLine: 'rgba(147, 197, 253, ',
          meteor: 'rgba(191, 219, 254, '
        }
      : {
          particle: 'rgba(37, 99, 235, ',       // rich cobalt
          particleAccent: 'rgba(14, 165, 233, ',// sky blue
          line: 'rgba(37, 99, 235, ',
          mouseLine: 'rgba(29, 78, 216, ',
          meteor: 'rgba(59, 130, 246, '
        };

    // Create particles
    const particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.75,
        vy: (Math.random() - 0.5) * 0.75,
        radius: Math.random() * 2 + 1.2,
        isAccent: Math.random() > 0.7,
        pulseSpeed: Math.random() * 0.03 + 0.015,
        pulseOffset: Math.random() * Math.PI * 2
      });
    }

    // Occasional shooting star (meteor)
    let meteor = null;
    let lastMeteorTime = Date.now();

    const spawnMeteor = () => {
      const startX = Math.random() * width * 0.8 + width * 0.2;
      const startY = Math.random() * (height * 0.4);
      meteor = {
        x: startX,
        y: startY,
        length: Math.random() * 80 + 70,
        speed: Math.random() * 9 + 8,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2, // ~45 degrees diagonal
        opacity: 1
      };
    };

    // Handle Resize
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    // Handle Mouse
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.isActive = true;
    };

    const handleMouseLeave = () => {
      mouse.isActive = false;
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    // Animation Loop
    let time = 0;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.02;

      // 1. Update and Draw Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Wrap boundaries smoothly
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        // Interactive mouse gentle push / react
        if (mouse.isActive) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouseDistance && dist > 0) {
            const force = (mouseDistance - dist) / mouseDistance;
            p.x += (dx / dist) * force * 1.5;
            p.y += (dy / dist) * force * 1.5;
          }
        }

        // Breathing opacity
        const alpha = 0.5 + 0.35 * Math.sin(time * p.pulseSpeed * 60 + p.pulseOffset);
        const colorPrefix = p.isAccent ? colors.particleAccent : colors.particle;

        // Draw particle node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${colorPrefix}${alpha.toFixed(2)})`;
        ctx.shadowColor = `${colorPrefix}0.6)`;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }

      // 2. Draw Interconnecting Constellation Lines
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            const lineAlpha = (1 - dist / connectionDistance) * (isDark ? 0.28 : 0.22);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `${colors.line}${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Connect to Mouse Cursor
        if (mouse.isActive) {
          const mdx = p1.x - mouse.x;
          const mdy = p1.y - mouse.y;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);

          if (mDist < mouseDistance) {
            const mouseLineAlpha = (1 - mDist / mouseDistance) * (isDark ? 0.45 : 0.35);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `${colors.mouseLine}${mouseLineAlpha.toFixed(3)})`;
            ctx.lineWidth = 1.25;
            ctx.stroke();
          }
        }
      }

      // 3. Periodic Shooting Star (Meteor)
      const now = Date.now();
      if (!meteor && now - lastMeteorTime > 4500) {
        spawnMeteor();
        lastMeteorTime = now;
      }

      if (meteor) {
        meteor.x -= Math.cos(meteor.angle) * meteor.speed;
        meteor.y += Math.sin(meteor.angle) * meteor.speed;
        meteor.opacity -= 0.018;

        if (meteor.opacity > 0) {
          const tailX = meteor.x + Math.cos(meteor.angle) * meteor.length;
          const tailY = meteor.y - Math.sin(meteor.angle) * meteor.length;

          const grad = ctx.createLinearGradient(tailX, tailY, meteor.x, meteor.y);
          grad.addColorStop(0, `${colors.meteor}0)`);
          grad.addColorStop(1, `${colors.meteor}${meteor.opacity.toFixed(2)})`);

          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(meteor.x, meteor.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.shadowColor = `${colors.meteor}0.8)`;
          ctx.shadowBlur = 10;
          ctx.stroke();
          ctx.shadowBlur = 0;
        } else {
          meteor = null;
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      animate();
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDark]);

  return (
    <div className="ambient-background" aria-hidden="true">
      {/* 1. Subtle Dot Grid Matrix */}
      <div className="ambient-grid-pattern" />

      {/* 2. Interactive Constellation Canvas & Shooting Stars */}
      <canvas
        ref={canvasRef}
        className="ambient-constellation-canvas"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 1
        }}
      />
    </div>
  );
}
