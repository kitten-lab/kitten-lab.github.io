/* IOX OS shell. Windows, deep links, taskbar, skin menu.
   Resume sentences are hers. A line that still needs her say is marked [check]. */
(function () {
  var ICON = {
    min: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5h10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    close: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    doc: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.4h5.1L12.6 6v7.6H4z" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M9 2.6V6h3.3M6 8.6h4.2M6 11h3" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
    skin: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2" width="5" height="5" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="9" y="2" width="5" height="5" rx="1" fill="currentColor" opacity=".4"/><rect x="2" y="9" width="5" height="5" rx="1" fill="currentColor" opacity=".65"/><rect x="9" y="9" width="5" height="5" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>',
    more: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.4" cy="8" r="1.15" fill="currentColor"/><circle cx="8" cy="8" r="1.15" fill="currentColor"/><circle cx="12.6" cy="8" r="1.15" fill="currentColor"/></svg>'
  };

  var WINS = [
    { id: "who", code: "WHO", name: "Who I am", tab: "Dani", title: "Dani Leve", group: "studio", kind: "studio", stamp: "STUDIO", slot: "more" },
    { id: "do", code: "DO", name: "What I do", tab: "What I do", title: "What I do", group: "studio", kind: "studio", stamp: "STUDIO", slot: "more" },
    { id: "bts", code: "BTS", name: "Betsoft", tab: "Betsoft", title: "Betsoft Gaming", group: "studio", kind: "studio", stamp: "STUDIO", slot: "more" },
    { id: "blt", code: "BLT", name: "Built", tab: "Built", title: "Built and tested", group: "studio", kind: "studio", stamp: "STUDIO", slot: "more" },
    { id: "skl", code: "SKL", name: "Skills", tab: "Skills", title: "Research and skills", group: "studio", kind: "studio", stamp: "STUDIO", slot: "more" },
    {
      id: "art", code: "ART", name: "Art pipeline", tab: "Pipeline", title: "Betsoft art pipeline", group: "case", kind: "case", stamp: "CASE", slot: "more",
      fact: "Scaled production from one game every six months to 32 games a year by designing and owning the production pipeline.",
      before: "One game every six months.",
      after: "32 games a year."
    },
    {
      id: "rsp", code: "RSP", name: "Responsive spec", tab: "Engine", title: "Responsive engine spec", group: "case", kind: "case", stamp: "CASE", slot: "more",
      fact: "Around 2020, wrote the full product spec for a new responsive game engine and owned it through delivery. One design replaced separate mobile and desktop codebases, scaling from desktop down to a mini mode. After years of backporting, nearly all of Betsoft’s games now run on it.",
      before: "Separate mobile and desktop codebases.",
      after: "One responsive design, from desktop down to a mini mode."
    },
    {
      id: "tbk", code: "TBK", name: "Take the Bank", tab: "Bank", title: "Take the Bank & Coins of Ra", group: "case", kind: "case", stamp: "CASE", slot: "more",
      fact: "Saved a failing roadmap by building Take the Bank and Coins of Ra from unused assets. Both became top performers.",
      before: "A failing roadmap, and unused assets.",
      after: "Take the Bank and Coins of Ra. Both became top performers."
    },
    {
      id: "dxe", code: "DXE", name: "DXE", tab: "Envelope", title: "Data Exchange Envelope", group: "case", kind: "case", stamp: "CASE", slot: "more",
      fact: "A provenance-aware container for shared and remixed content, with a passing 49-test suite covering writing and sealing.",
      before: "Lineage intact.",
      after: "Tampered. One edited line breaks the chain, and every later version and fork is flagged.",
      figs: [
        ["../img/dxe-intact.png", "Lineage intact. Every version and the fork marked OK."],
        ["../img/dxe-tampered.png", "One edited line breaks the chain, and every later version and fork is flagged."]
      ]
    },
    {
      id: "glc", code: "GLC", name: "Glass Compost", tab: "Compost", title: "Glass Compost", group: "case", kind: "case", stamp: "CASE", slot: "more",
      fact: "A method and app that breaks long chat logs into titled, deep-tagged, value-rated fragments, tracking order so newer beliefs supersede older ones.",
      before: "A long chat log.",
      after: "Titled, deep-tagged, value-rated fragments, kept in order.",
      figs: [
        ["../img/glass-compost-overview.png", "A long conversation organized into titled sections, with the original messages kept in order."],
        ["../img/glass-compost-fragments.png", "A message split into addressable fragments, with the surrounding exchange still visible."],
        ["../img/glass-compost-search.png", "Search results expanded to show neighboring turns, including messages without the search term."],
        ["../img/glass-compost-report.png", "A report collects source chip references and traces a topic across conversations."]
      ]
    },
    {
      id: "rdm", code: "RDM", name: "RoseDoc", tab: "RoseDoc", title: "RoseDoc", group: "case", kind: "case", stamp: "CASE", slot: "more",
      fact: "A bundle format, like docx, that keeps metadata with the document.",
      before: "Scattered metadata.",
      after: "Metadata kept with the document."
    },
    { id: "mbo", code: "MBO", name: "Model behavior", tab: "Behavior", title: "Model behavior", group: "work", kind: "board", stamp: "BOARD", slot: "desk" },
    { id: "pgo", code: "PGO", name: "Pocket Go", tab: "Pocket", title: "Pocket Go", group: "work", kind: "world", stamp: "WORLD", slot: "desk", href: "../pocket-go/index.html", blurb: "The Pocket Go page already published on this site." },
    { id: "dsk", code: "DSK", name: "Desk World", tab: "Desk", title: "Desk World", group: "work", kind: "world", stamp: "WORLD", slot: "desk", href: "../desk-world/index.html", blurb: "The Desk World page already published on this site." },
    { id: "hst", code: "HST", name: "Deck Host", tab: "Host", title: "Deck Host", group: "work", kind: "world", stamp: "WORLD", slot: "desk", href: "../deck-host/index.html", blurb: "The Deck Host page already published on this site." },
    { id: "cse", code: "CSE", name: "Case studies", tab: "Case studies", title: "Case studies", group: "launcher", kind: "launcher", stamp: "CASE", slot: "none" }
  ];

  /* Per-rom color: maker accents from surface/app.css (--bm-cc, --bm-bb, --bm-mira)
     and julie swatches from CLASSIC.romfit/romfit.manifest. No new hex. */
  var ROM_FACE = {
    who: { color: "#6a8cff", plate: "Dani Leve" },
    do: { color: "#189878", plate: "What I do" },
    bts: { color: "#e24b4b", plate: "Betsoft" },
    blt: { color: "#a070ff", plate: "Built" },
    skl: { color: "#4a5058", plate: "Skills" },
    art: { color: "#c87810", plate: "Art line" },
    rsp: { color: "#6a90b0", plate: "Engine" },
    tbk: { color: "#7a0018", plate: "The Bank" },
    dxe: { color: "#1858c8", plate: "DXE" },
    glc: { color: "#c01830", plate: "Compost" },
    rdm: { color: "#5a18b8", plate: "RoseDoc" },
    mbo: { color: "#d02878", plate: "Behavior" },
    pgo: { color: "#6a8cff", plate: "Pocket Go" },
    dsk: { color: "#c87810", plate: "Desk" },
    hst: { color: "#4a5058", plate: "Host" },
    cse: { color: "#6a8cff", plate: "Cases" }
  };
  WINS.forEach(function (w) {
    var face = ROM_FACE[w.id] || { color: "#6a8cff", plate: w.name };
    w.color = face.color;
    w.plate = face.plate;
    w.shell = w.group === "case" ? "julie" : "classicboi";
  });

  (window.IOX_CARDS || []).forEach(function (c) {
    WINS.push({
      id: c.id,
      code: c.code,
      name: c.title,
      tab: c.tab,
      title: c.title,
      group: "card",
      kind: "card",
      stamp: "CASE",
      slot: "none",
      color: c.color,
      plate: c.plate,
      shell: "julie",
      card: c
    });
  });

  var byId = {};
  WINS.forEach(function (w) { byId[w.id] = w; });

  var state = {};
  var focus = null;
  var z = 4;
  WINS.forEach(function (w) { state[w.id] = "closed"; });

  var narrowQ = window.matchMedia("(max-width: 860px)");
  var drag = null;

  function shellHead(w) {
    return '' +
      '<header class="dex-shell" data-deck-chrome>' +
        '<span class="dex-shell-spine" aria-hidden="true"></span>' +
        '<span class="dex-shell-chip">' + w.code + '</span>' +
        '<span class="dex-shell-title">' + w.title + '</span>' +
        '<span class="dex-shell-drag" data-deck-drag></span>' +
        '<span class="dex-shell-tape" aria-hidden="true"></span>' +
        '<div data-deck-window-controls>' +
          '<button type="button" class="dh-cap-btn" data-act="min" aria-label="Minimize ' + w.title + '">' + ICON.min + '</button>' +
          '<button type="button" class="dh-cap-btn close" data-act="close" aria-label="Close ' + w.title + '">' + ICON.close + '</button>' +
        '</div>' +
      '</header>';
  }

  /* Case-file copy. Resume sentences and public-page sentences are quoted.
     The longer cards (RSD, GCP, ENV) stay the essays. These files do not
     restate them. The approved draft at case-drafts-2026-11-25.md was not
     on this machine, so Rosedoc does not pretend to be that draft. */
  var CASE_FILES = {
    art: {
      checks: ["The resume states the result and that she designed and owned the pipeline. It does not describe the steps inside it. This file does not invent them."],
      beats: [
        ["The usual way", "A slot studio ships a game, then the next one, each with its own art job. The pace in the resume, before the pipeline, is one game every six months."],
        ["What was stuck", "One game every six months. The resume does not add a second cause."],
        ["Her version", "She designed and owned the production pipeline. The same resume line is what credits that pipeline for the new pace."],
        ["What it shows", "An art lead who can specify the line the studio runs, not only approve frames. The engine spec and the two games from unused assets are the other two files on this desk."]
      ],
      log: [
        ["Resume", "Design and own the production pipeline. That is the decision the resume names. Nothing else in the sources says what was tried first."]
      ],
      spec: [
        ["For", "A production line the studio can run, for the marketing art and the games behind it."],
        ["Known result", "One game every six months became 32 games a year."],
        ["Not in the sources", "The stages, the handoff, and what the pipeline refuses."]
      ],
      see: ["rsp", "tbk", "hma"]
    },
    rsp: {
      checks: ["The spec document is not in this repo. Around 2020 is her wording for the year, not a dated decision log."],
      beats: [
        ["The usual way", "A mobile game and a desktop game are two codebases. Each layout is built again."],
        ["What was stuck", "Separate mobile and desktop codebases. One design could not scale down to a mini mode because the small screen was a different product."],
        ["Her version", "Around 2020 she wrote the full product spec for a new responsive game engine and owned it through delivery. One design replaced the two codebases, scaling from desktop down to a mini mode."],
        ["What it shows", "After years of backporting, nearly all of Betsoft’s games run on it. The spec is the part she is claiming, and she stayed through delivery."]
      ],
      log: [
        ["Around 2020", "Write the full product spec and own it through delivery. One design replaces the separate mobile and desktop codebases."],
        ["Her words", "After years of backporting, nearly all of Betsoft’s games now run on it. The sources do not list the backport steps."]
      ],
      spec: [
        ["For", "One design, from a desktop layout down to a mini mode."],
        ["Replaces", "Separate mobile and desktop codebases."],
        ["Known result", "Nearly all of Betsoft’s games run on it, after years of backporting."]
      ],
      see: ["art", "tbk", "hma"]
    },
    tbk: {
      checks: ["The resume says both became top performers. It does not say what that was measured by, and it does not say what else was tried."],
      beats: [
        ["The usual way", "A failing roadmap is answered with new production: new concepts, new art, a new slot on the calendar."],
        ["What was stuck", "The roadmap was failing. Assets the studio had already made were sitting unused."],
        ["Her version", "Build Take the Bank and Coins of Ra from those unused assets, instead of waiting on a new pipeline of original work."],
        ["What it shows", "Both became top performers. The useful move was seeing finished material as a game, not as leftover."]
      ],
      log: [
        ["Resume", "When the roadmap was failing, build Take the Bank and Coins of Ra from unused assets. The sources name that decision and the result. They do not name alternatives."]
      ],
      spec: [
        ["For", "A roadmap that was failing, using assets already in the building."],
        ["Titles", "Take the Bank and Coins of Ra."],
        ["Known result", "Both became top performers."]
      ],
      see: ["art", "rsp", "hma"]
    },
    dxe: {
      beats: [
        ["The usual way", "A shared file has a history if the host keeps one. A download breaks it. A remix is a new file that says, in a caption, what it came from."],
        ["What was stuck", "Her note: models lose track of who introduced an idea and hand it back. “Authorship has to be tracked, not reconstructed.”"],
        ["Her version", "A signed container that carries the content with its history: who wrote each version, who forked it, and whether anything was changed after the fact. Her line for why: “DXE is my answer to it: authorship that travels with the content, so no one has to argue about who said what.”"],
        ["What it shows", "The figures on this file. Lineage intact, or one edited line and every later version and fork flagged. The longer card is the same idea. This file is the short case, with the pictures."]
      ],
      log: [
        ["Resume", "A passing 49-test suite covering writing and sealing."],
        ["Her note", "One edited line breaks the chain, and every later version and fork is flagged."]
      ],
      spec: [
        ["For", "Shared and remixed content that still knows its authors after it leaves the host."],
        ["Carries", "Who wrote each version, who forked it, and whether anything changed after the fact."],
        ["Known result", "49 tests, passing, covering writing and sealing."]
      ],
      run: '<p>The desk app does not boot on this site. Her note, and these two figures, are already published.</p><p class="card-site"><a class="dex-btn" href="../anthropic.html">For the Anthropic team</a></p>',
      see: ["env", "glc", "rdm"]
    },
    glc: {
      beats: [
        ["The usual way", "A long chat is an archive. Search returns every time a phrase appeared. An old conclusion and the correction sit side by side."],
        ["What was stuck", "Her page: “A chat mountain cannot be processed by skimming.” Her note on the behavior: agents trusted an old README over a direct instruction, and memory notes of in-the-moment inference compounded."],
        ["Her version", "Cut the log by hand into titled, deep-tagged, value-rated fragments, and keep the order so a newer belief supersedes an older one. On her page a scene pass may propose a cut. You accept, edit, or reject. Nothing auto-accepts."],
        ["What it shows", "The four figures: sections kept in order, a message split with the exchange still visible, search that opens the neighboring turns, and a report that cites the fragments. The longer card is the same idea."]
      ],
      log: [
        ["Her page", "Nothing auto-accepts. The document is what you lock."],
        ["Her page", "A scene pass may propose a cut. You accept, edit, or reject."],
        ["Her page", "Yard is archive. Cuts write to the bench. Do not process by deleting the mountain."]
      ],
      spec: [
        ["For", "A long chat log that still has to be worked, not only stored."],
        ["Cut", "Titled, deep-tagged, value-rated fragments. Order is kept so a newer belief can supersede an older one."],
        ["Refuses", "Auto-accept. Deleting the mountain in order to process it."]
      ],
      run: '<p>The public page is her write-up of the cut room. It does not boot the desk app. The figures are on the Before / after tab.</p><p class="card-site"><a class="dex-btn" href="../work/glass-compost.html">Glass Compost page</a></p>',
      see: ["gcp", "dxe", "rdm"]
    },
    rdm: {
      checks: ["The approved draft file case-drafts-2026-11-25.md was not on this machine. It is the four-beat she already liked (Standard, What I wanted, First version, Rosedoc) and the Cabinets see-also. This file does not invent that wording. The longer card is a separate draft of the folder shape, and it is marked there."],
      beats: [
        ["The usual way", "Her note: agents made too many jumps across metadata stored in separate folders and missed data."],
        ["What was stuck", "Scattered metadata. The page was in one place. The notes about the page were in another. A jump between them dropped the data."],
        ["Her version", "“I built RoseDoc, a bundle format that keeps metadata with the document.” The resume line is the same claim: a bundle format, like docx, that keeps metadata with the document."],
        ["What it shows", "The unit an agent is asked to use can be one object. Copy it and the metadata comes too. Cabinets are the views on that object. The longer card is linked below, not rewritten here."]
      ],
      log: [
        ["Her note", "Build RoseDoc so metadata stays with the document, after agents missed data stored in separate folders. The sources do not record an earlier format that was kept or dropped."]
      ],
      spec: [
        ["For", "A document and the metadata about it, kept together the way a docx is one file."],
        ["Known", "That is the whole public claim. The folder names are not restated here."],
        ["See", "The Rosedoc card for the longer draft. Cabinets and DATBOX for the views."]
      ],
      see: ["rsd", "cab", "glc"]
    }
  };

  function callouts(rows) {
    return '<div class="case-grid is-flag">' + rows.map(function (row) {
      return '<section class="callout"><h4>' + esc(row[0]) + '</h4><p>' + esc(row[1]) + '</p></section>';
    }).join("") + '</div>';
  }

  function checkLines(lines) {
    return (lines || []).map(function (line) {
      return '<p class="check-line"><span class="check">[check]</span> ' + esc(line) + '</p>';
    }).join("");
  }

  function logHtml(items) {
    return '<ol class="log">' + items.map(function (item) {
      return '<li><span class="when">' + esc(item[0]) + '</span><span>' + esc(item[1]) + '</span></li>';
    }).join("") + '</ol>';
  }

  function seeHtml(ids) {
    var see = (ids || []).map(function (id) { return byId[id]; }).filter(Boolean);
    if (!see.length) return "";
    return '<p class="see-row"><span class="kicker">See also</span> ' + see.map(function (w) {
      return '<button type="button" class="linkish" data-open="' + w.id + '">' + esc(w.code) + ' · ' + esc(w.title) + '</button>';
    }).join(" ") + '</p>';
  }

  function caseBody(w) {
    var file = CASE_FILES[w.id];
    var figs = "";
    if (w.figs) {
      figs = '<div class="figs">' + w.figs.map(function (f) {
        return '<figure class="dex-media"><img src="' + f[0] + '" alt="' + esc(f[1]) + '"><figcaption>' + esc(f[1]) + '</figcaption></figure>';
      }).join("") + '</div>';
    }
    var tabs = [["brf", "BRF"], ["log", "LOG"], ["spc", "SPC"], ["ba", "B/A"]];
    if (file && file.run) tabs.push(["run", "RUN"]);
    var panels = {
      brf: '<h4>The brief</h4>' + checkLines(file && file.checks) + callouts(file.beats) + seeHtml(file.see),
      log: '<h4>Decision log</h4><p class="board-intro">Only decisions a source supports. No date is filled in unless she wrote one.</p>' + logHtml(file.log),
      spc: '<h4>What is known</h4>' + callouts(file.spec),
      ba: '<h4>Before / after</h4>' +
        '<div class="ba"><article><p class="kicker">Before</p><p>' + esc(w.before) + '</p></article><article><p class="kicker">After</p><p>' + esc(w.after) + '</p></article></div>' +
        figs,
      run: file && file.run ? '<h4>Run</h4>' + file.run : ''
    };
    return '' +
      '<div class="case-head"><div><p class="kicker">Case file</p><h3>' + esc(w.title) + '</h3></div></div>' +
      '<p class="kicker">From the resume</p><p class="fact">' + esc(w.fact) + '</p>' +
      '<div class="case-tabs" role="tablist">' + tabs.map(function (t, i) {
        return '<button type="button" role="tab" data-casetab="' + t[0] + '" aria-selected="' + (i === 0 ? "true" : "false") + '">' + t[1] + '</button>';
      }).join("") + '</div>' +
      tabs.map(function (t, i) {
        return '<div class="case-panel" role="tabpanel" data-panel="' + t[0] + '"' + (i ? ' hidden' : '') + '>' + panels[t[0]] + '</div>';
      }).join("");
  }

  function boardBody() {
    var cards = [
      {
        issue: "context rot",
        change: "scoped individual agents",
        rom: "No separate file. The change is how the agents are scoped.",
        write: "A sprawling, contradictory working environment degraded the agents’ work. I scoped my dev agent to the codebase only, with no access to documentation, had it migrate and rename old pieces so the work became its own, and moved to individuated agents that each return to one narrow lane."
      },
      {
        issue: "scattered metadata",
        change: "RoseDoc",
        romId: "rdm",
        rom: "RDM",
        write: "Agents made too many jumps across metadata stored in separate folders and missed data. I built RoseDoc, a bundle format that keeps metadata with the document."
      },
      {
        issue: "stale memory",
        change: "Glass Compost",
        romId: "glc",
        rom: "GLC",
        write: "Agents trusted an old README over my direct instruction and wrote memory notes of in-the-moment inference that compounded. Glass Compost tracks order so newer beliefs supersede older ones, and I’m working on data organization for cleaner long-term recall and for tracking how decisions change over time."
      },
      {
        issue: "spec drift",
        change: "specs that carry intent",
        rom: "No separate file. The spec is the carrier.",
        write: "Stated architectural principles were quietly overwritten despite long upfront context: composable pieces collapsed into one hard-styled object, deliberate unconventional code was read as error, and meaning dropped between the conversational model and the one executing the work. I treat the spec as the carrier of intent, written for a team that doesn’t ask questions, and keep each agent close to the code it owns."
      }
    ];
    return '' +
      '<p class="kicker">Model behavior</p>' +
      '<h3 class="who-name" style="font-size:28px">What she changed</h3>' +
      '<p class="board-intro">Four pairings. The paragraph under each one is her note from the <a href="text.html">text resume</a>, copied as she wrote it.</p>' +
      '<div class="board">' + cards.map(function (c) {
        var rom = c.romId
          ? '<button type="button" class="linkish" data-open="' + c.romId + '">' + esc(c.rom) + ' · ' + esc(c.change) + '</button>'
          : '<span>' + esc(c.rom) + '</span>';
        return '<article class="card">' +
          '<div class="row"><span class="k">Issue</span><span class="v">' + esc(c.issue) + '</span></div>' +
          '<div class="row"><span class="k">Changed</span><span class="v">' + esc(c.change) + '</span></div>' +
          '<div class="row"><span class="k">Where</span><span class="v">' + rom + '</span></div>' +
          '<p class="write">' + esc(c.write) + '</p>' +
        '</article>';
      }).join("") + '</div>';
  }

  function worldBody(w) {
    return '' +
      '<div class="world-bar"><p>' + w.blurb + '</p><a class="dex-btn" href="' + w.href + '">Open the page</a></div>' +
      '<div class="world-frame"><iframe data-src="' + w.href + '" title="' + w.title + '"></iframe></div>';
  }

  function studioBody(id) {
    if (id === "who") {
      return '' +
        '<h3 class="who-name">Dani Leve <span class="cat">=^·^=</span></h3>' +
        '<p class="contact"><span>Norwich, Connecticut</span><span class="sep">·</span><a href="mailto:the.danibobby@gmail.com">the.danibobby@gmail.com</a><span class="sep">·</span><span>860-908-9785</span><span class="sep">·</span><a href="https://linkedin.com/in/danielle-leve">linkedin.com/in/danielle-leve</a><span class="sep">·</span><a href="../index.html">kitten-lab.github.io</a></p>' +
        '<div class="pane-tools">' +
          '<a class="dex-btn is-primary" href="text.html">' + ICON.doc + ' Read as text</a>' +
          '<a class="dex-btn" href="Dani_Leve_Resume.pdf">Resume PDF</a>' +
        '</div>' +
        '<p class="tagline">Product leader with 25 years shipping consumer games, now building and testing AI-assisted software every day.</p>' +
        '<p class="lede">I make complicated systems easy to understand, then ship them. At Betsoft I ran the product line for 25 years, including six as Head of Product, and I now lead marketing art. In early 2026 I went back to building: I learned Python and PHP by hand, then started working daily with AI coding agents. That work has produced about 40 small apps, 20 past prototype, including a working operating system of about 20 apps.</p>';
    }
    if (id === "do") {
      var moves = [
        ["SHIP", "Turn fuzzy needs into shipped products", "Ambiguous player and business needs in; games, engines and pipelines out."],
        ["SPEC", "Write specs that carry the intent", "For dev teams, math models and AI agents alike, so the work comes back right."],
        ["TELL", "Narrativize complex systems", "Give a system a story so the team building it and the players using it both understand it."],
        ["LEAD", "Direct people and AI agents", "About 40 artists plus a dev team; now scoped, task-specific coding agents."]
      ];
      return '<p class="kicker">What I do</p><div class="moves">' + moves.map(function (m) {
        return '<div class="move"><span class="k">' + m[0] + '</span><div><b>' + m[1] + '</b><span>' + m[2] + '</span></div></div>';
      }).join("") + '</div>';
    }
    if (id === "bts") {
      return '' +
        '<div class="prose"><p class="kicker">Experience</p>' +
        '<h3>Betsoft Gaming</h3>' +
        '<p class="meta">Online casino games · Remote (company based in Cyprus) · 2001–present</p>' +
        '<p>Managed the full product line from the start, through Diamond Games and Diamond Digital Systems and the acquisition by Betsoft, with the product line and team kept intact.</p>' +
        '<div class="roles">' +
          '<span class="role is-now"><b>Head of Marketing Art</b> · current</span>' +
          '<span class="role"><b>Head of Product</b> · 2019–2025</span>' +
          '<span class="role"><b>Product PM Lead</b> · before 2019</span>' +
        '</div>' +
        '<p class="earlier">Earlier: banner design, art direction, game design, product management, product lead</p>' +
        '<div class="open-row"><p class="kicker">Case files</p><p>The resume list below is unchanged. These three lines are the files.</p><p class="see-row">' +
          '<button type="button" class="linkish" data-open="art">ART · Art pipeline</button>' +
          '<button type="button" class="linkish" data-open="rsp">RSP · Responsive engine</button>' +
          '<button type="button" class="linkish" data-open="tbk">TBK · Take the Bank</button>' +
        '</p></div>' +
        '<ul>' +
          '<li><b>Scaled production from one game every six months to 32 games a year</b> by designing and owning the production pipeline. <button type="button" class="linkish" data-open="art">ART</button></li>' +
          '<li><b>Saved a failing roadmap</b> by building Take the Bank and Coins of Ra from unused assets. Both became top performers. <button type="button" class="linkish" data-open="tbk">TBK</button></li>' +
          '<li><b>Lifted average rounds per session from about 60 to 100–120</b> on titles I designed, at a time when the line as a whole has only recently held above 100.</li>' +
          '<li><b>Wrote the full product spec for a new responsive game engine</b> (around 2020) and owned it through delivery. One design replaced separate mobile and desktop codebases, scaling from desktop down to a mini mode; after years of backporting, nearly all of Betsoft’s games now run on it. <button type="button" class="linkish" data-open="rsp">RSP</button></li>' +
          '<li><b>Led about 40 artists plus the dev team</b> through one point of contact, running team management and cross-department communication.</li>' +
          '<li><b>Led original concept titles</b> including Sugarpop, Whospunit and Towers of Fortuna, and learned where a strong concept needs the math model to carry it.</li>' +
          '<li><b>Worked every role in the slot pipeline except writing code and math models,</b> and wrote the specs for both.</li>' +
        '</ul></div>';
    }
    if (id === "blt") {
      return '' +
        '<div class="prose"><p class="field-note">March 2026–present · self-taught</p>' +
        '<h3>Built and tested work</h3>' +
        '<div class="open-row"><p class="kicker">Open the work</p><p>The list below stays as written. These open the case files and the longer cards.</p>' +
          '<p class="see-row"><span class="kicker">Files</span> ' +
            '<button type="button" class="linkish" data-open="dxe">DXE</button>' +
            '<button type="button" class="linkish" data-open="glc">GLC</button>' +
            '<button type="button" class="linkish" data-open="rdm">RDM</button>' +
            '<button type="button" class="linkish" data-open="pgo">PGO</button>' +
          '</p>' +
          '<p class="see-row"><span class="kicker">Cards</span> ' +
            '<button type="button" class="linkish" data-open="rom">ROM</button>' +
            '<button type="button" class="linkish" data-open="env">ENV</button>' +
            '<button type="button" class="linkish" data-open="rsd">RSD</button>' +
            '<button type="button" class="linkish" data-open="gcp">GCP</button>' +
            '<button type="button" class="linkish" data-open="cab">CAB</button>' +
            '<button type="button" class="linkish" data-open="fnd">FND</button>' +
            '<button type="button" class="linkish" data-open="gtd">GTD</button>' +
            '<button type="button" class="linkish" data-open="med">MED</button>' +
            '<button type="button" class="linkish" data-open="cse">All cases</button>' +
          '</p></div><ul>' +
          '<li><b>ROM operating system:</b> about 20 working apps in about eight months. Each runs its own Python server and works alone, as a website, or inside a full-screen surface with inter-app APIs (file cabinet, IDE, word processor, search). A super search reads metadata across every app. <a href="../index.html">Portfolio</a></li>' +
          '<li><b>DXE Data Exchange Envelope:</b> a provenance-aware container for shared and remixed content, with a passing 49-test suite covering writing and sealing. <button type="button" class="linkish" data-open="dxe">Open DXE</button></li>' +
          '<li><b>RoseDoc:</b> a bundle format, like docx, that keeps metadata with the document. <button type="button" class="linkish" data-open="rdm">Open RDM</button></li>' +
          '<li><b>Glass Compost:</b> a method and app that breaks long chat logs into titled, deep-tagged, value-rated fragments, tracking order so newer beliefs supersede older ones. <button type="button" class="linkish" data-open="glc">Open GLC</button></li>' +
          '<li><b>Pocket Go:</b> Markdown with a small token set and front matter that loads a CSS environment, so each document becomes its own mini website. <button type="button" class="linkish" data-open="pgo">Open PGO</button></li>' +
          '<li><b>be.imported.to:</b> a web builder and host, newly launched; my portfolio runs on it.</li>' +
          '<li><b>Also past prototype:</b> The Great Road Map (roadmaps from step durations, dependencies and a release date, with Kanban, list, Gantt and team views), Reqrep (long-running task tracking for solo devs and AI agents), Abujo (a day planner the AI manages), Mira IDE for my own DSL, and FIND, search across every document in the network.</li>' +
        '</ul></div>';
    }
    return '' +
      '<div class="prose"><h3>Research and skills</h3><ul>' +
        '<li><b>Product and creative craft:</b> product management, product specs, game design, art direction, banner design, production pipelines, team leadership.</li>' +
        '<li><b>Languages and tools:</b> Python and PHP (both self-taught in about eight weeks), JavaScript; hand-coded websites in the late 1990s and early 2000s. Daily work with Claude and Grok as coding agents through CLI tools, Cursor and bot-style harnesses, building data structures, Python and web applications, and game engines; ChatGPT for coding and long-form conversation. I test new assistants side by side as they come out.</li>' +
        '<li><b>Hands-on model behavior work:</b> about two years of intensive daily work with LLMs from the user side. I design, instruct and evaluate task-specific agents, such as a dev agent scoped to one codebase and an archive agent that searches, splits and headlines a large chat-log archive. I steer behavior through instructions, scope and context, not training. <button type="button" class="linkish" data-open="mbo">Open MBO</button></li>' +
        '<li><b>Independent research</b> on consciousness, memory and persistence (since 2019): how context limits, compaction and storage format change what meaning survives.</li>' +
        '<li><b>Also:</b> Biblical Hebrew translation.</li>' +
      '</ul></div>';
  }

  function cartHTML(w) {
    return '<button type="button" class="rl-case shell-' + w.shell + '" data-open="' + w.id + '" style="--julie:' + w.color + ';--rom-c:' + w.color + '">' +
      '<span class="rl-case-shell" aria-hidden="true"></span>' +
      '<span class="rl-case-notch" aria-hidden="true"></span>' +
      '<span class="rl-case-well" aria-hidden="true"></span>' +
      '<span class="rl-case-badge">' + w.code + '</span>' +
      '<span class="rl-case-label"><span class="rl-case-label-main">' + w.plate + '</span></span>' +
      '<span class="rl-case-sku">' + w.code + '</span>' +
      '<span class="rl-case-shutter" aria-hidden="true"></span>' +
      '<span class="rl-case-pins" aria-hidden="true"></span>' +
      '</button>';
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function activeLens() {
    var lenses = window.IOX_LENSES || [];
    var id = "creative";
    try { id = sessionStorage.getItem("iox-lens") || "creative"; } catch (e) {}
    for (var i = 0; i < lenses.length; i++) if (lenses[i].id === id) return lenses[i];
    return lenses[0] || { id: "creative", name: "Creative", blurb: "", cards: [] };
  }

  function launcherBody() {
    var lens = activeLens();
    var lenses = window.IOX_LENSES || [];
    var carts = (lens.cards || []).map(function (id) { return byId[id]; }).filter(Boolean);
    var samples = ["art", "rsp", "tbk", "dxe", "glc", "rdm"].map(function (id) { return byId[id]; }).filter(Boolean);
    return '<p class="kicker">Launcher</p>' +
      '<h3 class="who-name" style="font-size:28px">Case studies</h3>' +
      '<div class="lens-bar" role="tablist" aria-label="Portfolio lenses">' + lenses.map(function (item) {
        return '<button type="button" role="tab" data-lens="' + esc(item.id) + '" aria-selected="' + (item.id === lens.id ? "true" : "false") + '">' + esc(item.name) + '</button>';
      }).join("") + '</div>' +
      '<p class="board-intro">' + esc(lens.blurb) + ' A shared link such as #dxe still opens that file directly.</p>' +
      '<div class="case-shelf">' + carts.map(cartHTML).join("") + '</div>' +
      '<p class="sample-row"><span class="kicker">Case files</span> ' + samples.map(function (w) {
        return '<button type="button" class="linkish" data-open="' + w.id + '">' + esc(w.code) + '</button>';
      }).join(" ") + '</p>';
  }

  function cardBody(c) {
    var checks = (c.checks || []).map(function (line) {
      return '<p class="check-line"><span class="check">[check]</span> ' + esc(line) + '</p>';
    }).join("");
    var quote = c.quote
      ? '<blockquote class="pull"><p>' + esc(c.quote) + '</p>' +
        (c.quoteFrom ? '<cite>' + esc(c.quoteFrom) + '</cite>' : '') + '</blockquote>'
      : '';
    var parts = [
      ["The usual way", c.usual],
      ["What bothered her", c.bother],
      ["Her version", c.version],
      ["What it shows", c.shows]
    ];
    var grid = '<div class="case-grid' + (c.flagship ? ' is-flag' : '') + '">' + parts.map(function (p) {
      return '<section class="callout"><h4>' + p[0] + '</h4><p>' + esc(p[1]) + '</p></section>';
    }).join("") + '</div>';
    var see = (c.see || []).map(function (id) { return byId[id]; }).filter(Boolean);
    var seeHtml = see.length
      ? '<p class="see-row"><span class="kicker">See also</span> ' + see.map(function (w) {
          return '<button type="button" class="linkish" data-open="' + w.id + '">' + esc(w.code) + ' · ' + esc(w.title) + '</button>';
        }).join(" ") + '</p>'
      : '';
    var site = c.site
      ? '<p class="card-site"><a class="dex-btn" href="' + esc(c.site.href) + '">' + esc(c.site.label) + '</a></p>'
      : '';
    return '<p class="kicker">' + (c.flagship ? 'Flagship' : 'Case') + '</p>' +
      '<h3 class="card-title">' + esc(c.title) + '</h3>' +
      '<p class="lede">' + esc(c.lede) + '</p>' +
      checks + quote + grid + seeHtml + site;
  }

  function paneFor(w) {
    if (w.kind === "case") return caseBody(w);
    if (w.kind === "card") return cardBody(w.card);
    if (w.kind === "board") return boardBody();
    if (w.kind === "world") return worldBody(w);
    if (w.kind === "launcher") return launcherBody();
    return studioBody(w.id);
  }

  function pillHTML(w, extra) {
    return '<button type="button" class="srf-pill' + (extra || "") + '" data-open="' + w.id + '" style="--rom-c:' + w.color + '">' +
      '<span class="srf-pill-code">' + w.code + '</span>' +
      '<span class="srf-pill-name">' + (w.tab || w.name) + '</span></button>';
  }

  function render() {
    var shelf = document.getElementById("desk-shelf");
    var windows = document.getElementById("windows");
    shelf.innerHTML = WINS.filter(function (w) { return w.slot === "desk" || w.group === "studio"; }).map(cartHTML).join("");
    windows.innerHTML = WINS.map(function (w, i) {
      var left = 24 + (i % 5) * 22;
      var top = 18 + (i % 4) * 18;
      return '<section class="win" data-win="' + w.id + '" data-kind="' + w.kind + '" id="win-' + w.id + '" style="left:' + left + 'px;top:' + top + 'px" aria-label="' + w.title + '">' +
        shellHead(w) + '<div class="pane">' + paneFor(w) + '</div></section>';
    }).join("");
    document.querySelector("#skin-btn .tool-ico").innerHTML = ICON.skin;
    document.getElementById("more-ico").innerHTML = ICON.more;
    renderSkinMenu();
    paintSkinLabel();
  }

  function swatch(colors) {
    return '<span class="swatch" aria-hidden="true">' + colors.map(function (c) {
      return '<i style="background:' + c + '"></i>';
    }).join("") + '</span>';
  }

  function renderSkinMenu() {
    var menu = document.getElementById("skin-menu");
    var html = "";
    (window.IOX_SKINS || []).forEach(function (skin) {
      if (skin.tints) {
        skin.tints.forEach(function (tint) {
          html += '<button type="button" role="menuitemradio" data-skin="' + skin.id + '" data-tint="' + tint.id + '">' +
            swatch(tint.preview) + '<span>' + skin.name + ' · ' + tint.name + '</span></button>';
        });
      } else {
        html += '<button type="button" role="menuitemradio" data-skin="' + skin.id + '" data-tint="">' +
          swatch(skin.preview) + '<span>' + skin.name + '</span></button>';
      }
    });
    var note = window.IOX_SKIN && window.IOX_SKIN.chosen
      ? "Kept for this tab. A new tab picks at random again."
      : "This visit picked a skin at random. Choose one to keep it for this tab. A reload without a choice picks again.";
    html += '<p class="menu-note">' + note + '</p>';
    menu.innerHTML = html;
    markSkinCurrent();
  }

  function currentTint() {
    return document.documentElement.getAttribute("data-dsc-tint") || "";
  }

  function markSkinCurrent() {
    var id = document.documentElement.getAttribute("data-theme");
    var tint = currentTint();
    document.querySelectorAll("#skin-menu button").forEach(function (btn) {
      var on = btn.getAttribute("data-skin") === id && (btn.getAttribute("data-tint") || "") === tint;
      if (on) btn.setAttribute("aria-current", "true");
      else btn.removeAttribute("aria-current");
    });
  }

  function skinById(id) {
    var list = window.IOX_SKINS || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function paintSkinLabel() {
    var skin = skinById(document.documentElement.getAttribute("data-theme"));
    var label = skin ? skin.name : "Skin";
    var tint = currentTint();
    if (tint) label += " · " + tint.toUpperCase();
    document.getElementById("skin-label").textContent = label;
  }

  function applySkin(id, tint, persist) {
    var skin = skinById(id);
    if (!skin) return;
    if (skin.tints && !tint) tint = skin.tints[0].id;
    if (!skin.tints) tint = "";
    var root = document.documentElement;
    root.setAttribute("data-dsc-skin", skin.code);
    root.setAttribute("data-theme", skin.id);
    root.setAttribute("data-scheme", skin.scheme);
    root.style.colorScheme = skin.scheme;
    if (tint) {
      root.setAttribute("data-dsc-tint", tint);
      root.setAttribute("data-dsc-tints", skin.tints.map(function (t) { return t.id; }).join(" "));
    } else {
      root.removeAttribute("data-dsc-tint");
      root.removeAttribute("data-dsc-tints");
    }
    var tokens = document.getElementById("dsc-tokens");
    tokens.href = skin.dir + "/tokens.css";
    var all = document.getElementById("dsc-all");
    if (skin.all) {
      if (!all) {
        all = document.createElement("link");
        all.rel = "stylesheet";
        all.id = "dsc-all";
        tokens.insertAdjacentElement("afterend", all);
      }
      all.href = skin.dir + "/roms/_all.css";
    } else if (all) {
      all.remove();
    }
    if (persist) {
      try {
        sessionStorage.setItem("iox-skin", skin.id);
        if (tint) sessionStorage.setItem("iox-tint", tint);
        else sessionStorage.removeItem("iox-tint");
      } catch (e) {}
      window.IOX_SKIN = { id: skin.id, name: skin.name, tint: tint, chosen: true, scheme: skin.scheme };
      renderSkinMenu();
    }
    paintSkinLabel();
    markSkinCurrent();
  }

  function paint() {
    var any = false;
    WINS.forEach(function (w) {
      var el = document.getElementById("win-" + w.id);
      var st = state[w.id];
      el.classList.toggle("is-open", st !== "closed");
      el.classList.toggle("is-min", st === "min");
      var focused = focus === w.id && st === "open";
      el.classList.toggle("is-focus", focused);
      if (focused) {
        any = true;
        el.style.zIndex = String(z);
        ensureFrame(el);
      }
    });
    var chips = document.getElementById("open-chips");
    chips.innerHTML = WINS.filter(function (w) {
      return w.id !== "cse" && state[w.id] !== "closed";
    }).map(function (w) {
      var st = state[w.id];
      var extra = st === "min" ? " is-min" : " is-open";
      if (focus === w.id && st === "open") extra += " is-focus";
      return pillHTML(w, extra);
    }).join("");
    var cse = byId.cse;
    var cseBtn = document.getElementById("case-btn");
    var cseState = state.cse;
    cseBtn.className = "srf-pill is-launcher" +
      (cseState === "min" ? " is-min" : cseState === "open" ? " is-open" : "") +
      (focus === "cse" && cseState === "open" ? " is-focus" : "");
    cseBtn.style.setProperty("--rom-c", cse.color);
    cseBtn.setAttribute("aria-pressed", cseState === "open" ? "true" : "false");
    document.getElementById("os").classList.toggle("has-focus", any);
  }

  function ensureFrame(el) {
    var frame = el.querySelector("iframe");
    if (frame && !frame.getAttribute("src")) frame.src = frame.getAttribute("data-src");
  }

  function hashId() {
    var h = (location.hash || "").replace(/^#/, "").toLowerCase();
    return byId[h] ? h : "";
  }

  function setHash(id) {
    var next = "#" + id;
    if (location.hash === next) return;
    history.pushState({ win: id }, "", next);
  }

  function openWin(id) {
    if (!byId[id]) return;
    state[id] = "open";
    focus = id;
    z += 1;
    paint();
    setHash(id);
    closeMenus();
  }

  function onTab(id) {
    if (focus === id && state[id] === "open") {
      state[id] = "min";
      focus = null;
      paint();
      return;
    }
    openWin(id);
  }

  function closeWin(id) {
    state[id] = "closed";
    if (focus === id) focus = null;
    paint();
    if (hashId() === id) history.pushState({}, "", location.pathname + location.search);
  }

  function minWin(id) {
    state[id] = "min";
    if (focus === id) focus = null;
    paint();
  }

  function closeMenus() {
    document.querySelectorAll(".menu").forEach(function (m) { m.hidden = true; });
    document.querySelectorAll("[data-menu]").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
  }

  function toggleMenu(id, btn) {
    var menu = document.getElementById(id);
    var open = menu.hidden;
    closeMenus();
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function tick() {
    var d = new Date();
    var hh = String(d.getHours()).padStart(2, "0");
    var mm = String(d.getMinutes()).padStart(2, "0");
    var clock = document.getElementById("clock");
    clock.textContent = hh + ":" + mm;
    clock.setAttribute("datetime", d.toISOString());
  }

  function onPointerDown(e) {
    var capBtn = e.target.closest("[data-act]");
    if (capBtn) return;
    var win = e.target.closest(".win");
    if (!win || !e.target.closest(".dex-shell")) return;
    if (narrowQ.matches) return;
    if (e.button !== 0) return;
    var desk = document.getElementById("desk").getBoundingClientRect();
    var rect = win.getBoundingClientRect();
    drag = {
      win: win,
      dx: e.clientX - rect.left,
      dy: e.clientY - rect.top,
      desk: desk
    };
    win.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e) {
    if (!drag) return;
    var x = e.clientX - drag.dx - drag.desk.left;
    var y = e.clientY - drag.dy - drag.desk.top;
    x = Math.max(0, Math.min(x, drag.desk.width - 120));
    y = Math.max(0, Math.min(y, drag.desk.height - 48));
    drag.win.style.left = x + "px";
    drag.win.style.top = y + "px";
  }

  document.addEventListener("click", function (e) {
    var menuBtn = e.target.closest("[data-menu]");
    if (menuBtn) {
      toggleMenu(menuBtn.getAttribute("data-menu"), menuBtn);
      return;
    }
    var skinBtn = e.target.closest("[data-skin]");
    if (skinBtn) {
      applySkin(skinBtn.getAttribute("data-skin"), skinBtn.getAttribute("data-tint") || "", true);
      closeMenus();
      return;
    }
    var lensBtn = e.target.closest("[data-lens]");
    if (lensBtn) {
      try { sessionStorage.setItem("iox-lens", lensBtn.getAttribute("data-lens")); } catch (err) {}
      var csePane = document.querySelector('#win-cse .pane');
      if (csePane) csePane.innerHTML = launcherBody();
      return;
    }
    var tabBtn = e.target.closest("[data-casetab]");
    if (tabBtn) {
      var win = tabBtn.closest(".win");
      var name = tabBtn.getAttribute("data-casetab");
      win.querySelectorAll("[data-casetab]").forEach(function (b) {
        b.setAttribute("aria-selected", b === tabBtn ? "true" : "false");
      });
      win.querySelectorAll("[data-panel]").forEach(function (p) {
        p.hidden = p.getAttribute("data-panel") !== name;
      });
      return;
    }
    var act = e.target.closest("[data-act]");
    if (act) {
      var host = act.closest(".win");
      var id = host.getAttribute("data-win");
      if (act.getAttribute("data-act") === "close") closeWin(id);
      else minWin(id);
      return;
    }
    var opener = e.target.closest("[data-open]");
    if (opener) {
      if (opener.classList.contains("srf-pill")) onTab(opener.getAttribute("data-open"));
      else openWin(opener.getAttribute("data-open"));
      return;
    }
    if (!e.target.closest(".menu")) closeMenus();
  });

  document.getElementById("windows").addEventListener("pointerdown", function (e) {
    var win = e.target.closest(".win");
    if (!win) return;
    var id = win.getAttribute("data-win");
    var control = e.target.closest("a, button, input, textarea, select");
    if (!control) {
      if (focus !== id || state[id] !== "open") openWin(id);
      else { z += 1; win.style.zIndex = String(z); }
    }
    onPointerDown(e);
  });
  document.getElementById("windows").addEventListener("pointermove", onPointerMove);
  document.getElementById("windows").addEventListener("pointerup", function () { drag = null; });
  document.getElementById("windows").addEventListener("pointercancel", function () { drag = null; });

  function showHashed(closeOthers) {
    var id = hashId();
    if (!id) {
      if (!closeOthers) return;
      WINS.forEach(function (w) { state[w.id] = "closed"; });
      state.who = "open";
      focus = "who";
    } else {
      if (closeOthers) WINS.forEach(function (w) { state[w.id] = "closed"; });
      state[id] = "open";
      focus = id;
    }
    z += 1;
    paint();
  }

  window.addEventListener("hashchange", function () { showHashed(false); });
  window.addEventListener("popstate", function () { showHashed(false); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (document.querySelector(".menu:not([hidden])")) { closeMenus(); return; }
      if (focus) closeWin(focus);
    }
  });

  render();
  tick();
  setInterval(tick, 30000);
  var start = hashId();
  if (start) {
    state[start] = "open";
    focus = start;
  } else {
    state.who = "open";
    focus = "who";
  }
  paint();
})();
