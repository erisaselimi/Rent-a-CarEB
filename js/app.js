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

    // VALIDIMI I FORMULARËVE
    document.querySelectorAll('form[data-demo-form]').forEach(form => {

        form.addEventListener('submit', event => {

            event.preventDefault();

            if (!form.reportValidity()) return;

            const notice = form.querySelector('.notice');

            if (notice) {

                notice.textContent = 'Formulari u kontrollua me sukses (demonstrim i Fazës 1).';

                notice.classList.add('show');

            }

        });

    });

});