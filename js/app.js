document.addEventListener('DOMContentLoaded', () => {

    // SLIDER I BALLINËS
    const slides = [...document.querySelectorAll('.slide')];
    const dots = [...document.querySelectorAll('.dot')];

    if (slides.length) {

        let current = 0;

        const show = (index) => {

            current = (index + slides.length) % slides.length;

            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === current);
            });

            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === current);
            });

        };

        document.querySelector('[data-prev]')?.addEventListener('click', () => {
            show(current - 1);
        });

        document.querySelector('[data-next]')?.addEventListener('click', () => {
            show(current + 1);
        });

        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                show(i);
            });
        });

    }
    