// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger?.addEventListener('click', () => {
    const isHidden = mobileMenu.hasAttribute('hidden');
    if (isHidden) { mobileMenu.removeAttribute('hidden'); }
    else { mobileMenu.setAttribute('hidden', ''); }
});

// Count-up stats when visible
const counters = document.querySelectorAll('.num[data-count]');
const easeOutQuad = t => t * (2 - t);
const animateCount = (el, to) => {
    const start = performance.now();
    const duration = 1200 + Math.random() * 800;
    const from = 0;
    const step = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const v = Math.floor(from + (to - from) * easeOutQuad(p));
        el.textContent = v.toLocaleString();
        if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
};
const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            const el = e.target; io.unobserve(el);
            animateCount(el, parseInt(el.dataset.count, 10));
        }
    })
}, { threshold: .4 });
counters.forEach(c => io.observe(c));
