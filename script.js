/* ==========================================================================
   صار جديدًا — the opening
   One job: a tap on the envelope opens the invitation. No libraries, no build.
   ========================================================================== */

(function () {
    var stage = document.getElementById('stage');
    var button = document.getElementById('open-button');
    var letter = document.getElementById('letter');
    var details = document.getElementById('details');
    var closing = document.getElementById('closing');

    function open() {
        if (stage.classList.contains('is-open')) return;

        // The class starts the flap, the fade of the envelope and the text reveal.
        stage.classList.add('is-open');

        // The envelope steps out of the way, so it stops taking taps and focus.
        button.disabled = true;
        letter.removeAttribute('aria-hidden');

        // The rest of the page arrives with it.
        details.hidden = false;
        closing.hidden = false;
    }

    button.addEventListener('click', open);

    // Opening the page at index.html#open starts with the invitation already open.
    // Useful when you want the details without the envelope moment.
    if (location.hash === '#open' || new URLSearchParams(location.search).has('open')) {
        open();
    }
})();
