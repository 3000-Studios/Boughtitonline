/* BoughtItOnline — global nav, category panel/stage, anthem bar.
   Plain progressive enhancement: without JS the nav, search, account and cart
   still work, and panel links point at the real collections. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Category panel ---------- */
  var panel = document.getElementById('bio-panel');
  var scrim = document.getElementById('bio-panel-scrim');
  var panelToggle = document.querySelector('[data-bio-panel-toggle]');
  var panelClose = document.querySelector('[data-bio-panel-close]');
  var panelTimer = null;

  function openPanel() {
    if (!panel) return;
    window.clearTimeout(panelTimer);
    panel.hidden = false;
    if (scrim) scrim.hidden = false;
    /* rAF so the slide transition runs from the closed transform. */
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        panel.classList.add('is-open');
      });
    });
    panel.setAttribute('aria-hidden', 'false');
    if (panelToggle) panelToggle.setAttribute('aria-expanded', 'true');
  }

  function closePanel() {
    if (!panel) return;
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    if (panelToggle) panelToggle.setAttribute('aria-expanded', 'false');
    if (scrim) scrim.hidden = true;
    panelTimer = window.setTimeout(function () {
      if (!panel.classList.contains('is-open')) panel.hidden = true;
    }, reduced ? 0 : 300);
  }

  if (panelToggle && panel) {
    panelToggle.addEventListener('click', function () {
      if (panel.classList.contains('is-open')) closePanel();
      else openPanel();
    });
  }
  if (panelClose) panelClose.addEventListener('click', closePanel);
  if (scrim) scrim.addEventListener('click', closePanel);
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && panel && panel.classList.contains('is-open')) {
      closePanel();
      if (panelToggle) panelToggle.focus();
    }
  });

  /* HOME sub-aisles expand in place. */
  document.querySelectorAll('[data-bio-subs-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = document.getElementById(btn.getAttribute('aria-controls'));
      if (!target) return;
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      target.hidden = expanded;
    });
  });

  /* ---------- Homepage category stage ---------- */
  var stages = document.querySelectorAll('[data-bio-stage]');

  function setActiveLinks(key) {
    document.querySelectorAll('[data-bio-category]').forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('data-bio-category') === key);
    });
  }

  function activateStage(key, scroll) {
    var found = false;
    stages.forEach(function (stage) {
      var isMatch = stage.getAttribute('data-bio-stage') === key;
      if (isMatch) found = true;
      stage.hidden = !isMatch;
      var video = stage.querySelector('video');
      if (video) {
        if (isMatch && !reduced) {
          var promise = video.play();
          if (promise && promise.catch) promise.catch(function () {});
        } else {
          video.pause();
        }
      }
    });
    if (!found) return;
    setActiveLinks(key);
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '#category=' + encodeURIComponent(key));
    }
    if (scroll) {
      var top = document.getElementById('bio-stage-top');
      if (top) top.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  }

  if (stages.length) {
    if (reduced) {
      /* The Liquid sets autoplay on the default stage; reduced-motion
         visitors get the poster frame instead of a moving header. */
      stages.forEach(function (stage) {
        var stageVideo = stage.querySelector('video');
        if (stageVideo) {
          stageVideo.removeAttribute('autoplay');
          stageVideo.pause();
        }
      });
    }

    document.querySelectorAll('[data-bio-category]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        closePanel();
        activateStage(link.getAttribute('data-bio-category'), false);
      });
    });

    var hashMatch = window.location.hash.match(/category=([a-z0-9-]+)/i);
    if (hashMatch) activateStage(decodeURIComponent(hashMatch[1]), false);
    else {
      var active = document.querySelector('[data-bio-stage]:not([hidden])');
      if (active) setActiveLinks(active.getAttribute('data-bio-stage'));
    }
  }

  /* ---------- Anthem bar (real file: assets/bought-it-online-music.mp3) ---------- */
  var audio = document.getElementById('bio-anthem-audio');
  var anthemBtn = document.querySelector('[data-bio-anthem-toggle]');
  var anthemState = document.querySelector('[data-bio-anthem-state]');

  function anthemUI(playing) {
    if (!anthemBtn) return;
    anthemBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    anthemBtn.setAttribute('aria-label', playing ? 'Pause the Bought It Online song' : 'Play the Bought It Online song');
    var playIcon = anthemBtn.querySelector('[data-bio-icon-play]');
    var pauseIcon = anthemBtn.querySelector('[data-bio-icon-pause]');
    if (playIcon) playIcon.hidden = playing;
    if (pauseIcon) pauseIcon.hidden = !playing;
    if (anthemState) anthemState.textContent = playing ? 'Sound on' : 'Sound off';
  }

  if (audio && anthemBtn) {
    anthemBtn.addEventListener('click', function () {
      if (audio.paused) {
        var promise = audio.play();
        if (promise && promise.catch) promise.catch(function () { anthemUI(false); });
      } else {
        audio.pause();
      }
    });
    audio.addEventListener('play', function () { anthemUI(true); });
    audio.addEventListener('pause', function () { anthemUI(false); });

    /* Autoplay attempt on load (blueprint Zone A-2). Browsers block audible
       autoplay until first interaction; a rejection simply leaves the
       persistent toggle as the guaranteed path. */
    var attempt = audio.play();
    if (attempt && attempt.catch) attempt.catch(function () { anthemUI(false); });
  }
})();
