(function () {
    'use strict';

    if (window.__stitchBlueAlertCloseBound) {
        return;
    }

    window.__stitchBlueAlertCloseBound = true;

    document.addEventListener('click', function (event) {
        var closeButton = event.target.closest('[data-stitch-alert-close]');
        if (!closeButton) {
            return;
        }

        var alert = closeButton.closest('.stitch-summary');
        if (alert) {
            alert.remove();
        }
    });
})();

(function (window, document) {
    'use strict';

    function getPageItems(totalPages, currentPage) {
        if (totalPages <= 7) {
            return Array.from({ length: totalPages }, function (_, index) { return index + 1; });
        }

        if (currentPage <= 4) {
            return [1, 2, 3, 4, 5, '...', totalPages];
        }

        if (currentPage >= totalPages - 3) {
            return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
        }

        return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
    }

    function createPageButton(label, page, currentPage, totalPages, ariaLabel, isPage) {
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'stitch-table-page';
        button.dataset.page = String(page);
        button.textContent = label;
        button.setAttribute('aria-label', ariaLabel);

        if (isPage) {
            if (page === currentPage) {
                button.classList.add('is-current');
                button.setAttribute('aria-current', 'page');
            }
        } else {
            button.disabled = (label === 'Primeiro' || label === 'Anterior' || label === '«' || label === '‹')
                ? currentPage <= 1
                : currentPage >= totalPages;
        }

        return button;
    }

    function renderPagination(container, options) {
        if (!container || !options) return;

        var totalPages = Math.max(0, Math.trunc(Number(options.totalPages)) || 0);
        var currentPage = Math.min(totalPages, Math.max(1, Number(options.currentPage) || 1));
        var showFirstLast = options.showFirstLast !== false;
        var fragment = document.createDocumentFragment();

        if (totalPages === 0 || (options.hideOnSinglePage && totalPages === 1)) {
            container.replaceChildren();
            container.hidden = true;
            return;
        }
        container.hidden = false;

        var prevItems = [];
        if (showFirstLast) {
            prevItems.push(['Primeiro', 1, 'Ir para a primeira página']);
        }
        prevItems.push(['Anterior', Math.max(1, currentPage - 1), 'Página anterior']);

        prevItems.forEach(function (item) {
            var button = createPageButton(item[0], item[1], currentPage, totalPages, item[2], false);
            button.addEventListener('click', function () { options.onPageChange(item[1]); });
            fragment.appendChild(button);
        });

        getPageItems(totalPages, currentPage).forEach(function (item) {
            if (item === '...') {
                var ellipsis = document.createElement('span');
                ellipsis.className = 'stitch-table-ellipsis';
                ellipsis.setAttribute('aria-hidden', 'true');
                ellipsis.textContent = '…';
                fragment.appendChild(ellipsis);
            } else {
                var page = Number(item);
                var button = createPageButton(String(page), page, currentPage, totalPages, 'Ir para a página ' + page, true);
                button.addEventListener('click', function () { options.onPageChange(page); });
                fragment.appendChild(button);
            }
        });

        var nextItems = [];
        nextItems.push(['Próximo', Math.min(totalPages, currentPage + 1), 'Próxima página']);
        if (showFirstLast) {
            nextItems.push(['Último', totalPages, 'Ir para a última página']);
        }

        nextItems.forEach(function (item) {
            var button = createPageButton(item[0], item[1], currentPage, totalPages, item[2], false);
            button.addEventListener('click', function () { options.onPageChange(item[1]); });
            fragment.appendChild(button);
        });

        var restoreFocus = container.contains(document.activeElement);
        container.replaceChildren(fragment);
        if (restoreFocus) container.querySelector('[aria-current="page"]')?.focus();
    }

    window.StitchTable = window.StitchTable || {};
    window.StitchTable.renderPagination = renderPagination;
})(window, document);

