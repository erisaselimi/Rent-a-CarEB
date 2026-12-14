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

    // SHFAQJA DHE FSHEHJA E FJALËKALIMIT
    document.querySelectorAll('[data-toggle-password]').forEach(button => {

        button.addEventListener('click', () => {

            const input = document.getElementById(button.dataset.togglePassword);

            if (!input) return;

            input.type = input.type === 'password' ? 'text' : 'password';

            button.textContent = input.type === 'password' ? 'Shfaq' : 'Fsheh';

        });

    });

    