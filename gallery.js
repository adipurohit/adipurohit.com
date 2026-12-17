// Project galleries: opens a dialog with photos, captions, and arrow-key navigation.
(function () {
  var P = '/portfolio/img/';
  var GALLERIES = {
    biosample: {
      title: 'Biosample Drone Box',
      link: '/portfolio/#biosample',
      photos: [
        ['bio-01-final.webp', 'Prototype 4, the final box, with the cellular antenna mounted outside.'],
        ['bio-03-esp32-sim.webp', 'The ESP32 talking to the SIM7080G cellular and GPS board for the first time.'],
        ['bio-04-protoboard.webp', 'My hand-soldered main board, with headers for everything off-board.'],
        ['bio-09-kicad-board.webp', 'The rev 2 carrier board I designed in KiCad, single-sided for milling.'],
        ['bio-10-kicad-closeup.webp', 'Up close: temperature probe sockets, pull-up resistors, and the limit switch socket.'],
        ['bio-07-board.webp', 'The final electronics: ESP32, SIM7080G, battery, and the drawer switch.'],
        ['bio-08-poster.webp', 'Our final poster for the Duke Health client.']
      ]
    },
    blackbox: {
      title: 'Black Box Flight Recorder',
      link: '/portfolio/#blackbox',
      photos: [
        ['bb-01-board.webp', 'The Rev 1 layout in KiCad: 4 layers, 53.3 × 29.2 mm. Red is top copper, blue is bottom.'],
        ['bb-02-closeup.webp', 'Up close: the STM32G0B1 (U1), its crystal (Y1), and the microSD slot (J2) it logs to.']
      ]
    },
    artemis: {
      title: 'Apollo → Artemis',
      link: '/portfolio/#robotics',
      photos: [
        ['robot-06-artemis.webp', 'Artemis, ready for the next qualifier.'],
        ['robot-01-teardown.webp', 'Day one: Apollo, in pieces, on the living room floor.'],
        ['robot-02-motor-cap.webp', 'The redesigned motor cap, which I published online for other teams.'],
        ['robot-04-frame.webp', 'The new, slimmer frame with the intake wheels mounted.'],
        ['robot-05-cad-parts.webp', 'Six of the parts I modeled and printed in three days.'],
        ['robot-03-cap-installed.webp', 'The new intake, up close.']
      ]
    },
    rearm: {
      title: 'Project ReArm',
      link: '/portfolio/#rearm',
      photos: [
        ['rearm-08-final.webp', 'The finished arm, mid-bend.'],
        ['rearm-01-teardown.webp', 'Teardown day: the broken printer it came from.'],
        ['rearm-02-sketches.webp', 'Page 23 of my notebook, planning the base.'],
        ['rearm-05-motor-housing.webp', 'Motor housing iterations. 5A broke, 5B fixed it.'],
        ['rearm-06-vertebrae.webp', 'The spine: conical vertebrae from CAD to slicer to stack.'],
        ['rearm-07-screen.webp', 'Touchscreen mount, firmware, and the finished interface.']
      ]
    }
  };

  var dlg = document.getElementById('gallery');
  if (!dlg) return;
  var img = document.getElementById('gallery-img');
  var cap = document.getElementById('gallery-cap');
  var count = document.getElementById('gallery-count');
  var title = document.getElementById('gallery-title');
  var link = document.getElementById('gallery-link');
  var cur = null, i = 0;
  var stage = img.parentNode;
  function done() { stage.classList.remove('loading'); }
  img.addEventListener('load', done);
  img.addEventListener('error', function () { done(); cap.textContent = 'This photo did not load. Try the next one.'; });

  function show() {
    var p = cur.photos[i];
    img.classList.remove('swap'); void img.offsetWidth; img.classList.add('swap');
    if (img.getAttribute('src') !== P + p[0]) stage.classList.add('loading');
    img.src = P + p[0];
    if (img.complete && img.naturalWidth) done();
    // warm up the next photo so the arrow feels instant
    var nx = cur.photos[(i + 1) % cur.photos.length]; if (nx) { var pre = new Image(); pre.src = P + nx[0]; }
    img.alt = p[1];
    cap.textContent = p[1];
    count.textContent = (i + 1) + ' / ' + cur.photos.length;
  }
  function open(key) {
    cur = GALLERIES[key]; if (!cur) return;
    i = 0;
    title.textContent = cur.title + ' gallery';
    link.href = cur.link;
    show();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  function step(d) { if (!cur) return; i = (i + d + cur.photos.length) % cur.photos.length; show(); }

  document.querySelectorAll('[data-gallery]').forEach(function (b) {
    b.addEventListener('click', function () { open(b.getAttribute('data-gallery')); });
  });
  dlg.querySelector('[data-close]').addEventListener('click', function () { dlg.close(); });
  dlg.querySelector('.prev').addEventListener('click', function () { step(-1); });
  dlg.querySelector('.next').addEventListener('click', function () { step(1); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
  link.addEventListener('click', function () { dlg.close(); });
})();