(function (window, document) {
    'use strict';

    function normalize(value) {
        return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();
    }

    function enhanceTable(table) {
        var viewport = table.parentElement;
        if (!viewport || table.dataset.stitchTableReady === 'true') return;
        table.dataset.stitchTableReady = 'true';

        var rows = Array.from(table.tBodies[0]?.rows || []);
        var configuredSize = Number(table.dataset.stitchPageSize);
        var pageSize = Number.isSafeInteger(configuredSize) && configuredSize > 0 ? configuredSize : 10;
        var pageOptions = (table.dataset.stitchPageOptions || '5,10,25,50').split(',').map(Number);
        pageOptions = pageOptions.filter(function (size) { return Number.isSafeInteger(size) && size > 0; });
        if (!pageOptions.includes(pageSize)) pageOptions.push(pageSize);
        var state = { page: 1, query: '', pageSize: pageSize, sortIndex: -1, descending: false, rows: rows };

        viewport.classList.add('stitch-table-viewport');
        table.classList.add('stitch-table');
        var toolbar = document.createElement('div');
        toolbar.className = 'stitch-table-toolbar';
        toolbar.innerHTML = `
            <div class="stitch-table-toolbar-start">
                <label class="stitch-table-length">
                    <span>Exibir</span>
                    <select class="stitch-select stitch-select--compact" aria-label="Registros por página"></select>
                    <span>registros</span>
                </label>
            </div>
            <div class="stitch-table-toolbar-end">
                <div class="stitch-table-search">
                    <input type="search" aria-label="Pesquisar na tabela" placeholder="Pesquisar..." autocomplete="off">
                    <button type="button" hidden aria-label="Limpar pesquisa">×</button>
                </div>
            </div>`;
        var length = toolbar.querySelector('select');
        pageOptions.forEach(function (option) { length.add(new Option(String(option), String(option))); });
        length.value = String(pageSize);
        var search = toolbar.querySelector('input');
        var clear = toolbar.querySelector('button');
        viewport.insertBefore(toolbar, table);

        var footer = document.createElement('div');
        footer.className = 'stitch-table-footer';
        footer.innerHTML = '<p class="stitch-table-info" aria-live="polite"></p><nav class="stitch-table-pagination" aria-label="Paginação"></nav>';
        viewport.appendChild(footer);
        var info = footer.querySelector('.stitch-table-info');
        var pagination = footer.querySelector('.stitch-table-pagination');
        var headers = Array.from(table.tHead?.rows[0]?.cells || []);
        function sortRows() {
            var result = state.rows.filter(function (row) { return normalize(row.textContent).includes(state.query); });
            if (state.sortIndex >= 0) {
                result.sort(function (left, right) {
                    var a = normalize(left.cells[state.sortIndex]?.textContent);
                    var b = normalize(right.cells[state.sortIndex]?.textContent);
                    var comparison = a.localeCompare(b, 'pt-BR', { numeric: true, sensitivity: 'base' });
                    return state.descending ? -comparison : comparison;
                });
            }
            return result;
        }

        function render() {
            var filtered = sortRows();
            var totalPages = Math.ceil(filtered.length / state.pageSize);
            state.page = Math.min(state.page, Math.max(1, totalPages));
            var first = (state.page - 1) * state.pageSize;
            var visible = new Set(filtered.slice(first, first + state.pageSize));
            filtered.forEach(function (row) { table.tBodies[0].appendChild(row); });
            state.rows.forEach(function (row) { row.hidden = !visible.has(row); });
            clear.hidden = !state.query;
            info.textContent = filtered.length ? 'Exibindo ' + (first + 1) + '-' + Math.min(first + state.pageSize, filtered.length) + ' de ' + filtered.length + ' registros.' : (table.dataset.stitchEmpty || 'Nenhum registro encontrado.');
            window.StitchTable.renderPagination(pagination, { currentPage: state.page, totalPages: totalPages, onPageChange: function (page) { state.page = page; render(); } });
        }

        headers.forEach(function (header, index) {
            if (header.dataset.stitchSortable === 'false' || !header.textContent.trim() ||
                header.querySelector('input, select, textarea, button, a[href], [tabindex]')) return;

            var button = document.createElement('button');
            button.type = 'button';
            button.className = 'stitch-table-sort-trigger';
            while (header.firstChild) button.appendChild(header.firstChild);
            var indicator = document.createElement('span');
            indicator.className = 'stitch-sort-icon';
            indicator.setAttribute('aria-hidden', 'true');
            indicator.textContent = '↕';
            button.appendChild(indicator);
            header.appendChild(button);
            header.classList.add('stitch-table-th--sortable');

            button.addEventListener('click', function () {
                if (state.sortIndex >= 0) {
                    var previous = headers[state.sortIndex];
                    previous.removeAttribute('aria-sort');
                    previous.querySelector('.stitch-table-sort-trigger').lastElementChild.textContent = '↕';
                }
                state.descending = state.sortIndex === index && !state.descending;
                state.sortIndex = index;
                header.setAttribute('aria-sort', state.descending ? 'descending' : 'ascending');
                indicator.textContent = state.descending ? '↓' : '↑';
                state.page = 1;
                render();
            });
        });
        search.addEventListener('input', function () { state.query = normalize(search.value); state.page = 1; render(); });
        clear.addEventListener('click', function () { search.value = ''; state.query = ''; state.page = 1; render(); search.focus(); });
        length.addEventListener('change', function () { state.pageSize = Number(length.value) || pageSize; state.page = 1; render(); });
        render();
    }

    function initTables() {
        document.querySelectorAll('table[data-stitch-table]').forEach(enhanceTable);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTables, { once: true });
    } else {
        initTables();
    }
    window.StitchTable.enhance = enhanceTable;
})(window, document);

