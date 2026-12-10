(function() {
    const images = Array.from(document.querySelectorAll('.gallery-image'));
    const lightbox = document.getElementById('lightbox');
    const lbImage = document.getElementById('lbImage');
    const lbCaption = document.getElementById('lbCaption');
    const lbClose = document.getElementById('lbClose');
    const lbPrev = document.getElementById('lbPrev');
    const lbNext = document.getElementById('lbNext');
    const lbCounter = document.getElementById('lbCounter');

    let currentIndex = -1;
    let savedScrollY = 0;

    function openAt(index) {
        if (index < 0 || index >= images.length) return;
        const img = images[index];
        currentIndex = index;

        // Блокируем скролл фоновой страницы на мобильных (iOS Safari / Android)
        savedScrollY = window.scrollY || window.pageYOffset || 0;
        document.body.style.position = 'fixed';
        document.body.style.top = '-' + savedScrollY + 'px';
        document.body.style.left = '0';
        document.body.style.right = '0';
        document.body.style.width = '100%';
        document.body.style.overflow = 'hidden';

        lbImage.src = img.src;
        lbImage.alt = img.alt || '';
        lbCaption.textContent = '';
        lbCounter.textContent = (index + 1) + ' / ' + images.length;
        lightbox.classList.add('visible');
        lightbox.setAttribute('aria-hidden', 'false');
        lbClose.focus();

        preload(index + 1);
        preload(index - 1);
    }

    function closeLB() {
        lightbox.classList.remove('visible');
        lightbox.setAttribute('aria-hidden', 'true');
        lbImage.src = '';
        currentIndex = -1;

        // Восстанавливаем скролл и точную позицию страницы
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.right = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        window.scrollTo(0, savedScrollY);
    }

    function next() {
        if (currentIndex < images.length - 1) openAt(currentIndex + 1);
    }

    function prev() {
        if (currentIndex > 0) openAt(currentIndex - 1);
    }

    function preload(i) {
        if (i < 0 || i >= images.length) return;
        const p = new Image();
        p.src = images[i].src;
    }

    // Обработчики кликов по картинкам в галерее
    images.forEach((img, i) => {
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', () => openAt(i));
        img.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openAt(i);
            }
        });
        img.setAttribute('tabindex', '0');
    });

    lbClose.addEventListener('click', closeLB);
    lbNext.addEventListener('click', next);
    lbPrev.addEventListener('click', prev);

    // Клик по затемнению закрывает окно
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lb-stage')) {
            closeLB();
        }
    });

    // Навигация с клавиатуры
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('visible')) return;
        if (e.key === 'Escape') closeLB();
        if (e.key === 'ArrowRight') next();
        if (e.key === 'ArrowLeft') prev();
    });

    // Запрет фонового скролла при жестах внутри лайтбокса
    lightbox.addEventListener('touchmove', (e) => {
        e.preventDefault();
    }, { passive: false });

    // Удобный свайп влево/вправо для перелистывания фото на сенсорных экранах
    let touchStartX = 0;
    let touchStartY = 0;
    lightbox.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches[0]) {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        }
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
        if (e.changedTouches && e.changedTouches[0]) {
            const dx = e.changedTouches[0].clientX - touchStartX;
            const dy = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
                if (dx > 0) prev();
                else next();
            }
        }
    }, { passive: true });

})();
