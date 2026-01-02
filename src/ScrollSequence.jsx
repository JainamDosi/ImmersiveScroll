import { useEffect, useRef } from "react";
import FooterCredits from "./FooterCredits";
import "./ScrollSequence.scss";

const ScrollSequence = () => {
    const canvasRef = useRef(null);
    const imagesRef = useRef([]);
    const frameCount = 351;
    const sectionCount = 6; // Total number of .section elements

    const currentFrame = (index) => {
        // Correcting padding to 4 and starting from 1 (frame_0001.webp)
        return `/frames/frame_${(index + 1).toString().padStart(4, "0")}.webp`;
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext("2d");

        let scrollPos = 0;

        // Preload and cache images
        const preloadImages = () => {
            for (let i = 0; i < frameCount; i++) {
                const img = new Image();
                img.src = currentFrame(i);
                imagesRef.current[i] = img;
            }
        };

        const updateCanvasSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            renderIndexedFrame(Math.floor(scrollPos * (frameCount - 1)));
        };

        const renderImage = (image) => {
            if (!image || !image.complete) return;
            const ratio = Math.max(canvas.width / image.width, canvas.height / image.height);
            const newWidth = image.width * ratio;
            const newHeight = image.height * ratio;
            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(image, (canvas.width - newWidth) / 2, (canvas.height - newHeight) / 2, newWidth, newHeight);
        };

        const renderIndexedFrame = (index) => {
            const img = imagesRef.current[index];
            if (img && img.complete) {
                renderImage(img);
            } else if (img) {
                img.onload = () => renderImage(img);
            }
        };

        const handleScroll = () => {
            const wrap = document.querySelector(".png__sequence");
            if (!wrap) return;

            const scrollTop = window.scrollY;
            const maxScroll = wrap.scrollHeight - window.innerHeight;
            scrollPos = Math.max(0, Math.min(1, scrollTop / maxScroll));

            // -- CONFIGURATION --
            // 1. Hero Range: 0.0 to 0.1 (Hero is visible, first section fades in after)
            // 2. Animation & Content Range: 0.0 to 0.9 (Animation plays, sections 0-4 appear)
            // 3. Final Section Range: 0.9 to 1.0 (Animation freezes at end, final section appears)

            const heroThreshold = 0.1;
            const finalSectionThreshold = 0.85;

            // -- FRAME ANIMATION LOGIC --
            // Animation runs from start (0) until the final section starts (0.9)
            // We clamp it so it finishes exactly when the final section is about to appear
            let animProgress = Math.min(1, scrollPos / finalSectionThreshold);
            const frameIndex = Math.min(frameCount - 1, Math.floor(animProgress * (frameCount - 1)));
            renderIndexedFrame(frameIndex);

            // -- SECTION VISIBILITY LOGIC --
            const sections = document.querySelectorAll(".section");
            const contentSectionsCount = sections.length - 1; // Exclude the final section

            let activeIndex = -1;

            if (scrollPos > finalSectionThreshold) {
                // Phase 3: Final Section
                activeIndex = sections.length - 1; // The last section
            } else if (scrollPos > heroThreshold) {
                // Phase 2: Content Sections (distribute remaining space among them)
                // Range to distribute: [heroThreshold, finalSectionThreshold]
                const contentRange = finalSectionThreshold - heroThreshold;
                const relativeScroll = (scrollPos - heroThreshold) / contentRange;

                // Map 0..1 to 0..(contentSectionsCount - 1)
                activeIndex = Math.floor(relativeScroll * contentSectionsCount);

                // Clamp to ensure we don't accidentally grab the final section or negative
                activeIndex = Math.max(0, Math.min(contentSectionsCount - 1, activeIndex));
            } else {
                // Phase 1: Hero (No sticky sections active)
                activeIndex = -1;
            }

            // Apply active class
            sections.forEach((s, i) => {
                if (i === activeIndex) {
                    s.classList.add("active");
                } else {
                    s.classList.remove("active");
                }
            });
        };

        preloadImages();
        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", updateCanvasSize);
        updateCanvasSize();

        // Initial call to set first section active and render first frame
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", updateCanvasSize);
        };
    }, []);

    return (
        <div className="png__sequence">
            <canvas ref={canvasRef} className="png__sequence__canvas" id="canvas" />

            <div className="png__sequence__content">
                <section className="hero">
                    <h1 className="hero__title">
                        <span>THE</span>
                        <span>JOURNEY</span>
                    </h1>
                    <p className="hero__subtitle">Experience the motion of life</p>
                    <div className="hero__scroll-hint">Scroll to begin</div>
                </section>

                <section className="section">
                    <div className="glass-card">
                        <span className="badge">Start</span>
                        <h1>Begin<br />Within</h1>
                        <p>The journey of a thousand miles starts with a single step. Embrace the stillness of the path.</p>
                        <div className="cta-line"></div>
                    </div>
                </section>

                <section className="section">
                    <div className="glass-card">
                        <span className="badge">Strive</span>
                        <h1>Beyond<br />Limits</h1>
                        <p>Push past the boundaries of what you thought possible. Your potential is an ocean without a shore.</p>
                        <div className="cta-line"></div>
                    </div>
                </section>

                <section className="section">
                    <div className="glass-card">
                        <span className="badge">Experience</span>
                        <h1>Steady<br />Flow</h1>
                        <p>Consistency is the secret of success. Let every scroll be a testament to your focus and drive.</p>
                        <div className="cta-line"></div>
                    </div>
                </section>

                <section className="section">
                    <div className="glass-card">
                        <span className="badge">Resilience</span>
                        <h1>Rise<br />Unstoppable</h1>
                        <p>Strength is not the absence of struggle, but the courage to continue when the weight of the world pulls back.</p>
                        <div className="cta-line"></div>
                    </div>
                </section>

                <section className="section">
                    <div className="glass-card">
                        <span className="badge">Vision</span>
                        <h1>Infinite<br />Horizon</h1>
                        <p>Look further than the eyes can see. The future belongs to those who believe in the beauty of their dreams.</p>
                        <div className="cta-line"></div>
                    </div>
                </section>


                <FooterCredits />
            </div>
        </div>
    );
};

export default ScrollSequence;
