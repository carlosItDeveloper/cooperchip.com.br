(() => {
    const header = document.querySelector('.portal-header');
    const triggers = [...document.querySelectorAll('[data-panel]')];
    const search = document.querySelector('#busca');
    const input = search.querySelector('input');
    const results = search.querySelector('.search-results');
    const status = search.querySelector('[role="status"]');
    let activePanel;
    let returnFocus;

    function closePanel(restoreFocus = true) {
        if (!activePanel) return;
        activePanel.hidden = true;
        triggers.forEach(trigger => trigger.setAttribute('aria-expanded', 'false'));
        activePanel = null;
        if (restoreFocus) returnFocus?.focus({ preventScroll: true });
    }

    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const next = document.getElementById(trigger.dataset.panel);
            if (activePanel === next) {
                closePanel();
                return;
            }
            // A link inside the general menu disappears when switching panels.
            if (!activePanel?.contains(trigger)) returnFocus = trigger;
            closePanel(false);
            activePanel = next;
            activePanel.hidden = false;
            for (const control of triggers) {
                control.setAttribute('aria-expanded', String(control.dataset.panel === next.id));
            }
            const focusTarget = next === search ? input : next.querySelector('h2');
            focusTarget.focus();
        });
    });

    header.addEventListener('click', event => {
        if (event.target.closest('[data-close]')) closePanel();
    });
    document.addEventListener('click', event => {
        const link = event.target.closest('a[href^="#"]');
        if (!link || !link.closest('.portal-header, .portal-footer')) return;
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const target = document.getElementById(link.hash.slice(1));
        closePanel(false);
        if (target instanceof HTMLDetailsElement) {
            target.open = true;
            target.querySelector('summary').focus({ preventScroll: true });
        } else {
            target?.focus({ preventScroll: true });
        }
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && activePanel) {
            event.preventDefault();
            closePanel();
        }
    });
    document.addEventListener('click', event => {
        if (!header.contains(event.target) && !event.target.closest('[data-panel]')) closePanel(false);
    });
    document.addEventListener('focusin', event => {
        if (activePanel && !header.contains(event.target) && !event.target.closest('[data-panel]')) closePanel(false);
    });

    function searchable(value) {
        return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
    }

    search.querySelector('form').addEventListener('submit', event => {
        event.preventDefault();
        const terms = searchable(input.value).trim().split(/\s+/).filter(Boolean);
        results.replaceChildren();
        for (const link of header.querySelectorAll('[data-search-item]')) {
            const offer = document.getElementById(link.hash.slice(1));
            const description = offer instanceof HTMLDetailsElement ? offer.textContent : '';
            const content = searchable(link.textContent + ' ' + description);
            if (!terms.length || !terms.every(term => content.includes(term))) continue;
            const item = document.createElement('li');
            const result = document.createElement('a');
            result.href = link.getAttribute('href');
            result.textContent = link.textContent;
            item.append(result);
            results.append(item);
        }
        const count = results.childElementCount;
        status.textContent = count === 0 ? 'Nenhum resultado para essa busca.' :
            count === 1 ? '1 resultado encontrado.' : count + ' resultados encontrados.';
    });
})();