// A button with popovertarget opens its .stitch-table-actions-menu[popover="auto"].
// The browser owns dismissal and focus restoration. Actions stay with the consumer.
(function () {
    'use strict';

    if (window.__stitchActionMenuBound) return;
    window.__stitchActionMenuBound = true;
    const menuSelector = '.stitch-table-actions-menu[popover="auto"]';

    function enabledItems(menu) {
        return Array.from(menu.querySelectorAll('.stitch-table-action-item'))
            .filter(item => !item.matches(':disabled, [aria-disabled="true"]') && item.getClientRects().length);
    }

    document.addEventListener('toggle', event => {
        const menu = event.target;
        if (event.newState === 'open' && menu.matches?.(menuSelector)) {
            enabledItems(menu)[0]?.focus({ preventScroll: true });
        }
    }, true);

    document.addEventListener('keydown', event => {
        const menu = event.target.closest?.(menuSelector);
        if (!menu || event.defaultPrevented) return;
        const items = enabledItems(menu);
        if (!items.length) return;
        const index = items.indexOf(document.activeElement);
        let next;
        switch (event.key) {
            case 'ArrowDown': next = (index + 1) % items.length; break;
            case 'ArrowUp': next = index <= 0 ? items.length - 1 : index - 1; break;
            case 'Home': next = 0; break;
            case 'End': next = items.length - 1; break;
            default: return;
        }
        event.preventDefault();
        items[next].focus();
    });

    document.addEventListener('focusout', event => {
        const menu = event.target.closest?.(menuSelector);
        const next = event.relatedTarget;
        if (menu?.matches(':popover-open') && next && !menu.contains(next) && next.popoverTargetElement !== menu) {
            menu.hidePopover();
        }
    });

    document.addEventListener('click', event => {
        const item = event.target.closest?.('.stitch-table-action-item');
        const menu = item?.closest(menuSelector);
        if (menu?.matches(':popover-open') && !item.matches(':disabled, [aria-disabled="true"]')) {
            menu.hidePopover();
        }
    });
})();

