// Light/dark theme: follows the device setting until the visitor picks one.
// Loaded in <head> so the right theme is set before the page is drawn.
(function () {
    var root = document.documentElement;
    var device = window.matchMedia('(prefers-color-scheme: dark)');

    function saved() {
        try { return localStorage.getItem('theme'); } catch (e) { return null; }
    }

    function current() {
        return saved() || (device.matches ? 'dark' : 'light');
    }

    var button;

    function apply(theme) {
        root.setAttribute('data-theme', theme);
        if (button) {
            var label = 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme';
            button.setAttribute('aria-label', label);
            button.title = label;
        }
    }

    apply(current());
    device.addEventListener('change', function () { apply(current()); });

    document.addEventListener('DOMContentLoaded', function () {
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'theme-toggle';
        button.innerHTML =
            '<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 14.5A9 9 0 0 1 9.5 3a9 9 0 1 0 11.500 11.500z"/></svg>' +
            '<svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.500" fill="currentColor"/>' +
            '<path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800"/></svg>';
        button.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            try { localStorage.setItem('theme', next); } catch (e) {}
            apply(next);
        });
        document.querySelector('header').appendChild(button);
        apply(root.getAttribute('data-theme'));
    });
})();
