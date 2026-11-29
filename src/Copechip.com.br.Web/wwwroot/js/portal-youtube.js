(() => {
    const deck = document.querySelector('.video-deck');
    if (!deck) return;

    const slides = [...deck.querySelectorAll('.video-slide')];
    const dots = [...deck.querySelectorAll('.video-indicators button')];
    const controls = deck.querySelector('.video-controls');
    const rotation = deck.querySelector('.video-rotation');
    const announcement = deck.querySelector('.video-announcement');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let current = 0;
    let rotating = !motion.matches;
    let inView = false;
    let timer;

    function scheduleRotation() {
        clearTimeout(timer);
        rotation.textContent = rotating ? 'Pausar rotação' : 'Retomar rotação';
        if (rotating && inView && !document.hidden) {
            timer = setTimeout(() => select(current + 1, false), 8000);
        }
    }

    function closePlayer() {
        const screen = slides[current].querySelector('.video-screen');
        screen.querySelector('iframe')?.remove();
        screen.querySelector('a').hidden = false;
    }

    function select(index, announce = true) {
        closePlayer();
        current = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => {
            slide.hidden = i !== current;
            dots[i].setAttribute('aria-current', String(i === current));
        });
        if (announce) {
            announcement.textContent = slides[current].getAttribute('aria-label') + '. ' +
                slides[current].querySelector('h3').textContent;
        }
        scheduleRotation();
    }

    slides.forEach(slide => {
        const poster = slide.querySelector('.video-poster');
        poster.addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            rotating = false;
            scheduleRotation();
            const url = new URL('https://www.youtube-nocookie.com/embed/' + slide.dataset.video);
            url.searchParams.set('autoplay', '1');
            url.searchParams.set('playsinline', '1');
            if (slide.dataset.start !== '0') url.searchParams.set('start', slide.dataset.start);
            const player = document.createElement('iframe');
            player.title = slide.querySelector('h3').textContent;
            player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
            player.allowFullscreen = true;
            player.referrerPolicy = 'strict-origin-when-cross-origin';
            player.src = url.href;
            poster.hidden = true;
            poster.after(player);
            player.focus({ preventScroll: true });
        });
    });
    rotation.addEventListener('click', () => {
        rotating = !rotating;
        if (rotating) closePlayer();
        scheduleRotation();
    });
    dots.forEach((dot, i) => dot.addEventListener('click', () => select(i)));
    controls.querySelectorAll('[data-step]').forEach(button => {
        button.addEventListener('click', () => select(current + Number(button.dataset.step)));
    });
    deck.addEventListener('focusin', event => {
        if (event.target !== rotation && event.target.matches(':focus-visible')) {
            rotating = false;
            scheduleRotation();
        }
    });
    motion.addEventListener('change', () => {
        if (motion.matches) {
            rotating = false;
            scheduleRotation();
        }
    });
    document.addEventListener('visibilitychange', scheduleRotation);
    new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        scheduleRotation();
    }, { threshold: 0.25 }).observe(deck);
    controls.hidden = false;
    select(0, false);
})();