// Apply the theme per call so other SweetAlert2 consumers retain their own styles.
window.StitchFeedback = {
    fire(options = {}) {
        if (!window.Swal) throw new Error('Carregue SweetAlert2 antes de usar StitchFeedback.');
        const customClass = options.customClass || {};
        const popup = customClass.popup || [];
        const classes = Array.isArray(popup) ? popup : popup.split(/\s+/);
        return window.Swal.fire({
            ...options,
            customClass: { ...customClass, popup: [...new Set(['stitch-swal-popup', ...classes.filter(Boolean)])] }
        });
    },

    toast(titleText, icon = 'info', options = {}) {
        return window.StitchFeedback.fire({
            toast: true, position: 'top-end', showConfirmButton: false,
            timer: 7000, timerProgressBar: true, titleText, icon, ...options
        });
    },

    confirm(titleText, options = {}) {
        return window.StitchFeedback.fire({
            icon: 'question', showCancelButton: true, confirmButtonText: 'Confirmar',
            cancelButtonText: 'Cancelar', titleText, ...options
        });
    }
};

/* ==========================================================================
   Stitch Blue — Reusable Vanilla Drawer Controller (StitchDrawer)
   ========================================================================== */
(function (window, document) {
    'use strict';

    if (window.StitchDrawer) return;

    var openLayers = [];
    var closeTimers = new WeakMap();

    function resolveLayer(layerOrSelector) {
        if (!layerOrSelector) return null;
        if (typeof layerOrSelector === 'string') {
            return document.querySelector(layerOrSelector);
        }
        if (layerOrSelector instanceof HTMLElement) {
            return layerOrSelector;
        }
        return null;
    }

    function getFocusables(container) {
        if (!container) return [];
        return Array.from(container.querySelectorAll(
            'button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        )).filter(function (element) {
            return !element.hidden && element.closest('[hidden]') === null && element.getClientRects().length > 0;
        });
    }

    function isSweetAlertActive() {
        var swal = document.querySelector('.swal2-popup:not(.swal2-toast)');
        if (!swal || swal.hidden) return false;
        var style = window.getComputedStyle(swal);
        return style.display !== 'none' && style.visibility !== 'hidden';
    }

    function open(layerOrSelector, trigger) {
        var layer = resolveLayer(layerOrSelector);
        if (!layer) return false;
        if (openLayers.includes(layer)) return true;
        openLayers.push(layer);

        var editor = layer.querySelector('.stitch-drawer-editor, [role="dialog"], aside');

        var pendingTimer = closeTimers.get(layer);
        if (pendingTimer) {
            window.clearTimeout(pendingTimer);
            closeTimers.delete(layer);
        }

        var originTrigger = trigger || (document.activeElement instanceof HTMLElement ? document.activeElement : null);
        if (originTrigger) {
            layer.__stitchReturnFocus = originTrigger;
        }

        layer.hidden = false;
        if (editor) {
            editor.setAttribute('aria-hidden', 'false');
        }

        document.body.classList.add('stitch-drawer-open');

        window.requestAnimationFrame(function () {
            if (!openLayers.includes(layer)) return;
            layer.classList.add('is-open');

            // Foco inicial no primeiro input ou no editor após render
            window.setTimeout(function () {
                if (openLayers.at(-1) !== layer || isSweetAlertActive()) return;
                var focusables = getFocusables(editor);
                if (focusables.length > 0) {
                    var firstInput = focusables.find(function (el) {
                        return ['INPUT', 'SELECT', 'TEXTAREA'].includes(el.tagName) && !el.classList.contains('stitch-drawer-close');
                    });
                    if (firstInput) {
                        firstInput.focus();
                    } else {
                        focusables[0].focus();
                    }
                } else if (editor) {
                    if (!editor.hasAttribute('tabindex')) editor.tabIndex = -1;
                    editor.focus();
                }

                layer.dispatchEvent(new CustomEvent('stitch:drawer:opened', { bubbles: true, detail: { layer: layer } }));
            }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 120);
        });

        return true;
    }

    function close(layerOrSelector) {
        var layer = resolveLayer(layerOrSelector);
        var layerIndex = openLayers.indexOf(layer);
        if (layerIndex < 0) return false;
        var wasTopLayer = layerIndex === openLayers.length - 1;
        openLayers.splice(layerIndex, 1);

        var editor = layer.querySelector('.stitch-drawer-editor, [role="dialog"], aside');

        layer.classList.remove('is-open');
        if (editor) {
            editor.setAttribute('aria-hidden', 'true');
        }

        if (openLayers.length === 0) {
            document.body.classList.remove('stitch-drawer-open');
        }

        var returnFocus = layer.__stitchReturnFocus;
        layer.__stitchReturnFocus = null;

        var timer = window.setTimeout(function () {
            layer.hidden = true;
            closeTimers.delete(layer);

            var topLayer = openLayers.at(-1);
            if (wasTopLayer && returnFocus?.isConnected && (!topLayer || topLayer.contains(returnFocus)) && !isSweetAlertActive()) {
                returnFocus.focus();
            }

            layer.dispatchEvent(new CustomEvent('stitch:drawer:closed', { bubbles: true, detail: { layer: layer } }));
        }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 240);

        closeTimers.set(layer, timer);
        return true;
    }

    function isOpen(layerOrSelector) {
        var layer = resolveLayer(layerOrSelector);
        return openLayers.includes(layer);
    }

    function init() {
        if (window.__stitchDrawerInitialized) return;
        window.__stitchDrawerInitialized = true;

        document.addEventListener('click', function (event) {
            // Fechar gaveta ao clicar no backdrop
            var backdrop = event.target.closest('.stitch-drawer-backdrop, [data-stitch-drawer-backdrop]');
            if (backdrop) {
                var layerFromBackdrop = backdrop.closest('.stitch-drawer-layer, [data-stitch-drawer-layer]');
                if (layerFromBackdrop) {
                    event.preventDefault();
                    close(layerFromBackdrop);
                    return;
                }
            }

            // Fechar gaveta ao clicar em botão fechar
            var closeBtn = event.target.closest('.stitch-drawer-close, [data-stitch-drawer-close]');
            if (closeBtn) {
                var layerFromClose = closeBtn.closest('.stitch-drawer-layer, [data-stitch-drawer-layer]');
                if (layerFromClose) {
                    event.preventDefault();
                    close(layerFromClose);
                    return;
                }
            }

            // Abrir gaveta por trigger declarativo data-stitch-drawer-target="#id"
            var trigger = event.target.closest('[data-stitch-drawer-target]');
            if (trigger) {
                var targetId = trigger.getAttribute('data-stitch-drawer-target');
                if (targetId) {
                    event.preventDefault();
                    open(targetId, trigger);
                }
            }
        });

        // Fechar gaveta ao pressionar Escape (exceto com SweetAlert2 ativo) e Focus Trap com Tab
        document.addEventListener('keydown', function (event) {
            var openLayer = openLayers.at(-1);
            if (!openLayer) return;

            if (isSweetAlertActive()) return;

            if (event.key === 'Escape') {
                if ('showPopover' in HTMLElement.prototype && openLayer.querySelector('.stitch-table-actions-menu:popover-open')) return;
                event.preventDefault();
                close(openLayer);
                return;
            }

            if (event.key === 'Tab') {
                var editor = openLayer.querySelector('.stitch-drawer-editor, [role="dialog"], aside');
                var focusables = getFocusables(editor);
                if (focusables.length === 0) {
                    event.preventDefault();
                    editor?.focus();
                    return;
                }

                var first = focusables[0];
                var last = focusables[focusables.length - 1];

                if (!editor.contains(document.activeElement)) {
                    event.preventDefault();
                    (event.shiftKey ? last : first).focus();
                } else if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        });
    }

    window.StitchDrawer = {
        open: open,
        close: close,
        isOpen: isOpen,
        init: init
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})(window, document);
