// The photographs on our own line of the home page (pics/scrapbook.js lays them out), and where to add more.
//   family  our parents' photographs: the four on About.      team  the three of us.      work  us at work with clients.
// TO ADD A PHOTOGRAPH: put the file in assets/ (say assets/team/colin.jpg), then on its line below set src to its path and w and h to the file's size in pixels.
// That is all: it joins the photographs on the home page, and comes round in its turn. A line whose src is null is not shown anywhere.
//   Make the file at least 1600 pixels on its longer side. A print is never shown larger than half its file's pixels, so it stays sharp on a retina screen:
//   our parents' four are 800 pixels, so they stop at 400px.
// What is written on a print's strip: note if it has one (a few words saying what it is: "Dad, the restaurant, '05"), or else its date, or else who;
// and at the strip's other end its place (where it was taken: "Columbus, OH"), if it has one and the print is wide enough for both.
(() => {
  const list = (kind, items) => items.map((it) => ({ kind, ...it }));
  window.CY_PHOTOS = {
    family: list('family', [
      // PLACES (2026-12-07, the user): three of the four are Gary's family's, in Wheelersburg, OH (the woman at the counter, the family in the parking lot, the
      // mother and children at the OPEN sign). Where the fourth (the man in the red apron) was taken has not been said, so it has its date only. The dates are still
      // guesses: the user chose to keep them until he has the real ones.
      // date: THESE FOUR ARE GUESSES, put in so the strips can be judged (the user, 2026-12-03: "it can be estimates like May 2026 for example"). Nobody has said when
      // the photographs were taken, or who is in which: ask, and put the real month and year here, and a note saying what each one is.
      // place: where it was taken, written at the other end of the strip (2026-12-04, the user: "also include the location maybe?"). THESE ARE GUESSES TOO, and worse
      // ones: nobody has said where any of them was taken. "Columbus, OH" is only a stand-in (the studio has worked for businesses there). Ask, and put the real town here (or take the line's place out).
      // about: what CYimon says of it when it is pointed at (?dot, pics/dot.js; 2026-12-04, the user: "when Im on a pic he shoudl explain what it is I can give u the
      // details later"). THESE FOUR ARE STAND-INS, saying only what can be seen in each: the user will give the real words (who it is, where, what was going on).
      { key: 'shoulders', src: 'assets/family/shoulders.jpg', w: 564, h: 800, date: 'Jun ’05', about: 'At work, with a little helper on board.' },      // upright
      { key: 'counter',   src: 'assets/family/counter.jpg',   w: 800, h: 564, date: 'Mar ’06', place: 'Wheelersburg, OH', about: 'Behind the counter, counting up.' },      // wide
      { key: 'family',    src: 'assets/family/family.jpg',    w: 800, h: 528, date: 'Jul ’09', place: 'Wheelersburg, OH', about: 'The whole family, out front.' },      // wide
      { key: 'open-sign', src: 'assets/family/open-sign.jpg', w: 542, h: 800, date: 'Jul ’09', place: 'Wheelersburg, OH', about: 'Open for business.' },      // upright (the same day as the one above, by their clothes)
    ]),
    team: list('team', [
      { key: 'colin', who: 'Colin', src: null, w: 4, h: 5 },
      { key: 'david', who: 'David', src: null, w: 4, h: 5 },
      { key: 'gary',  who: 'Gary',  src: null, w: 4, h: 5 },
    ]),
    work: list('work', [
      { key: 'shoot', who: 'On a shoot',         src: null, w: 3, h: 2 },
      { key: 'shop',  who: 'At a client’s shop', src: null, w: 3, h: 2 },
      { key: 'desk',  who: 'At the desk',        src: null, w: 4, h: 5 },
    ]),
    // The element for one picture: <figure class="pic family|team|work" data-key="...">, holding the photograph, or, for a stand-in (class "stand-in" too), its word in
    // <span class="who">. It is given no size or place: the trial sets those. pics/base.css gives it its look.
    make(item) {
      const f = document.createElement('figure'); f.className = `pic ${item.kind}${item.src ? '' : ' stand-in'}`; f.dataset.key = item.key;
      if (item.src) { const im = new Image(); im.alt = ''; im.decoding = 'async'; im.draggable = false; im.src = item.src; f.append(im); }
      else { const s = document.createElement('span'); s.className = 'who'; s.textContent = item.who; f.append(s); }
      return f;
    },
    shape: (item) => item.w / item.h,      // width over height
  };
})();
