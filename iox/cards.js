/* Portfolio cards. Written once. Lenses pick and order them.
   Facts come from the public kitten-lab site, the resume already in this
   shell, or a rom README. Anything not pinned down is marked checks. */
(function () {
  var C = [
    {
      id: "edn", code: "EDN", title: "Endless Door Network", plate: "Endless Door", tab: "Doors",
      color: "#1858c8", flagship: true, tags: ["creative"],
      checks: ["Named in the fill brief. No public page for this title yet."],
      lede: "A fake television network whose programs are standalone fragments. You do not tune a schedule. You shuffle, and a door opens onto one piece.",
      usual: "A series asks you to start at episode one and stay. Worldbuilding is a wiki you read beside the show, or a season that withholds the map until you have paid for the middle.",
      bother: "A long serial makes the world a debt. Miss a week and the door locks. The interesting part, a single room with its own rules, gets buried under continuity.",
      version: "Each fragment is a finished object: a short playable or watchable piece with its own door. The network is the shelf that shuffles them. Order is a suggestion, not a lock. A fragment can cite another fragment the way a channel cites a rerun, without requiring you to have seen it.",
      shows: "Worlds can be authored as a catalog of complete pieces instead of a funnel. A hiring reader can open one door and meet the idea without a season pass.",
      see: ["frg", "imp"]
    },
    {
      id: "rdw", code: "RDW", title: "The red wire world", plate: "Red wire", tab: "Wire",
      color: "#c01830", flagship: true, tags: ["creative"],
      checks: ["The fill brief groups Kat Moire, Cassandra, and the wolf as one world. The public site currently shows Cassandra’s desk and Moire Arcana as separate projects."],
      lede: "A world held on a single red wire: Kat Moire, Cassandra, and a wolf. The wire is the continuity. You can pick it up in a desk, an oracle, or a case board without starting the story over.",
      usual: "A fictional universe ships as one canon document. Characters live in a series bible. Crossing from a desk theme into a card game means explaining the bible again.",
      bother: "A bible goes stale the moment a scene contradicts it, and the contradiction is often the interesting part. People meet Cassandra at a burgundy desk and Kat Moire in an oracle and never see that they share a wire.",
      version: "The red wire is a link type, not a chapter order. Cassandra’s desk is one seat on it. Moire Arcana, the public oracle of frameworks interfering with frameworks, is another. The wolf is a third presence on the same wire. Scenes can be shuffled. The wire is what you follow when you want the connection.",
      shows: "Fiction can be built as linked seats and objects, the same way the software is built as linked roms. The public desk and the public oracle are already two seats. Whether they are one world is the open question on this card.",
      see: ["frg", "kdt"],
      site: { href: "../work/moire-arcana.html", label: "Moire Arcana on this site" }
    },
    {
      id: "frg", code: "FRG", title: "The Forgetting House", plate: "Forgetting", tab: "House",
      color: "#5a18b8", flagship: true, tags: ["creative", "game"],
      lede: "A card game of amnesia. Identity is not a character sheet you are handed. It is a puzzle you rebuild from what the house still has.",
      quote: "If Terminal Prolog asks whether a mind can start, this asks whether it can be rebuilt. A non-linear card puzzle about reconstructing identity from fragments left behind after collapse.",
      quoteFrom: "The Forgetting House, on this site",
      usual: "A rogue-like hands you a build and asks you to keep it alive. Memory is a log of what you already did. Losing the log is a failure state.",
      bother: "Overflow does not feel like a high score running out. It feels like the record is still in the room and you cannot tell which piece is you. A lecture about that would tidy it. A game can make you sort the pieces.",
      version: "The house keeps fragments. Play is reconstruction: which card still belongs, which card is a story the house told about you, which card you will carry out. Her status line, kept as she wrote it: “The public repository is the core specification, not a shipped client.” Paused or slow is not absent.",
      shows: "Forgetting can be a rule of play instead of a punishment. The same interest shows up in the software as order, supersession, and not treating every old note as still true.",
      see: ["edn", "gcp", "kdt"],
      site: { href: "../work/forgetting-house.html", label: "The Forgetting House page" }
    },
    {
      id: "imp", code: "IMP", title: "be.imported neighborhood", plate: "Imported", tab: "Neighborhood",
      color: "#c87810", flagship: false, tags: ["creative"],
      checks: ["The resume says be.imported.to is a web builder and host. The ARG and the pseudo-GeoCities neighborhood are in the fill brief, not on a public page yet."],
      lede: "A host where a page can be a house. The known part is a web builder. The draft part is a neighborhood: small sites that know each other, dressed like an early personal web, played like an ARG.",
      quote: "be.imported.to: a web builder and host, newly launched; my portfolio runs on it.",
      quoteFrom: "Resume, in this shell",
      usual: "A portfolio is one site with a navigation bar. A host is a dashboard. Neighborhoods, if they exist, are a social network beside the pages.",
      bother: "A dashboard hides the pleasure of arriving somewhere. Early personal sites were already rooms. You could tell whose house you were in from the wallpaper. A modern host sands that off, then adds a feed so you never have to visit.",
      version: "The builder is the practical layer: pages that can be published. The neighborhood draft treats those pages as addresses you walk between. An ARG layer would mean the links are also clues, not only a menu. The public Kitten Lab link on the Anthropic page already points at a homestead address on that host.",
      shows: "Publishing can be a place, not only a file drop. The software roms and the fictional doors want the same thing: an address you can hand someone.",
      see: ["edn", "rom"],
      site: { href: "https://be.imported.to/homestead-island/kitten-lab/", label: "The homestead link already on the Anthropic page" }
    },
    {
      id: "ads", code: "ADS", title: "Astral Dreamspace", plate: "Astral", tab: "Dream",
      color: "#a070ff", flagship: false, tags: ["creative"],
      checks: ["Named in the fill brief. The public Dream Gardener page is a different project (a cozy cultivation game). This card does not merge them."],
      lede: "A space for dreams as a place you can re-enter, not a journal entry that scrolls away. The card is a draft of that idea. It is not a claim that a client shipped.",
      usual: "Dreams get written down in a note, or used as flavor text on a loading screen. The space itself is not a system. You cannot go back to a room and find it changed by what you did last time.",
      bother: "A note flattens a dream into a paragraph. The useful part is often the layout: which room was next to which, what repeated, what refused to stay put.",
      version: "Astral Dreamspace would keep the layout. Return is a feature. A later visit can find the furniture moved because of a choice, the way a game world remembers you, without requiring a combat loop.",
      shows: "The same design question as the desks and the Forgetting House: persistence without a single official story of who you are.",
      see: ["frg", "srf"]
    },
    {
      id: "tmm", code: "TMM", title: "Tiny Mirror Manuals", plate: "Mirrors", tab: "Manuals",
      color: "#6a90b0", flagship: false, tags: ["creative"],
      checks: ["Named in the fill brief. No public manual under this title was found."],
      lede: "Small manuals that teach by reflecting the reader’s last move, instead of a chapter that assumes a blank beginner.",
      usual: "A manual is a sequence. Page one assumes you have not touched the thing. By page four you are skimming, because the book cannot see what you already did.",
      bother: "People arrive mid-task. A linear manual either insults them or abandons them. The help that would have mattered was a mirror of the screen they already have open.",
      version: "A tiny mirror manual is scoped to one object or one verb. It shows the move you just made beside the move the object expected. Short enough to sit on the thing itself, the way a rom’s help sits beside the rom instead of in a separate PDF.",
      shows: "Documentation can be a component of the object. That is the same instinct as keeping a spec, a note, and a search result next to the work, not in another building.",
      see: ["wbs", "bab"]
    },
    {
      id: "wbs", code: "WBS", title: "World Builder Studio", plate: "World Builder", tab: "Studio",
      color: "#189878", flagship: true, tags: ["game", "creative"],
      checks: ["The public site calls AIDM the game on this engine. The studio README says AIDM, in the fiction, is a narrative agent, and the tool is World Builder Studio. Both sentences are left standing."],
      lede: "A game-making and game-playing platform for single-player, MUD-like text adventures. One kernel, a text interface, and a browser face on top of it. Making a world and walking it are the same program.",
      quote: "This is a game engine. You inhabit it — rooms, beings, materials, history — with a model in the world, not a chatbot beside the work.",
      quoteFrom: "World Builder Studio, on this site",
      usual: "A creator tool exports a game. A player tool loads the export. The author and the player are different programs, and the interesting verbs (dig a room, walk into it) get split across them.",
      bother: "The split hides the loop that makes a text world good: write a place, step into it, notice the sentence is wrong, step back. A chatbot beside the document can suggest prose. It cannot be standing in the room.",
      version: "World Builder Studio keeps one world file and three faces. Studio is the builder, with the authoring verbs. Play is the same engine with an allowlist, and it walks a copy so a play session does not overwrite the work. Office aims the same kernel at tickets and a roadmap instead of a tavern. Places, people, objects, and feelings are virtual entities. An instance is one of those entities, here and now. Links between places can be spatial, or temporal, or narrative. The browser face starts on a file screen: make a world or open one, then choose Builder or Play. The room, the paths, and the inventory are buttons. The prompt still takes a verb.",
      shows: "A text adventure platform can be a studio and a game at once. Play running inside the creator tool is the point, descended from the AIDM Studio idea of a studio you also inhabit. Books written elsewhere can be objects in that world. That hook is BUILD-A-BOOK.",
      see: ["bab", "fco", "rom"],
      site: { href: "../work/world-builder-studio.html", label: "World Builder Studio page" }
    },
    {
      id: "fco", code: "FCO", title: "First Colony", plate: "First Colony", tab: "Colony",
      color: "#c87810", flagship: true, tags: ["game"],
      checks: ["The Mars farm, fab, and rocket loop is from the rom README, not from a public Kitten Lab page yet."],
      lede: "A web rom prototype: an isometric pixel-art colony. Land, grow food, fabricate, and ship. The page is the game. Missing art falls back to a placeholder of the same size, so the loop can be played before the drawings are finished.",
      usual: "A prototype waits on final art, or it ships a greybox that will be thrown away. Touch, save slots, and the camera are treated as polish for a later build.",
      bother: "A greybox teaches the wrong game, because scale and silhouette are the game. A build that cannot be played on a phone also lies about whether the loop fits a hand.",
      version: "Sprites that are not in the manifest yet draw as placeholders at the same anchor, so layout does not jump when art arrives. Progress sits in lettered browser save slots. A new colony starts farm-first: place the pad, then the habitat and the crops, and open the factory after the first shipment. On a short or narrow window the chrome collapses to a thin strip so the map keeps the space. Pinch zooms. A tap still hits the tile under the finger after the camera moves.",
      shows: "A prototype can be the real interface, not a slide of the real interface. The art pipeline and the playable page are the same object.",
      see: ["wbs", "hma", "crt"]
    },
    {
      id: "che", code: "CHE", title: "Chester’s", plate: "Chester", tab: "Imports",
      color: "#7a0018", flagship: true, tags: ["game", "creative"],
      checks: ["The public pages describe Chester’s Toy Box, an import shop. A Godot vertical slice is in the fill brief and was not found as a public page."],
      lede: "Chester’s Imports delivers what was never sent. On the public site that is a toy box of stations: an injector that forces a letter in from outside, an encoder, an import desk. The shop is the fiction. The mechanic is receiving an object that did not ask to arrive.",
      usual: "A narrative game gives you a quest item the plot already expected. Import is a menu. Provenance is flavor text.",
      bother: "If everything that arrives was requested, the player never feels the shop’s actual job. The interesting case is a delivery with a missing sender, and a station that has to decide whether to accept it.",
      version: "The public toy box splits the job into tools. Her line for the Injector: “The Injector forces a letter into a station from outside. Provenance optional.” Import Station is the sibling that brings material in. A Godot vertical slice is in the fill brief and is not on the site yet. The itch shop under Chester’s Imports is the public storefront.",
      shows: "A studio can prototype a distribution fantasy as tools, not only as a trailer. The same receive-and-record problem shows up in the software as provenance on a document.",
      see: ["env", "imp", "kdt"],
      site: { href: "../work/chesters-toy-box.html", label: "Chester’s Toy Box page" }
    },
    {
      id: "kdt", code: "KDT", title: "Kitten Detective", plate: "Detective", tab: "Cases",
      color: "#e24b4b", flagship: false, tags: ["game"],
      checks: ["The fill brief also says Big Case Detective Agency. The rom is titled Kitten Detective. This card uses the rom’s name."],
      lede: "A play layer for cases: point-and-click rooms, and testimony you can press. A case is a folder of the same document packages the cabinet tools already edit. The reader plays. It does not silently rewrite the case.",
      usual: "An adventure game stores rooms in a proprietary scene file. Dialogue lives in another tool. The writing and the playable room drift apart, and only a programmer can put them back.",
      bother: "If the case is not the same object the writer is editing, every fix is a translation. Testimony that cannot be walked back to a page is just a script.",
      version: "Cases are folders of rosedoc packages, the same packages DATBOX can open. A room has a build mode: place zones and objects in the room itself. Art has a sized box per room, character, and piece of evidence, so a drawing drops into a known frame. Play state stays in the browser. Build mode is the only writer, and a test play uses its own save so it does not replace Continue.",
      shows: "A narrative game can be a reader of the studio’s real documents. The cabinet is not a wiki beside the game. It is the case file.",
      see: ["cab", "rsd", "rdw"]
    },
    {
      id: "bab", code: "BAB", title: "BUILD-A-BOOK", plate: "Build a book", tab: "Books",
      color: "#d02878", flagship: false, tags: ["game", "software"],
      checks: ["The rom is a pocket notebook of cloth books. Feeding those books into World Builder Studio as in-world reading is the fill brief’s intent, not a sentence in the notebook README."],
      lede: "A shelf of cloth books. Open one, turn pages, edit the source, and read the rendered page. The book on disk is a folder of pages, so another program can pick the same folder up and put it in a room.",
      usual: "In-game books are strings inside the engine. A notebook app is a different product. Moving a page from the notebook into the game is an export, and the export goes stale.",
      bother: "Authors already have a place they like to write. Asking them to retype it into a dialogue box splits the book from the world it is supposed to live in.",
      version: "Each notebook is a .bok folder: book.md plus a pages folder. Edit is plain text. The view renders headers, emphasis, code, and checkboxes, and a checkbox toggles without opening the editor. The brief’s next step, marked above, is those same pages as objects you can read inside World Builder Studio.",
      shows: "Readable fiction does not need its own database. A folder of pages is enough for a notebook and enough for a world.",
      see: ["wbs", "rsd", "tmm"]
    },
    {
      id: "hma", code: "HMA", title: "Head of Marketing Art", plate: "Marketing art", tab: "Betsoft",
      color: "#e24b4b", flagship: true, tags: ["slot"],
      checks: ["Playtest and QA reporting is named in the fill brief. The resume in this shell lists the pipeline, Take the Bank, Coins of Ra, and the engine spec, and does not use those words."],
      lede: "The art-lead job at Betsoft, read as a system: image sets for games, a pipeline other people can run, and a way to look at play instead of only at pictures.",
      quote: "Scaled production from one game every six months to 32 games a year by designing and owning the production pipeline.",
      quoteFrom: "Resume, in this shell",
      usual: "Marketing art for a slot title is a stack of banners made late, one size at a time, by whoever is free. The game and the pictures of the game are different departments that meet at the end.",
      bother: "A picture made after the game is finished cannot change the game. A pipeline that only the art lead can operate stops when that person is in a playtest. And a playtest that is not written down becomes a mood in a meeting.",
      version: "The work was the pipeline, not a single set of banners. One production line, owned end to end, is what the resume credits for the jump from a game every six months to 32 games a year. The same years include writing the spec for a responsive engine so one design could scale from a desktop layout down to a mini mode, and building Take the Bank and Coins of Ra out of assets that were already in the building when a roadmap was failing. Playtest and QA reporting belongs in that picture as the loop that tells the pictures whether the game is actually being played.",
      shows: "An art lead who can specify the pipeline, not only approve the frames. The systems work elsewhere on this desk, skins, windows, cartridges, is the same habit pointed at software.",
      see: ["crt", "dxk", "fco", "art"],
      site: { href: "../work/great-road-mapper.html", label: "Great Road Mapper, a related planning tool on this site" }
    },
    {
      id: "srf", code: "SRF", title: "The Surface desk", plate: "Surface", tab: "Surface",
      color: "#6a8cff", flagship: true, tags: ["slot", "software"],
      checks: ["The Surface README still says draft, needs review. It describes an infinite canvas you pan and zoom. The public Desk World pages show three dressed desks, and do not use the words infinite canvas."],
      lede: "A desktop where every program is a window on one canvas, and the canvas can be zoomed. The dressed version on the public site is Desk World: Sophia, Cassandra, and Ava, three ways to sit at the same idea.",
      quote: "A desktop environment dressed as a desk. Run ROMs, write notes, organize your papers, and send material between desks or into your pocket internet.",
      quoteFrom: "Desk World, on the Kitten Lab home page",
      usual: "An operating system is a window manager plus a dock. Applications are installed separately. The desktop picture is wallpaper. Zoom, if it exists, zooms one window, not the room.",
      bother: "A dock of icons does not show the work. You cannot see that the notes, the search, and the game are one desk until you have opened all three and arranged them by hand, and the arrangement dies when you close the lid.",
      version: "The Surface keeps the arrangement. Roms open as windows on a canvas you can pan and zoom, so a cluster of tools can sit together at a scale that makes sense for the task. Skins restyle the chrome from shared roles, which is why one desk can look like paper, phosphor, or a notebook without each app inventing its own title bar. Desk World is the public invitation to that idea: green, burgundy, and blue seats, with mail and a fax so a paper can leave the desk.",
      shows: "A slot studio already thinks in cabinets, glass, and a floor you walk. A desktop that behaves like a floor is legible to that culture, and it is also a real place to put the tools.",
      see: ["rom", "crt", "dxk"],
      site: { href: "../desk-world/index.html", label: "Desk World" }
    },
    {
      id: "crt", code: "CRT", title: "ROM carts", plate: "Carts", tab: "Carts",
      color: "#4a5058", flagship: true, tags: ["slot", "software"],
      lede: "The launcher object is a cartridge, not an icon. A cart has a lip, a label, a code, and a row of contacts. Picking one up is the whole explanation of what an app is.",
      usual: "A launcher is a grid of rounded icons and names. The icon is a picture of the app. Installing is a store button. Nothing in the picture tells you the app is a thing you seat in a machine.",
      bother: "An icon does not show that these programs are meant to be swapped, skinned, and opened alone or together. A list of names looks like settings. A cartridge looks like a choice you can hold.",
      version: "Two cases from the real launcher: classicboi, the gray shell, and julie, the same shell in a candy color. The label carries the name. A short code sits on the lip and again above the contacts. The desktop of this portfolio uses those carts as the links. The taskbar uses a different object, the Surface pill: one chip, all caps, code and name in the same piece, and only while the window is open.",
      shows: "Presentation is part of the system. A studio that sells games as objects already understands a cart. Using that object for software is a design argument, not a costume.",
      see: ["srf", "hma", "rom"]
    },
    {
      id: "dxk", code: "DXK", title: "DEX DARK standards", plate: "DEX DARK", tab: "Tokens",
      color: "#6a8cff", flagship: false, tags: ["slot", "software"],
      lede: "A skin is a list of jobs, not a stylesheet each app copies. DEX DARK is the dark default: the canonical token list every other skin answers.",
      usual: "Each screen hard-codes its colors. A dark mode is a second copy of the screen. A third app invents a third gray.",
      bother: "When the title bar, the button, and the paper are three different inventions, a studio cannot change the house style. Someone has to touch every screen. The screens drift, and drift is how a brand dies in the tools employees actually use.",
      version: "DEX DARK defines the tokens: caption, ink, paper, accent, type, radius, shadow. Other skins, including the light desk, the notebook, the detective file, phosphor, and Pocket WWW, fill the same names. A later layer, the roles, says which token does which job, so a title bar and a card can swap without the app knowing the palette. Maker accents, a few house colors for groups of roms, are allowed to tint a card without repainting the whole system.",
      shows: "An art lead’s standards document can be executable. The portfolio you are looking at is wearing that system. Change the skin and the carts, the chips, and the windows move together.",
      see: ["srf", "crt", "skb"]
    },
    {
      id: "rom", code: "ROM", title: "Pocket ROM network", plate: "ROM network", tab: "Network",
      color: "#6a8cff", flagship: true, tags: ["software"],
      lede: "IOX OS is a network of small web programs. Each rom can run alone, in a browser, or as a window on the Surface. They share search, documents, and a skin language. None of them has to become a module inside one giant app.",
      quote: "Each runs its own Python server and works alone, as a website, or inside a full-screen surface with inter-app APIs (file cabinet, IDE, word processor, search).",
      quoteFrom: "Resume, in this shell",
      usual: "A studio’s tools are plugins of one suite, or a pile of unrelated websites. Sharing data means an account and an API team. Turning a tool off means hoping the suite still boots.",
      bother: "A suite rots from the middle. A tool that cannot be opened by itself cannot be tested by itself, and a bot that has to live inside the suite inherits the suite’s whole mess.",
      version: "A rom is a folder with a manifest: a title, a code, a window size, a way to start. Deck Host seats it. The Surface opens it as a window. The same page can be opened alone. File cabinets, search, notebooks, and games are peers. They meet through documents and through search, not through a shared process that knows everyone’s business.",
      shows: "Small tools can be a system without becoming a platform you are afraid to change. That is the practical answer to a stack of internal apps that only one person understands.",
      see: ["srf", "fnd", "crt"],
      site: { href: "../deck-host/index.html", label: "Deck Host" }
    },
    {
      id: "rsd", code: "RSD", title: "Rosedoc", plate: "Rosedoc", tab: "Format",
      color: "#5a18b8", flagship: true, tags: ["software"],
      checks: ["The folder layout is from an internal draft that still says it needs review. This card describes the idea, not a claim that every rom has migrated."],
      lede: "A document format that keeps the writing and the metadata in one folder, the way a docx is one file. The difference is that the folder is plain text, so a person and a script can both read it.",
      quote: "A bundle format, like docx, that keeps metadata with the document.",
      quoteFrom: "Resume, in this shell",
      usual: "The page is a file. The tags are in a database. The notes about the page are in another tool. Search finds whichever copy it was pointed at.",
      bother: "Split metadata is how a rename loses the notes, and how two cabinets disagree about the same page. An agent asked to “use the document” does not know which of the copies is the document.",
      version: "A rosedoc is a folder. One file is the page. Another is identity. Others hold the cabinet metadata and the notes, under fixed names, so a search can find every note without guessing. A bin is a folder of those documents plus a small file that says what the folder accepts and how to show it. A host that does not understand the extra file still sees ordinary documents. The public sample file on this desk is RDM. This card is the longer draft of the same idea.",
      shows: "The unit of work can travel. Copy the folder and you copied the page, the tags, and the notes. That is what makes a network of small apps possible.",
      see: ["rdm", "cab", "gcp", "bab"]
    },
    {
      id: "cab", code: "CAB", title: "Cabinets and DATBOX", plate: "Cabinets", tab: "Cabinets",
      color: "#7a0018", flagship: true, tags: ["software"],
      lede: "A cabinet is a way of looking at the same papers. DATBOX is a house for those ways: decks of documents in columns, not three separate products and not one desk that does everything.",
      quote: "World chunks are materials. They need a specialized bag, not three separate companies and not a mega desk.",
      quoteFrom: "DATBOX, on this site",
      usual: "Notes, lore, prompts, and references each grow an app. The apps do not agree on what a card is. Moving a card means exporting.",
      bother: "The split is the problem the format was invented to solve. If each cabinet stores its own copy, the copies diverge, and the person maintaining them becomes the integration layer.",
      version: "Two public versions of the idea, kept separate. Pocket Go puts cabinets beside one page: BIOS edits the room, and a librarian, a detective, and others are perspectives, not other websites. DATBOX, on its own page, is the house for lore, shots, and prompts, “saved in a format meant to be imported later into a place you can walk.” The pocket DATBOX is a column view of the same rosedoc folders a file cabinet and ROSEDOC MED already read. Kitten Detective reads those packages too, so a case file and a cabinet are not two libraries.",
      shows: "Specialized views do not require specialized storage. One document, several jobs. That is a direct answer to teams that keep a wiki, a ticket tool, and a lore bible and then hire someone to reconcile them.",
      see: ["rsd", "kdt", "med"],
      site: { href: "../work/datbox.html", label: "DATBOX page" }
    },
    {
      id: "gcp", code: "GCP", title: "Glass Compost", plate: "Compost", tab: "Compost",
      color: "#189878", flagship: true, tags: ["software"],
      lede: "A method for a long conversation. Cut it into titled, tagged, rated fragments, and keep the order so a newer belief can replace an older one instead of sitting beside it forever.",
      quote: "A method and app that breaks long chat logs into titled, deep-tagged, value-rated fragments, tracking order so newer beliefs supersede older ones.",
      quoteFrom: "Resume, in this shell",
      usual: "A chat log is an archive. Search finds every time a phrase appeared. Old conclusions and new conclusions are the same kind of hit. A summary written later does not know which lines it replaced.",
      bother: "Models treat the whole log as still true. People do too, when the log is long enough. The failure mode is not forgetting. It is remembering a discarded idea with the same weight as the correction.",
      version: "Compost cuts the log by hand into pieces you can title and tag, and it keeps their order. The public page calls it a room for working with chat logs. The pictures on this site show a conversation broken into sections, a message split into fragments with the exchange still visible, search that can open the neighboring turns, and a report that cites the fragments. The sample file GLC is the shorter case. This card is the idea those pictures are for.",
      shows: "Memory systems need supersession, not only storage. That is a product requirement for any tool that keeps a long collaboration with a model.",
      see: ["glc", "rsd", "frg"],
      site: { href: "../work/glass-compost.html", label: "Glass Compost page" }
    },
    {
      id: "env", code: "ENV", title: "DXE", plate: "Envelope", tab: "Envelope",
      color: "#1858c8", flagship: true, tags: ["software"],
      lede: "A container for a piece of shared work that also carries who wrote each version, who forked it, and whether anyone changed it after it was sealed.",
      quote: "A provenance-aware container for shared and remixed content, with a passing 49-test suite covering writing and sealing.",
      quoteFrom: "Resume, in this shell",
      usual: "A shared file has a history if the host feels like keeping one. A download breaks the history. A remix is a new file that claims, in a caption, to be based on the old one.",
      bother: "When the history is optional, authorship becomes an argument. The person who touched the file last is treated as the author. Forks cannot be checked. A sealed thing and a quietly edited thing look the same.",
      version: "DXE keeps the content and the lineage together. The pictures already on this site show a file whose chain is intact, and a file where one edited line breaks the chain so later versions and the fork are flagged. The suite mentioned in the resume covers writing and sealing. The sample window DXE is the short case, with the figures. This card is why those figures are the product.",
      shows: "Remix culture inside a studio, templates, skins, narrative forks, needs a way to see tampering without a meeting. The envelope is that way.",
      see: ["dxe", "che", "rsd"],
      site: { href: "../anthropic.html", label: "The note that already shows the DXE figures" }
    },
    {
      id: "fnd", code: "FND", title: "FIND", plate: "Find", tab: "Search",
      color: "#6a90b0", flagship: false, tags: ["software"],
      lede: "One read-only search across the rom network: hosts, documents, cabinet notes, and the bins other tools keep. It does not write back into any of them.",
      usual: "Each app has a search box that knows only its own database. A “global search” is a federated query that still asks you which tab you meant.",
      bother: "If the notes live with the document but the search lives in one app, the network is a fiction. People fall back to asking the person who remembers which tool has the file.",
      version: "FIND is a rom of its own. The query can be saved in the address bar. Filters show up as chips you can remove one at a time. A preview can open the hit in context, including threads that cross documents. The Surface has a FIND button so search is part of the desk, not a website you leave the desk to visit. Because it is read-only, pointing it at a cabinet cannot become an accidental edit.",
      shows: "Search is the proof that the separate roms are one desk. If FIND can see it, the format is doing its job.",
      see: ["rom", "cab", "rsd"]
    },
    {
      id: "gtd", code: "GTD", title: "GTD and REPREQ", plate: "Turns", tab: "Turns",
      color: "#c01830", flagship: false, tags: ["software"],
      checks: ["The lane names are the pocket REPREQ. The public ReqRep page is the earlier bay: discuss, seal AGREED, lock the scope. This card does not claim they are the same screen."],
      lede: "Two flat-file tools that a person and a bot can both write into. GTD is index cards in bins. REPREQ is a bay where a request changes hands.",
      usual: "Task tools assume one assignee and a status dropdown. A bot is either locked out, or it is a user with a password and no sense of when it is allowed to speak.",
      bother: "Chat is a terrible ticket. The model agrees, then the work continues in the same thread, and nobody can tell whose move it is. A board that only humans can edit forces the bot’s work to be pasted in by hand, where it arrives already out of date.",
      version: "GTD: a bin is a space (work, a house, a project). A card starts in Going To Do. You write what done looks like, pull out the to-dos, and mark one next step. The card moves to Get Things Done. Finish the step and it comes back until you plan another. When nothing is left, it is Got It Done. REPREQ: one bay per product. A ticket is an idea, a bug, or a change. Lanes are Talking, Agent’s turn, Your turn, and Paused. The human seals what is agreed. The public ReqRep page describes the earlier cut of this idea: discuss in blocks, seal AGREED, lock scope, and only signed prep leaves the room as law.",
      shows: "Handoff can be a lane instead of a vibe. A bot-readable file plus a rule about whose turn it is, is a collaboration design, not a prompt trick.",
      see: ["rom", "gcp"],
      site: { href: "../work/reqrep.html", label: "ReqRep page" }
    },
    {
      id: "med", code: "MED", title: "ROSEDOC MED", plate: "Med", tab: "Writer",
      color: "#a070ff", flagship: false, tags: ["software"],
      lede: "A word processor for rosedocs. You write on the rendered page. The file on disk stays the folder the cabinets already know.",
      usual: "A word processor owns a binary document. A plain-text editor shows the marks. Teams pick one and then keep a second tool for the metadata the first tool stripped.",
      bother: "If writing the page means leaving the format, people will leave the format. The format then survives only in the tools nobody enjoys opening.",
      version: "The rom’s own line is the whole description found for it: “A word processor for rosedocs. Write on the rendered page.” DATBOX’s notes say the file cabinet and ROSEDOC MED read the same files, and a save from the cabinet writes the page those two already understand. There is no separate README spelling out a styling system, so this card stops there.",
      shows: "A format sticks when there is a pleasant way to author it. MED is that argument next to the format card.",
      see: ["rsd", "skb", "bab"]
    },
    {
      id: "skb", code: "SKB", title: "Sketchbook", plate: "Sketchbook", tab: "Pen",
      color: "#4a5058", flagship: false, tags: ["software", "slot"],
      lede: "A pen for the desk. Pressure if the stylus has it. The strokes are stored without a color, so the same drawing repaints when the skin changes.",
      usual: "A drawing app bakes the ink color into the pixels. A dark theme then means a second file, or a drawing that looks like it belongs to another product.",
      bother: "The desk already knows whether it is paper, phosphor, or a detective’s sepia. A sketch that ignores that is a sticker on the system, not a part of it.",
      version: "The page follows the active skin: light paper and dark ink, phosphor green on green, sepia for the detective set. The stroke data stays colorless. Faint and accent inks are relative to the theme. Pen, eraser, line, box, circle, fill, and select are the tools. Paper can be plain, dotted, gridded, or lined. Export can be the themed look, or plain black ink for use somewhere else.",
      shows: "Even a drawing can obey the house style if color is a decision at display time. That is the skin system taken all the way to the mark on the page.",
      see: ["dxk", "srf", "med"]
    },
    {
      id: "rim", code: "RIM", title: "Roseimg", plate: "Roseimg", tab: "Image",
      color: "#d02878", flagship: false, tags: ["software"],
      checks: ["Named in the fill brief as an image-side companion to Rosedoc. No public page and no README under that name were found."],
      lede: "The open slot for images that travel the way a rosedoc travels: the picture and the note about the picture in one object. This card is a placeholder for that idea, not a description of a tool that was verified.",
      usual: "Images live in a dam or a folder of pngs. Captions live in a spreadsheet. The link between them is a filename someone has to keep spelling the same way.",
      bother: "A rename breaks the caption. A skin or a crop becomes a new file with no parent. The writing tools cannot see the picture, and the picture tools cannot see the writing.",
      version: "If Roseimg follows the document format, an image object would keep the pixels and the metadata together, and the cabinets would be able to file it beside the pages that cite it. That is a guess about the shape, pending her correction.",
      shows: "The set is incomplete if images are the one material that still lives outside the folder. This card exists so that gap is visible in the review.",
      see: ["rsd", "skb", "cab"]
    }
  ];

  var LENSES = [
    {
      id: "creative",
      name: "Creative",
      blurb: "Worlds as catalogs of pieces: doors, a wire you can follow, a house that forgets, a neighborhood of pages.",
      cards: ["edn", "rdw", "frg", "imp", "ads", "tmm"]
    },
    {
      id: "game",
      name: "Game design",
      blurb: "Making and playing in the same tool, plus the cases, colonies, and books that plug into that loop.",
      cards: ["wbs", "fco", "che", "kdt", "bab", "frg"]
    },
    {
      id: "slot",
      name: "Slot studio",
      blurb: "Art lead who also builds systems: the Betsoft pipeline, then desks, skins, and cartridges as the same kind of craft.",
      cards: ["hma", "srf", "crt", "dxk", "skb"]
    },
    {
      id: "software",
      name: "Software",
      blurb: "The rom network, the document format, the cabinets, and the tools a person and a bot can both write.",
      cards: ["rom", "rsd", "cab", "gcp", "env", "fnd", "gtd", "med", "skb", "rim"]
    }
  ];

  window.IOX_CARDS = C;
  window.IOX_LENSES = LENSES;
})();
