"use client";

import { useEffect, useRef } from "react";

export function SmokeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Particle[] = [];
    let mouse = { x: -1000, y: -1000, vx: 0, vy: 0 };
    let w = 0;
    let h = 0;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      initParticles();
    };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;

      constructor() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.vx = (Math.random() - 0.5) * 1.0;
        this.vy = (Math.random() - 0.5) * 1.0;
        this.radius = Math.random() * 150 + 100; // large soft smoke puffs
      }

      update() {
        // Apply mouse interaction force
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 450 && (mouse.vx !== 0 || mouse.vy !== 0)) {
           const force = (450 - dist) / 450;
           
           // Push particles away (repulsion)
           this.vx -= (dx / dist) * force * 2.0;
           this.vy -= (dy / dist) * force * 2.0;
           
           // Swirl force to create fluid vortices (perpendicular vector)
           this.vx -= (dy / dist) * force * 1.5;
           this.vy += (dx / dist) * force * 1.5;
           
           // Follow cursor momentum (viscosity)
           this.vx += mouse.vx * force * 0.08;
           this.vy += mouse.vy * force * 0.08;
        }

        // Random turbulence for organic fluidity
        this.vx += (Math.random() - 0.5) * 0.06;
        this.vy += (Math.random() - 0.5) * 0.06;

        // Flow movement
        this.x += this.vx;
        this.y += this.vy;

        // Friction / drag (less friction = more fluid motion)
        this.vx *= 0.985;
        this.vy *= 0.985;

        // Soft screen boundaries to contain the smoke instead of wrapping around
        const pad = this.radius * 0.5;
        if (this.x < pad) {
           this.vx += 0.05;
        } else if (this.x > w - pad) {
           this.vx -= 0.05;
        }
        
        if (this.y < pad) {
           this.vy += 0.05;
        } else if (this.y > h - pad) {
           this.vy -= 0.05;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
        
        // Intensity increased by ~15%
        gradient.addColorStop(0, "rgba(214, 207, 199, 0.046)"); // Base was 0.04 -> 0.046
        gradient.addColorStop(0.5, "rgba(110, 95, 236, 0.018)"); // Base was 0.015 -> 0.018
        gradient.addColorStop(1, "rgba(11, 11, 15, 0)");
        
        ctx.fillStyle = gradient;
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const numParticles = Math.floor((w * h) / 13000); // slightly denser smoke
      for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle());
      }
    };

    let animationFrameId: number;
    
    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      
      // Make overlap additive to look like volumetric lighting/smoke
      ctx.globalCompositeOperation = "screen";
      
      particles.forEach((p) => {
        p.update();
      });
      
      // Draw in a separate loop for better cache performance
      particles.forEach((p) => {
         p.draw();
      });
      
      // Decay mouse velocity naturally
      mouse.vx *= 0.85;
      mouse.vy *= 0.85;

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resize);
    
    let lastMouse = { x: -1000, y: -1000 };
    window.addEventListener("mousemove", (e) => {
      mouse.vx = e.clientX - lastMouse.x;
      mouse.vy = e.clientY - lastMouse.y;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      lastMouse = { x: e.clientX, y: e.clientY };
    });

    // Touch support for mobile interaction
    window.addEventListener("touchmove", (e) => {
      if(e.touches.length > 0) {
        const touch = e.touches[0];
        mouse.vx = touch.clientX - lastMouse.x;
        mouse.vy = touch.clientY - lastMouse.y;
        mouse.x = touch.clientX;
        mouse.y = touch.clientY;
        lastMouse = { x: touch.clientX, y: touch.clientY };
      }
    }, { passive: true });

    resize();
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", () => {});
      window.removeEventListener("touchmove", () => {});
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-auto"
        style={{ filter: "blur(20px)" }} // Adds extra softness to the smoke
      />
    </div>
  );
}
