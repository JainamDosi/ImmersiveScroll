import React, { useEffect, useRef } from 'react';

const FooterCredits = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let width, height;
        let animationFrameId;

        // Configuration
        const particles = [];
        const particleCount = 7; // Low count for minimalist look

        // Colors for the orbs (subtle purples/indigos/cyans to match dark mystery)
        const colors = [
            'rgba(100, 20, 255, 0.5)',  // Increased opacity
            'rgba(20, 255, 200, 0.6)',
            'rgba(255, 50, 150, 0.4)',
            'rgba(50, 100, 255, 0.24)'
        ];

        const initParticles = () => {
            particles.length = 0;
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.5, // Slow movement
                    vy: (Math.random() - 0.5) * 0.5,
                    radius: Math.random() * 200 + 150, // Large blobs
                    color: colors[Math.floor(Math.random() * colors.length)]
                });
            }
        };

        const resize = () => {
            width = canvas.width = canvas.parentElement.offsetWidth;
            height = canvas.height = canvas.parentElement.offsetHeight;
            initParticles();
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            // Update and draw particles
            particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;

                // Bounce off edges
                if (p.x < -p.radius) p.vx = Math.abs(p.vx);
                if (p.x > width + p.radius) p.vx = -Math.abs(p.vx);
                if (p.y < -p.radius) p.vy = Math.abs(p.vy);
                if (p.y > height + p.radius) p.vy = -Math.abs(p.vy);

                // Draw gradient blob
                const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
                gradient.addColorStop(0, p.color);
                gradient.addColorStop(1, 'rgba(0,0,0,0)');

                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        resize();
        window.addEventListener('resize', resize);
        animate();

        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <section className="section final-section" style={{ overflow: 'hidden' }}>
            <canvas
                ref={canvasRef}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none',
                    zIndex: 0
                }}
            />
            <div
                className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[2rem] p-16 shadow-2xl flex flex-col items-center text-center hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] w-[90%] max-w-3xl"
                style={{ zIndex: 2, position: 'relative' }}
            >
                <h1 className="text-4xl md:text-6xl font-[200] mb-8 tracking-tight">Crafted by <br /><strong className="font-normal">Jainam_CODE</strong></h1>
                <div className="flex gap-8 text-2xl text-white/50">
                    <a href="https://github.com/JainamDosi" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:-translate-y-1 transition-all"><i className="fab fa-github"></i></a>
                    <a href="https://x.com/CodeJ31969" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:-translate-y-1 transition-all"><i className="fab fa-x-twitter"></i></a>
                </div>
            </div>
        </section>
    );
};

export default FooterCredits;
