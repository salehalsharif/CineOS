/* ═══════════════════════════════════════════════════════════════
   CineOS — Writers Room Logic
   Step 1: Project Creation + Writers Room Simulation
═══════════════════════════════════════════════════════════════ */

'use strict';

// ── Project State ──────────────────────────────────────────────
let project = { title: '', type: 'short', genre: '' };
let isRunning = false;
let selectedOption = null;

// ── Writer Personas ────────────────────────────────────────────
const WRITERS = {
  architect: {
    key: 'architect',
    name: 'The Architect',
    initials: 'A',
    role: 'Structure & Narrative',
    cls: 'writer-architect',
  },
  psychologist: {
    key: 'psychologist',
    name: 'The Psychologist',
    initials: 'P',
    role: 'Character & Emotion',
    cls: 'writer-psychologist',
  },
  visionary: {
    key: 'visionary',
    name: 'The Visionary',
    initials: 'V',
    role: 'Creative & Aesthetic',
    cls: 'writer-visionary',
  },
};

// ── Story Content Bank (by genre) ─────────────────────────────
//    Each genre provides 3 raw proposals (one per writer),
//    3 critique lines, and 3 final synthesized options.

const CONTENT = {
  default: getContent('Drama'),
  Drama: getContent('Drama'),
  Thriller: getContent('Thriller'),
  'Sci-Fi': getContent('Sci-Fi'),
  Horror: getContent('Horror'),
  Comedy: getContent('Comedy'),
  Action: getContent('Action'),
  Romance: getContent('Romance'),
  Mystery: getContent('Mystery'),
  Documentary: getContent('Documentary'),
  Fantasy: getContent('Fantasy'),
  Crime: getContent('Crime'),
  'Coming-of-Age': getContent('Coming-of-Age'),
};

function getContent(genre) {
  const banks = {
    Drama: {
      proposals: [
        {
          writer: 'architect',
          text: `I see a three-act structure built around inheritance — not money, but silence. A middle-aged woman returns to her childhood home after her mother's stroke. Each act strips away one version of the truth she believed about her family. The architecture of the story mirrors the house: each room a secret.`,
        },
        {
          writer: 'psychologist',
          text: `What if the protagonist has spent a lifetime performing competence — successful career, clean apartment, no messiness — because deep down she believes love is conditional? The inciting wound should be pre-story. We meet her already broken but not knowing it. The mother's illness forces her to feel what she's been organizing away.`,
        },
        {
          writer: 'visionary',
          text: `Imagine a film where every memory is lit differently — warm amber for childhood lies, cold blue for the present denial. The house is a character. Mirrors everywhere, but they're all slightly offset. We never see anyone fully. The title card comes 20 minutes in, after the first crack in her armor.`,
        },
      ],
      critiques: [
        {
          writer: 'architect',
          text: `I love the emotional core the Psychologist laid out — but we need to be careful. If she's "already broken," how do we generate forward momentum? There must be a ticking clock or an external pressure beyond the illness. I'd suggest a sibling with competing claims on the house. Conflict drives structure.`,
        },
        {
          writer: 'psychologist',
          text: `The Visionary's visual language is evocative, but fragmented memory aesthetics can alienate audiences if the emotional anchor isn't clear. The Architect's instinct about rooms as secrets works beautifully with character psychology — every room should reveal a different stage of grief she's been suppressing.`,
        },
        {
          writer: 'visionary',
          text: `The Architect is right about the sibling. But let's make it weirder — what if the sibling never left, and has built an entirely delusional version of family history? Now we have two unreliable narrators competing for truth. The Psychologist's emotional repression becomes plot-generating, not just character color.`,
        },
      ],
      options: [
        {
          title: 'The Quiet Inheritance',
          desc: `A woman confronts her emotionally repressed past when her mother's stroke forces her home — where a delusional sibling, competing memories, and amber-lit secrets rewrite everything she thought she knew about love and truth.`,
          tags: ['architect', 'psychologist'],
          hook: 'Truth as inheritance — every room a new will.',
        },
        {
          title: 'Rooms We Don\'t Enter',
          desc: `A house full of locked rooms. A successful daughter who locked herself. A sibling who lives inside a story no one else remembers. The film is a systematic demolition of a family's agreed-upon silence.`,
          tags: ['architect', 'visionary'],
          hook: 'Three people. One house. Three versions of a family that never existed.',
        },
        {
          title: 'Offset',
          desc: `Mirrors that never show you fully. Memories in clashing light. A woman who has organized her grief into a career, now forced to feel — while a sibling's alternate reality threatens to become the official version.`,
          tags: ['psychologist', 'visionary'],
          hook: 'What if someone else\'s lie about your childhood was more convincing than the truth?',
        },
      ],
    },

    Thriller: {
      proposals: [
        {
          writer: 'architect',
          text: `A consultant hired to audit a corporation realizes the pattern of financial anomalies she's uncovering maps exactly to a series of unsolved disappearances from 15 years ago. Structure: each audit document she opens is a new act. The deeper she goes, the smaller the world becomes.`,
        },
        {
          writer: 'psychologist',
          text: `Our protagonist should be someone with a compulsive need for control — she audits because she needs the world to make sense. The moment the numbers stop making sense, she stops making sense. The real thriller is internal: is she paranoid, or is the world genuinely conspiring? We let the audience decide as long as possible.`,
        },
        {
          writer: 'visionary',
          text: `Everything happens in the uncanny valley of corporate architecture — glass, chrome, identical floors. The threat is ambient. No one is overtly menacing. The horror is bureaucratic. Sounds: ventilation hum, keyboard clicks, elevator tones. The killer is in the org chart.`,
        },
      ],
      critiques: [
        {
          writer: 'architect',
          text: `The Psychologist's unreliable protagonist is compelling but risky — the audience needs enough external validation to stay invested. I'd introduce a second character who is clearly being threatened, so we know the danger is real. That externalizes the stakes while keeping her internal reliability in question.`,
        },
        {
          writer: 'psychologist',
          text: `The Visionary's bureaucratic horror setting is exactly right — but we need a human face for the threat eventually. The psychological release requires embodiment. A mentor figure who turns out to be the architect of the conspiracy. The betrayal should feel inevitable in retrospect.`,
        },
        {
          writer: 'visionary',
          text: `I'd push the Architect's structural idea further: what if the audit documents ARE the story — actual receipts, memos, reports shown on screen? The audience audits alongside her. That's a bold visual grammar. The climax is a spreadsheet that reveals everything.`,
        },
      ],
      options: [
        {
          title: 'The Audit',
          desc: `A control-obsessed auditor begins mapping financial anomalies onto old disappearances — and must determine if the conspiracy is in the documents, in the company, or in her own fracturing perception.`,
          tags: ['architect', 'psychologist'],
          hook: 'She follows the numbers. The numbers lead somewhere she cannot come back from.',
        },
        {
          title: 'Org Chart',
          desc: `Corporate horror told entirely through documents, memos, and glass corridors. A woman uncovers a pattern the company has buried in plain sight — and the mentor she trusted is the final variable in the equation.`,
          tags: ['architect', 'visionary'],
          hook: 'Every document she opens is a door she cannot close.',
        },
        {
          title: 'Ambient Threat',
          desc: `Nothing is overtly menacing. The air conditioning hums. The elevator tones repeat. A woman with fractured certainty navigates a world where the threat is bureaucratic, the betrayal is professional, and the violence is in the footnotes.`,
          tags: ['psychologist', 'visionary'],
          hook: 'The scariest place is the office you\'ve worked in for a decade.',
        },
      ],
    },

    'Sci-Fi': {
      proposals: [
        {
          writer: 'architect',
          text: `A nearfuture city where memory can be legally sequestered during criminal trials — witnesses can have their testimony "locked" by the state. A defense attorney discovers her own memories of a case have been sequestered without her knowledge. Three-act structure: discovery, legal battle, identity collapse.`,
        },
        {
          writer: 'psychologist',
          text: `The deepest sci-fi works when the technology externalizes an internal human crisis. Memory sequestration is really about: what does it mean to trust yourself? Our protagonist's arc must be about rebuilding epistemic confidence — not just recovering the memory, but deciding what kind of person she is when she can't fully trust her own mind.`,
        },
        {
          writer: 'visionary',
          text: `The sequestered memory should have a visual texture — slightly overexposed, slowed down, audio half a beat behind. Normal memory is slightly undersaturated. When she begins to recover fragments, they come in wrong order, wrong scale. The visual language itself is unreliable. Incredible production design opportunity.`,
        },
      ],
      critiques: [
        {
          writer: 'architect',
          text: `The Psychologist's point about epistemic confidence is the thematic spine. That's exactly right. But I want to ensure the external plot is as rigorous as the internal arc — the case she's defending must have real stakes that parallel her personal crisis. The client should be someone accused of a memory-crime.`,
        },
        {
          writer: 'psychologist',
          text: `The Visionary's visual proposal is stunning, but we should ensure it doesn't aestheticize trauma. The memory fragmentation should feel violating, not beautiful. The horror of not knowing what happened to your own mind. The recovery should be work, not revelation.`,
        },
        {
          writer: 'visionary',
          text: `The Architect's legal structure gives us a built-in ticking clock — trial deadline. And the client accused of a memory-crime is a perfect mirror: she's defending someone for the same violation being done to her. That irony should be the emotional center of act two.`,
        },
      ],
      options: [
        {
          title: 'Sequestered',
          desc: `A defense attorney in a city that legally sequesters witness memory discovers her own recollections of a key case have been state-locked — while she defends a client accused of the same crime. A legal thriller about identity, trust, and who owns your mind.`,
          tags: ['architect', 'psychologist'],
          hook: 'The state can lock your memory. But it cannot lock what you feel about what you can\'t remember.',
        },
        {
          title: 'Overexposed',
          desc: `In a near-future city where memory is admissible evidence, a woman's past is being used against her in a case she can't fully remember. Told through fragmented, visually destabilized memory sequences that refuse to cohere until the final act.`,
          tags: ['architect', 'visionary'],
          hook: 'What you can\'t remember can still be used against you.',
        },
        {
          title: 'Epistemic',
          desc: `A sci-fi character study about a woman who can no longer trust her own memory — and must decide who she is before she can decide what truth she'll fight for. Set in a world where that decision has legal, physical, and existential consequences.`,
          tags: ['psychologist', 'visionary'],
          hook: 'When the state can edit memory, identity becomes the only crime.',
        },
      ],
    },

    Horror: {
      proposals: [
        {
          writer: 'architect',
          text: `A woman moves into an apartment with a history, and begins finding evidence of the previous tenant — who disappeared three years ago. Structure: each found object is a chapter. The horror escalates as the objects become more recent. The final object is hers.`,
        },
        {
          writer: 'psychologist',
          text: `The most effective horror works when the protagonist is psychologically primed for what's happening. She should be someone fleeing something — a relationship, a city, an identity. She chose this apartment because she wanted to disappear. The ghost of the previous tenant mirrors exactly what she's trying to become.`,
        },
        {
          writer: 'visionary',
          text: `The apartment should breathe. Subtly — just slightly too warm, just slightly too much echo. Objects in slightly wrong positions. No jump scares. The horror is accumulation. The final image: she finds a photograph of herself she has no memory of taking.`,
        },
      ],
      critiques: [
        {
          writer: 'architect',
          text: `The Psychologist's insight about her wanting to disappear is crucial — it makes the horror personal and not just situational. The previous tenant shouldn't be a ghost in the supernatural sense. They should be someone who was being erased — by a person, a system, a relationship. The horror is mundane and therefore infinite.`,
        },
        {
          writer: 'psychologist',
          text: `The Visionary's accumulation horror is exactly right — but we need one clear moment of rupture that separates "I'm imagining this" from "this is real and coming for me." The photograph is that moment. Everything after is survival mode, but psychological survival, not physical.`,
        },
        {
          writer: 'visionary',
          text: `The Architect's found-objects structure is elegant. I'd make the final act almost entirely silent — she has found all the objects, she understands everything, and now she must decide whether to stay or run. The horror of the ending is that she stays. She recognizes something in the pattern.`,
        },
      ],
      options: [
        {
          title: 'Object Permanence',
          desc: `A woman fleeing her own life moves into an apartment where the previous tenant was systematically erased — and begins finding objects that suggest the erasure isn't finished and may have already begun again.`,
          tags: ['architect', 'psychologist'],
          hook: 'She wanted to disappear. Someone in this apartment disappeared before her.',
        },
        {
          title: 'The Last Tenant',
          desc: `An accumulation horror told through objects, warmth, echo, and wrong-positioned furniture. No jump scares. No ghosts. Just the slow revelation that what happened here is happening again — and a photograph she has no memory of taking.`,
          tags: ['architect', 'visionary'],
          hook: 'The apartment remembers her. She doesn\'t know why.',
        },
        {
          title: 'Stay',
          desc: `A horror film about a woman who understands exactly what happened to the person before her — and stays anyway. A psychological study of why people choose erasure. The terror is in her recognition.`,
          tags: ['psychologist', 'visionary'],
          hook: 'The scariest ending: she understood, and she stayed.',
        },
      ],
    },

    Comedy: {
      proposals: [
        {
          writer: 'architect',
          text: `A deeply type-A event planner accidentally books two rival families for the same wedding venue on the same day. The comedy locomotive: she must run both weddings simultaneously without either family knowing. Three-act structure driven by escalating near-misses.`,
        },
        {
          writer: 'psychologist',
          text: `The real emotional core of a great comedy is always mortification — the gap between how we present ourselves and what we actually are. Our protagonist should have built her entire identity on flawless professionalism. This chaos is a deconstruction of her self-image, and the comedy comes from watching her desperately maintain a fiction.`,
        },
        {
          writer: 'visionary',
          text: `Split-screen is the visual grammar here — both weddings running simultaneously in the same frame, with her constantly crossing between. The soundtrack should be the two wedding playlists clashing. Physical comedy: she's changing outfit pieces between scenes. By the third act, neither wedding is a wedding anymore.`,
        },
      ],
      critiques: [
        {
          writer: 'architect',
          text: `The Psychologist nailed it — this only works if we deeply invest in her professional identity as fragile and false. The comedy isn't about weddings; it's about a woman who has made "being in control" her entire personality meeting a situation that is structurally uncontrollable.`,
        },
        {
          writer: 'psychologist',
          text: `Love the Visionary's split-screen idea — it visually externalizes the split in her psyche. But I want to ensure each wedding has a couple with genuine emotional stakes, so when the chaos threatens them, we feel something real. Comedy with heart needs real things to break.`,
        },
        {
          writer: 'visionary',
          text: `By the third act, I want the two weddings to accidentally merge — and it becomes better than either planned wedding would have been. That's the comedic thesis: her control was always the problem. Chaos produces love more efficiently. She learns to let go by watching it happen.`,
        },
      ],
      options: [
        {
          title: 'Double-Booked',
          desc: `A control-obsessed event planner accidentally schedules two rival families for the same wedding venue. As she desperately runs both ceremonies in secret, her professional fiction collapses — and chaos turns out to be a better love architect than she ever was.`,
          tags: ['architect', 'psychologist'],
          hook: 'One venue. Two weddings. Zero dignity.',
        },
        {
          title: 'Both Sides Now',
          desc: `Split-screen comedy: two weddings, one venue, one woman running between them changing her jacket. By the third act, nobody knows whose wedding this is — and it turns out that doesn't matter.`,
          tags: ['architect', 'visionary'],
          hook: 'The best wedding she ever planned was the one that merged.',
        },
        {
          title: 'The Professional',
          desc: `A woman who has made control her personality meets the one situation that structurally cannot be controlled. A character comedy about letting go, told through rapidly escalating wedding chaos and a surprisingly genuine merger of two rival families.`,
          tags: ['psychologist', 'visionary'],
          hook: 'She could plan anything except what actually matters.',
        },
      ],
    },

    Action: {
      proposals: [
        {
          writer: 'architect',
          text: `A former military logistics officer — the person who planned every extraction but never ran one — is forced into the field when the operative assigned to bring out a key witness goes dark. Structure built around time pressure: 18 hours, six checkpoints, one city.`,
        },
        {
          writer: 'psychologist',
          text: `Action is most compelling when the protagonist's flaw is also their greatest strength. A logistics mind is precise, plans contingencies, never improvises — and that's exactly what the mission will eventually require. The arc is about learning that perfect planning is a form of fear.`,
        },
        {
          writer: 'visionary',
          text: `The visual language should be operational — checklists, maps, overhead shots, communication intercepts. Not shaky-cam chaos. Clean tension. The action scenes should feel like plans falling apart in real time, not spectacle. The violence should always have weight and consequence.`,
        },
      ],
      critiques: [
        {
          writer: 'architect',
          text: `The Psychologist's point about planning-as-fear is the key character unlock. The moment she has to improvise — really improvise, with no net — should be the film's emotional climax, not just its physical one. That's when she stops being a logistics officer and starts being a soldier.`,
        },
        {
          writer: 'psychologist',
          text: `The Visionary's operational aesthetic is smart and fresh. But the witness she's extracting needs to be someone who forces her to improvise emotionally too — a child, someone with dementia, someone who doesn't understand they're in danger. Human unpredictability defeats logistics.`,
        },
        {
          writer: 'visionary',
          text: `I want the final act to be a completely improvised plan — assembled from what's around her in the moment. The visual language shifts from clean operational graphics to raw handheld. The film itself signals that she's changed. The extraction succeeds because she finally stopped planning.`,
        },
      ],
      options: [
        {
          title: 'Contingency',
          desc: `A military logistics officer who has planned every extraction runs her first one when her operative goes dark. 18 hours. Six checkpoints. One city. And a witness who makes perfect planning impossible.`,
          tags: ['architect', 'psychologist'],
          hook: 'She planned every mission. She never survived one.',
        },
        {
          title: '18 Hours',
          desc: `Operational action with surgical visual grammar — checklists, maps, clean tension. A woman who organized every extraction discovers that real survival is built from what's around you in the moment, not what you planned for.`,
          tags: ['architect', 'visionary'],
          hook: 'The plan ends at first contact. Everything after is character.',
        },
        {
          title: 'Improvise',
          desc: `An action character study about a woman for whom planning is a form of control — and control is a form of fear. The mission forces her to learn the one skill her training never taught: letting go of the plan.`,
          tags: ['psychologist', 'visionary'],
          hook: 'Fear wears the face of preparation.',
        },
      ],
    },

    Romance: {
      proposals: [
        {
          writer: 'architect',
          text: `Two competing translators are assigned to co-translate a critically important, long-forgotten novel. The structure: each chapter of the novel they translate mirrors exactly what's happening between them. The romance is meta — they're translating a love story while living one.`,
        },
        {
          writer: 'psychologist',
          text: `Romance requires that both people have a genuine flaw that makes love terrifying for them specifically. She's afraid of being misunderstood — she translates other people's words because she doesn't trust her own. He's afraid of attachment — he moves through languages to avoid staying anywhere. Their flaw is their profession.`,
        },
        {
          writer: 'visionary',
          text: `The forgotten novel should be from a language neither of them is fully fluent in — they're both working at the edge of their competence. The film has stretches of untranslated dialogue with no subtitles. The audience learns incompleteness alongside them. Love happens in the gaps of language.`,
        },
      ],
      critiques: [
        {
          writer: 'architect',
          text: `The Psychologist's character flaws are perfectly chosen — and the professional mirror they share makes the romance feel inevitable without being convenient. The structure needs a third act complication that isn't artificial. I'd suggest: the publisher wants them to cut the most revealing chapter of the novel.`,
        },
        {
          writer: 'psychologist',
          text: `The Visionary's idea of untranslated stretches is ambitious and beautiful — it creates the emotional texture of incompleteness. But we need one scene where they finally understand each other completely. That moment of total comprehension should be the romantic climax, not a kiss.`,
        },
        {
          writer: 'visionary',
          text: `The Architect's third-act complication — the publisher cutting the chapter — becomes about what they're willing to fight for. Do they defend someone else's love story to prove they believe in their own? Yes. That's the climax. They publish the cut chapter anyway.`,
        },
      ],
      options: [
        {
          title: 'The Lost Chapter',
          desc: `Two competing translators co-translate a forgotten novel — and discover the story they're rendering mirrors everything happening between them. When the publisher demands they cut the most revealing chapter, they must decide what they're willing to fight for.`,
          tags: ['architect', 'psychologist'],
          hook: 'They translated every love story but their own.',
        },
        {
          title: 'In the Gap',
          desc: `A romance told at the edges of language — two translators, one novel no one is fluent enough to fully render, and stretches of untranslated truth. Love happens in what cannot be said. The romantic climax is not a kiss but a moment of perfect comprehension.`,
          tags: ['architect', 'visionary'],
          hook: 'Some things can only be felt between languages.',
        },
        {
          title: 'Fluent',
          desc: `A character romance about two people for whom language is armor. She translates to be understood without risk. He moves through languages to never be known. One novel forces them to the edge of their competence — and beyond it.`,
          tags: ['psychologist', 'visionary'],
          hook: 'She hid in other people\'s words. He hid in other people\'s languages. The novel had nowhere left to hide.',
        },
      ],
    },

    Mystery: {
      proposals: [
        {
          writer: 'architect',
          text: `A rare books appraiser is called to assess an estate — and discovers that the previous appraiser, who disappeared six months ago, left a trail of deliberate annotations in the books that constitute a coded map of what he found. Structure: each book is a clue. The library is a crime scene.`,
        },
        {
          writer: 'psychologist',
          text: `Classic mystery hinges on a protagonist motivated by something personal, not professional. She should have known the missing appraiser — not romantically, but as a mentor she failed to maintain contact with. Her guilt drives the investigation. She's solving a mystery to make up for a debt she can never repay.`,
        },
        {
          writer: 'visionary',
          text: `The coded annotations should be visible to the audience — we see them alongside her, before she understands them. The mystery is a puzzle the viewer participates in. The library is almost completely silent except for paper, wind, and distant clock chimes. The atmosphere should feel like being inside an old book.`,
        },
      ],
      critiques: [
        {
          writer: 'architect',
          text: `The personal guilt motivation the Psychologist identified solves the question of why she doesn't just call the police. She's investigating privately, in debt, with something to prove. That's better than any professional mandate. The estate owner — who hired her — should have their own agenda with the annotations.`,
        },
        {
          writer: 'psychologist',
          text: `The Visionary's participatory puzzle design is elegant — but we must ensure the annotations lead to a human truth, not just a plot revelation. The missing appraiser found something about the estate family that they would kill to protect. And it's something universally recognizable: a buried identity, a stolen life.`,
        },
        {
          writer: 'visionary',
          text: `The library as crime scene is perfect. I'd add one physical detail: the annotations only appear in books that can be read as a specific sequence. She has to find the reading order first. It's a puzzle about how to read — which is also what she's trying to figure out about her mentor.`,
        },
      ],
      options: [
        {
          title: 'Marginalia',
          desc: `A rare books appraiser discovers her missing mentor left a coded trail of annotations through an estate library. To follow the trail, she first has to find the reading order — and what's at the end will change what she thought she knew about him, the estate, and herself.`,
          tags: ['architect', 'psychologist'],
          hook: 'He left the answer in the books. She has to figure out how to read them.',
        },
        {
          title: 'The Reading Order',
          desc: `A library that is also a crime scene. Coded annotations visible to the audience before the protagonist. An atmosphere of paper, clock chimes, and total silence. A mystery about a stolen life, solved by learning how someone else chose to read.`,
          tags: ['architect', 'visionary'],
          hook: 'The library holds the answer. But only in the right order.',
        },
        {
          title: 'Unpaid Debt',
          desc: `A woman investigating the disappearance of her mentor — a man she should have called but didn't. A private guilt-driven mystery set in a silent estate library, where the annotations he left are a portrait of everything he couldn't say out loud.`,
          tags: ['psychologist', 'visionary'],
          hook: 'She\'s not solving a crime. She\'s paying a debt.',
        },
      ],
    },

    Documentary: {
      proposals: [
        {
          writer: 'architect',
          text: `A documentary about three siblings who each filmed their own family over twenty years — completely separately, unknown to each other. The structure: the footage is intercut year by year, revealing how three different narrative lenses documented the same events in radically different ways. We never see interview talking heads.`,
        },
        {
          writer: 'psychologist',
          text: `The subject is memory and family mythology. What each person chose to film is what they wanted to preserve — and what they chose not to film is what they wanted to forget. The documentary should allow silences and absences to speak. We need a central event all three cameras were present for, and none of them got the same footage.`,
        },
        {
          writer: 'visionary',
          text: `The visual texture across decades should be authentic — early 2000s DV, then DSLR, then smartphone. Each sibling has a different visual grammar. One shoots landscape. One shoots faces. One shoots objects. By the end, you understand each of them from their camera choices before they say a word.`,
        },
      ],
      critiques: [
        {
          writer: 'architect',
          text: `The Psychologist's central event — captured three ways — is the structural lynchpin. It should come in act two and completely reframe everything we thought we understood about each sibling's footage. After it, we re-watch the whole film in our heads with new eyes.`,
        },
        {
          writer: 'psychologist',
          text: `The Visionary's taxonomy of visual grammars (landscape, faces, objects) is character-building through form, not content. That's rare and powerful. But we need to let the audience choose which sibling to believe — there's no authoritative narration. Whoever you sympathize with reveals something about you.`,
        },
        {
          writer: 'visionary',
          text: `The Architect's year-by-year intercut structure creates inherent tension — we're always cross-referencing. What's missing from one sibling's archive in a specific year is as telling as what's present in another's. Documentary as archaeology.`,
        },
      ],
      options: [
        {
          title: 'Three Archives',
          desc: `Three siblings secretly filmed their family for twenty years. The footage is intercut year by year, revealing three radically different versions of the same life — leading to one central event captured on all three cameras, and three incompatible truths.`,
          tags: ['architect', 'psychologist'],
          hook: 'Same family. Same years. Three films no one knew were being made.',
        },
        {
          title: 'Camera Grammar',
          desc: `A documentary built from twenty years of family footage — landscape, faces, and objects — shot by three siblings with no awareness of each other. Their camera choices are their characters. The film is an archaeology of what people choose to preserve and what they choose to bury.`,
          tags: ['architect', 'visionary'],
          hook: 'What you film is what you want to remember. What you don\'t film is everything else.',
        },
        {
          title: 'No Authoritative Version',
          desc: `Three perspectives on one family across two decades. No narrator. No explanation. Three visual grammars, three archives, one central event seen differently by everyone. The documentary you believe reveals who you are.`,
          tags: ['psychologist', 'visionary'],
          hook: 'You will choose which sibling to trust. That choice is the film.',
        },
      ],
    },

    Fantasy: {
      proposals: [
        {
          writer: 'architect',
          text: `A world where grief has physical weight — quite literally. The bereaved carry their grief as mass, and there are professionals called Weight Bearers who are paid to absorb it. The story: a Weight Bearer who has absorbed too much grief is now so heavy she cannot move. One final client could either finish her or heal her.`,
        },
        {
          writer: 'psychologist',
          text: `The fantasy of literal grief weight is the most elegant externalization of depression I've heard. The Weight Bearer's psychology: she chose this work because it let her feel without owning the feeling. Now she's drowning in someone else's pain and has no language for her own. The final client holds her origin grief — the one she suppressed.`,
        },
        {
          writer: 'visionary',
          text: `The visual rendering: grief is rendered as light bending differently around the grieving — slight lens distortions. A Weight Bearer glows with accumulated sorrow. She should barely be able to walk on screen by act two. The world around her continues normally — that contrast is the horror and the beauty.`,
        },
      ],
      critiques: [
        {
          writer: 'architect',
          text: `The Psychologist identified the key: the final client holds her origin grief. That's the structural engine. She's been carrying everyone else's pain to avoid touching her own. This is a hero's journey told from the inside out — the dragon is her original loss, and the treasure is the ability to grieve it.`,
        },
        {
          writer: 'psychologist',
          text: `The Visionary's visual rendering is precise and achingly beautiful. The normal world continuing around her immobility is exactly right — grief doesn't pause the world, even when you can barely move through it. The climax should be weightlessness: she releases everything, including her own burden. Not silence. Collapse.`,
        },
        {
          writer: 'visionary',
          text: `The Architect's structural point about the inside-out hero's journey is correct, and it changes the visual grammar of the climax: when she finally releases her own grief, the light bending should resolve — the world snaps back into perfect focus for the first time. The audience should feel it physically.`,
        },
      ],
      options: [
        {
          title: 'Weight Bearer',
          desc: `In a world where grief has literal mass, a professional grief-absorber is so heavy with accumulated sorrow she cannot move. Her final client holds the one grief she has never been able to carry: her own. A fantasy about depression, labor, and the act of finally putting something down.`,
          tags: ['architect', 'psychologist'],
          hook: 'She carried everyone\'s grief to avoid touching her own.',
        },
        {
          title: 'Accumulated Light',
          desc: `A grief-absorber who glows with borrowed sorrow, barely able to walk, surrounded by a world that continues normally. Told in lens distortions and bending light — until, in the final act, gravity releases and the world snaps into focus for the first time.`,
          tags: ['architect', 'visionary'],
          hook: 'When the grief is finally gone, the world becomes unbearably clear.',
        },
        {
          title: 'The Uncarried',
          desc: `A fantasy character study about a woman who chose a profession that lets her feel without owning the feeling — until she can no longer move under the weight, and one final client forces her to grieve the thing she has never allowed herself to name.`,
          tags: ['psychologist', 'visionary'],
          hook: 'She understood everyone\'s grief. She had no language for her own.',
        },
      ],
    },

    Crime: {
      proposals: [
        {
          writer: 'architect',
          text: `A retired police sketch artist is called back to help with a case — the suspect she's drawing keeps updating the sketch himself, sending corrected versions to the department. He wants to be found. Structure: each sketch iteration is a revelation. Why does a criminal want accuracy in his own portrait?`,
        },
        {
          writer: 'psychologist',
          text: `A man who wants to be found doesn't actually want to be caught — he wants to be seen. This is a crime story about invisibility. He's been invisible to everyone who mattered. The sketch artist is the first person who has ever tried to render him accurately. The crime is almost secondary; the relationship is the story.`,
        },
        {
          writer: 'visionary',
          text: `Each sketch should be shown to the audience — they accumulate. By act two, there are dozens of iterations pinned around her studio. Each one slightly more specific. The film is about the act of being drawn into focus. Slowly. The final sketch is identical to someone we've already seen in the film.`,
        },
      ],
      critiques: [
        {
          writer: 'architect',
          text: `The Psychologist's reframe — this is about being seen, not being caught — changes the genre entirely. It's not a cat-and-mouse thriller. It's a correspondence story, a relationship told through visual artifacts. The crime he committed should be something that made him invisible to his community, not something that made him notorious.`,
        },
        {
          writer: 'psychologist',
          text: `The Visionary's accumulated sketches on the studio wall are a visual diary of growing intimacy — which makes it deeply uncomfortable. When does trying to see someone clearly become its own kind of violation? The sketch artist should have to reckon with what she's building and why she keeps doing it.`,
        },
        {
          writer: 'visionary',
          text: `The Architect's point about his crime making him invisible is the key. What if the crime was something that erased his name from a community record — fraud, impersonation, a stolen identity? The irony: he stole a face. He wants his own face back. She's giving it to him. Stroke by stroke.`,
        },
      ],
      options: [
        {
          title: 'Corrected',
          desc: `A retired sketch artist keeps receiving updated versions of her suspect's drawing — sent by the suspect himself. A crime film about a man who wants to be seen, a woman reckoning with what seeing him is turning her into, and a final sketch that reveals everything.`,
          tags: ['architect', 'psychologist'],
          hook: 'He didn\'t want to be caught. He wanted to be drawn correctly.',
        },
        {
          title: 'Accumulated',
          desc: `Crime correspondence told through visual artifacts — dozens of sketch iterations pinning a man into focus, one correction at a time. A film about identity theft in its most literal sense, and a woman who discovers that rendering someone accurately is not a neutral act.`,
          tags: ['architect', 'visionary'],
          hook: 'He stole a face. Now he wants his own back.',
        },
        {
          title: 'The Invisible Crime',
          desc: `A character study about a man made invisible by a crime that erased his name — and a sketch artist he chooses as his confessor. A crime film about correspondence, intimacy, and the question of what we owe to someone who only wants to be seen.`,
          tags: ['psychologist', 'visionary'],
          hook: 'She spent her career drawing criminals. He\'s the first one who sent corrections.',
        },
      ],
    },

    'Coming-of-Age': {
      proposals: [
        {
          writer: 'architect',
          text: `A sixteen-year-old competitive chess player discovers that her mother — who died when she was five — was also a serious player, but quit at a crucial moment. She finds her mother's game notation books and begins reconstructing the game she abandoned. Structure: each game she plays echoes a game in the notebooks.`,
        },
        {
          writer: 'psychologist',
          text: `Coming-of-age is about the moment a young person recognizes their parent as a full human being — not a role, but a person who was afraid, conflicted, and alive. The chess notebooks are the device that forces that recognition. She must reckon with the fact that her mother quit — and understand, not judge, why.`,
        },
        {
          writer: 'visionary',
          text: `The chess should be visually rendered as conversation — pieces moving in close-up, the click of a move, the silence before response. When she reads the notebooks, we see the board. The past and present boards should look identical in the final game, suggesting she's playing out her mother's unfinished thing. The last move is hers alone to make.`,
        },
      ],
      critiques: [
        {
          writer: 'architect',
          text: `The Psychologist's thematic core is precise — the moment of recognizing a parent's full humanity is THE coming-of-age beat. The structural question is: what was her mother's final unfinished game? It should be the championship game she withdrew from. And there should be a judge or opponent still alive who remembers her.`,
        },
        {
          writer: 'psychologist',
          text: `The Visionary's visual language — chess as conversation — is deeply moving. But I want to ensure the living opponent the Architect mentioned is someone the girl can actually talk to. Someone who knew her mother as a person, not a memory. That conversation should reveal the human choice behind the withdrawal.`,
        },
        {
          writer: 'visionary',
          text: `The Architect's structural symmetry — her championship matches echoing the notebook games — means the climax is her final game, which is also her mother's unfinished final game. The last move is genuinely new. She's not completing her mother's game. She's starting her own, from where her mother stopped. That's the whole film.`,
        },
      ],
      options: [
        {
          title: 'The Last Notation',
          desc: `A teenage chess prodigy discovers her late mother's game notebooks — and begins reconstructing the championship she withdrew from just before dying. Each game she plays echoes one in the notebooks, until she reaches the move her mother never made. That move belongs to her.`,
          tags: ['architect', 'psychologist'],
          hook: 'Her mother stopped playing. She\'s going to find out why — and finish what she left.',
        },
        {
          title: 'Your Move',
          desc: `Coming-of-age told through chess notation and inherited silence. A girl plays her mother's unfinished championship in close-up, click by click — until the boards of past and present converge, and the final move is entirely, irrevocably her own.`,
          tags: ['architect', 'visionary'],
          hook: 'The game her mother left. The move she has to make herself.',
        },
        {
          title: 'After Withdrawal',
          desc: `A sixteen-year-old learns her mother was not just a mother but a person — someone afraid, someone who quit at the most important moment. A coming-of-age film about understanding a parent's human choice, told through a surviving opponent who still remembers every move.`,
          tags: ['psychologist', 'visionary'],
          hook: 'Loving a parent means understanding the person they were before you existed.',
        },
      ],
    },
  };

  return banks[genre] || banks.Drama;
}

// ═══════════════════════════════════════════════════════════════
// STORY BRAIN — Central Decision Store (Step 2)
// Stores all decisions permanently. No context reset.
// ═══════════════════════════════════════════════════════════════

const StoreBrain = {
  // Core project fields (set on screen 1)
  projectTitle: '',
  projectType: '',
  genre: '',

  // Locked idea (set in Writers Room)
  selectedIdea: null,

  // Locked logline (set in Logline Stage)
  selectedLogline: null, // { text, byWriter }
  loglineScore: null,    // { overall, criteria, strengths, weaknesses }

  // Append-only decision log
  decisionLog: [],

  // ── Save a decision ──────────────────────────────────────────
  saveDecision(type, payload) {
    const entry = {
      id: this.decisionLog.length + 1,
      type,
      payload,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    this.decisionLog.push(entry);
    return entry;
  },

  // ── Lock the selected story ──────────────────────────────────
  lockStory(option) {
    this.selectedIdea = { ...option };
    const entry = this.saveDecision('story_selected', {
      title: option.title,
      desc: option.desc,
      hook: option.hook,
    });
    return entry;
  },

  lockLogline(loglineText, byWriter) {
    this.selectedLogline = { text: loglineText, byWriter };
    return this.saveDecision('logline_selected', { text: loglineText });
  },

  saveLoglineScore(score) {
    this.loglineScore = { ...score };
  },

  // ── Set project info ─────────────────────────────────────────
  setProject(title, type, genre) {
    this.projectTitle = title;
    this.projectType = type;
    this.genre = genre;
  },

  // ── Is there a locked story? ─────────────────────────────────
  hasStory() {
    return this.selectedIdea !== null;
  },

  hasLogline() { return this.selectedLogline !== null; },

  // ── Clear story (but keep log) — NOT used (no reset rule) ───
  // Kept here for future reference only
  _clearStory() {
    this.selectedIdea = null;
  },

  // ── [CI-2d] Character relationship metadata ─────────────────
  // Set by suggestCharactersFromBrain(). Stored for scene + rewrite use.
  characterRelationships: null,
};

// ── Screen Navigation ──────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function goBack() {
  if (isRunning) return;
  // NOTE: Story Brain state is PRESERVED when going back.
  // The user can re-enter the room with StoreBrain context intact.
  showScreen('screen-create');
  resetRoomUI();
}

function resetRoomUI() {
  // Resets visual state of the discussion feed and options list.
  // Does NOT reset StoreBrain — decisions are permanent.
  document.getElementById('discussion-feed').innerHTML = `
    <div class="discussion-empty">
      <div class="empty-icon">✦</div>
      <p>The room is quiet.<br/>Ask the writers what to create.</p>
    </div>`;
  document.getElementById('options-list').innerHTML = `
    <div class="options-empty">
      <div class="empty-icon">◎</div>
      <p>Final story directions<br/>will appear here after<br/>the room debates.</p>
    </div>`;
  document.getElementById('live-badge').style.display = 'none';
  document.getElementById('user-prompt').value = '';
  document.getElementById('send-btn').disabled = false;
  document.getElementById('discussion-input-area').style.display = 'flex';
  selectedOption = null;
  isRunning = false;

  // Hide the proceed button when resetting the room UI
  const proceedBtn = document.getElementById('proceed-btn');
  if (proceedBtn) proceedBtn.style.display = 'none';

  // Re-sync Story Brain UI (brain state is preserved)
  syncBrainUI();
}

// ── Project Creation ───────────────────────────────────────────
document.querySelectorAll('.type-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    project.type = btn.dataset.value;
  });
});

function enterWritersRoom() {
  const title = document.getElementById('project-title').value.trim();
  const genre = document.getElementById('genre-select').value;

  if (!title) { flashInput('project-title'); return; }
  if (!genre) { flashSelect('genre-select'); return; }

  project.title = title;
  project.genre = genre;

  // Save to Story Brain
  StoreBrain.setProject(title, project.type, genre);

  document.getElementById('room-project-name').textContent = title;
  document.getElementById('room-badge').textContent =
    `${project.type === 'short' ? 'Short Film' : 'Feature Film'} · ${genre}`;

  showScreen('screen-room');
  resetRoomUI();
}

function flashInput(id) {
  const el = document.getElementById(id);
  el.style.borderColor = 'rgba(255,80,80,0.6)';
  el.focus();
  setTimeout(() => { el.style.borderColor = ''; }, 1200);
}
function flashSelect(id) {
  const el = document.getElementById(id);
  el.style.borderColor = 'rgba(255,80,80,0.6)';
  setTimeout(() => { el.style.borderColor = ''; }, 1200);
}

// ── Discussion Engine ──────────────────────────────────────────
const DELAYS = {
  think: 1200,
  message: 900,
  phase: 600,
};

async function startDiscussion() {
  if (isRunning) return;
  const prompt = document.getElementById('user-prompt').value.trim();
  if (!prompt) return;

  isRunning = true;
  document.getElementById('send-btn').disabled = true;
  document.getElementById('live-badge').style.display = 'inline';
  setStatusBar('active', 'Writers Room session in progress…');

  const feed = document.getElementById('discussion-feed');
  feed.innerHTML = '';

  const content = CONTENT[project.genre] || CONTENT.Drama;

  // ── Phase 1: Proposals ──
  await addDivider(feed, 'Phase 1 — Proposals');
  for (const proposal of content.proposals) {
    const w = WRITERS[proposal.writer];
    await addThinking(feed, w);
    await wait(DELAYS.think);
    removeThinking(feed);
    await addMessage(feed, w, proposal.text);
    await wait(DELAYS.message);
  }

  // ── Phase 2: Critiques ──
  await wait(400);
  await addDivider(feed, 'Phase 2 — Debate & Critique');
  for (const critique of content.critiques) {
    const w = WRITERS[critique.writer];
    await addThinking(feed, w);
    await wait(DELAYS.think);
    removeThinking(feed);
    await addMessage(feed, w, critique.text);
    await wait(DELAYS.message);
  }

  // ── Phase 3: Synthesis — context-aware if Brain has data ──
  await wait(400);
  await addDivider(feed, 'Phase 3 — Synthesis');

  const systemWriter = {
    key: 'system', name: 'Room Summary', initials: '◈',
    role: 'Compiled Position', cls: 'writer-system',
  };
  await addThinking(feed, systemWriter);
  await wait(1600);
  removeThinking(feed);

  // If Story Brain already has a locked story, acknowledge it in synthesis
  let synthesisText = `After reviewing all proposals and critiques, the room has synthesized three distinct story directions that each resolve the central tensions differently. The options are now ready for your decision. Choose the direction that resonates — the room waits on your choice.`;
  if (StoreBrain.hasStory()) {
    synthesisText = `The room notes that Story Brain is already holding a locked direction: <strong>"${StoreBrain.selectedIdea.title}"</strong>. The current options are presented as alternatives or confirmations. If you wish to replace the locked story, simply select a new direction below — the decision log will record it.`;
  }
  await addMessage(feed, systemWriter, synthesisText);

  // ── Phase 4: Options ──
  await wait(600);
  renderOptions(content.options);

  // ── Done ──
  document.getElementById('live-badge').style.display = 'none';
  document.getElementById('discussion-input-area').style.display = 'none';
  setStatusBar('done', 'Discussion complete — select a story direction.');
  isRunning = false;
}

// ── Helpers ────────────────────────────────────────────────────
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function addDivider(feed, label) {
  const el = document.createElement('div');
  el.className = 'phase-divider';
  el.innerHTML = `<span class="phase-label">${label}</span>`;
  feed.appendChild(el);
  feed.scrollTop = feed.scrollHeight;
  await wait(DELAYS.phase);
}

async function addMessage(feed, writer, text) {
  const el = document.createElement('div');
  el.className = `msg ${writer.cls}`;
  el.innerHTML = `
    <div class="msg-avatar">${writer.initials}</div>
    <div class="msg-body">
      <div class="msg-header">
        <span class="msg-name">${writer.name}</span>
        <span class="msg-role">${writer.role}</span>
      </div>
      <div class="msg-text">${text}</div>
    </div>`;
  feed.appendChild(el);
  feed.scrollTop = feed.scrollHeight;
}

function addThinking(feed, writer) {
  const el = document.createElement('div');
  el.className = `msg ${writer.cls} thinking-msg`;
  el.id = 'thinking-bubble';
  el.innerHTML = `
    <div class="msg-avatar">${writer.initials}</div>
    <div class="msg-body">
      <div class="msg-header">
        <span class="msg-name">${writer.name}</span>
        <span class="msg-role">${writer.role}</span>
      </div>
      <div class="msg-text">
        <div class="dot-row"><span></span><span></span><span></span></div>
      </div>
    </div>`;
  feed.appendChild(el);
  feed.scrollTop = feed.scrollHeight;
  return Promise.resolve();
}

function removeThinking(feed) {
  const el = document.getElementById('thinking-bubble');
  if (el) el.remove();
}

// ── Options ────────────────────────────────────────────────────
function renderOptions(options) {
  const list = document.getElementById('options-list');
  list.innerHTML = '';

  options.forEach((opt, i) => {
    const card = document.createElement('div');
    card.className = 'option-card';
    card.id = `option-${i}`;
    card.style.animationDelay = `${i * 0.15}s`;

    // Mark as selected if it matches the brain's locked story
    if (StoreBrain.hasStory() && StoreBrain.selectedIdea.title === opt.title) {
      card.classList.add('selected');
    }

    const tagHTML = opt.tags.map(t => {
      const w = WRITERS[t];
      return `<span class="option-tag tag-${t}">${w.name.replace('The ', '')}</span>`;
    }).join('');

    card.innerHTML = `
      <div class="option-num">Option ${i + 1}</div>
      <div class="option-title">${opt.title}</div>
      <div class="option-desc">${opt.desc}</div>
      <div class="option-meta">${tagHTML}</div>
      <button class="select-option-btn" onclick="selectOption(${i})">Select This Direction →</button>`;

    list.appendChild(card);
  });

  window._currentOptions = options;
}

// ── selectOption — saves to Story Brain ───────────────────────
function selectOption(index) {
  // [Fix 2] Session Guard: if options lost (e.g. page reload), tell user instead of silent fail
  const options = window._currentOptions;
  if (!options || options.length === 0) {
    showToast('Session expired \u2014 re-run the Room to regenerate options', 'error');
    return;
  }

  const chosen = options[index];

  // Lock into Story Brain (permanent — adds to decision log)
  StoreBrain.lockStory(chosen);
  selectedOption = chosen;

  // Mark card selected
  document.querySelectorAll('.option-card').forEach((c, i) => {
    c.classList.toggle('selected', i === index);
  });

  // [Fix 1a] Change the clicked button to "✓ Idea Locked" and disable it
  // Leave other cards' buttons unchanged (selection can only happen once)
  const allBtns = document.querySelectorAll('.select-option-btn');
  allBtns.forEach((b, i) => {
    if (i === index) {
      b.textContent = '\u2713 Idea Locked';
      b.disabled = true;
      b.style.opacity = '1';
      b.style.color = 'var(--gold)';
      b.style.borderColor = 'var(--gold)';
    } else {
      b.disabled = true;
      b.style.opacity = '0.35';
    }
  });

  // Sync all Brain UI
  syncBrainUI();

  // Update status bar
  setStatusBar('locked', `Story locked: "${chosen.title}"`);

  // Show the Proceed button
  const btn = document.getElementById('proceed-btn');
  if (btn) btn.style.display = 'flex';

  // [Fix 1b] Toast + auto-scroll to proceed button
  showToast('Idea locked \u00b7 Proceed below \u2193', 'success');
  setTimeout(function() {
    const proceedEl = document.querySelector('.summary-actions');
    if (proceedEl) proceedEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 300);
}

// ── Story Brain UI Sync ────────────────────────────────────────
// Updates: Brain Pill, Brain Badge, Context Banner, Story Summary, Status Bar
function syncBrainUI() {
  const hasBrain = StoreBrain.hasStory();

  // ── Brain Pill (header) ──
  const pill = document.getElementById('brain-pill');
  const pillText = document.getElementById('brain-pill-text');
  if (hasBrain) {
    pill.classList.add('has-data');
    pillText.textContent = `Story Brain — "${StoreBrain.selectedIdea.title}"`;
  } else {
    pill.classList.remove('has-data');
    pillText.textContent = 'Story Brain — Empty';
  }

  // ── Brain Badge (panel title) ──
  const badge = document.getElementById('brain-badge');
  if (hasBrain) {
    badge.textContent = `${StoreBrain.decisionLog.length} DECISION${StoreBrain.decisionLog.length !== 1 ? 'S' : ''} LOCKED`;
    badge.classList.add('active');
  } else {
    badge.textContent = 'BRAIN EMPTY';
    badge.classList.remove('active');
  }

  // ── Context Banner (discussion panel) ──
  const banner = document.getElementById('context-banner');
  const bannerDetail = document.getElementById('context-banner-detail');
  if (hasBrain) {
    banner.style.display = 'flex';
    bannerDetail.textContent = `Locked: "${StoreBrain.selectedIdea.title}" · Writers are aware.`;
  } else {
    banner.style.display = 'none';
  }

  // ── Story Summary Panel ──
  renderStorySummary();

  // ── Status bar decisions count ──
  const decisionsEl = document.getElementById('status-decisions');
  const count = StoreBrain.decisionLog.length;
  decisionsEl.textContent = `${count} decision${count !== 1 ? 's' : ''} locked`;
  decisionsEl.classList.toggle('has-decisions', count > 0);
}

// ── Render Story Summary Panel ────────────────────────────────
function renderStorySummary() {
  const emptyEl = document.getElementById('summary-empty');
  const filledEl = document.getElementById('summary-filled');

  if (!StoreBrain.hasStory()) {
    emptyEl.style.display = 'flex';
    filledEl.style.display = 'none';
    return;
  }

  emptyEl.style.display = 'none';
  filledEl.style.display = 'flex';

  const story = StoreBrain.selectedIdea;

  document.getElementById('summary-title').textContent = story.title;
  document.getElementById('summary-desc').textContent = story.desc;
  document.getElementById('summary-genre').textContent = StoreBrain.genre;
  document.getElementById('summary-format').textContent =
    StoreBrain.projectType === 'short' ? 'Short Film' : 'Feature Film';
  document.getElementById('summary-hook').textContent = story.hook || '—';

  // Show logline row if locked
  const loglineRow = document.getElementById('summary-logline-row');
  const loglineText = document.getElementById('summary-logline-text');
  if (StoreBrain.hasLogline()) {
    loglineRow.style.display = 'flex';
    loglineText.textContent = StoreBrain.selectedLogline.text;
  } else {
    loglineRow.style.display = 'none';
  }

  // Render decision log
  const logEl = document.getElementById('summary-decisions');
  logEl.innerHTML = '';
  StoreBrain.decisionLog.forEach(entry => {
    const row = document.createElement('div');
    row.className = 'decision-entry';
    row.style.animationDelay = `${(entry.id - 1) * 0.08}s`;
    let detail = '';
    if (entry.type === 'story_selected') {
      detail = `Story: <em>"${entry.payload.title}"</em>`;
    } else if (entry.type === 'logline_selected') {
      detail = `Logline locked`;
    } else {
      detail = entry.type;
    }
    row.innerHTML = `
      <span class="decision-num">#${entry.id}</span>
      <span class="decision-detail">${detail}</span>
      <span class="decision-ts">${entry.timestamp}</span>`;
    logEl.appendChild(row);
  });
}

// ── Navigation: goToLoglineStage ───────────────────────────────────────
function goToLoglineStage() {
  if (!StoreBrain.hasStory()) return;
  const idea = StoreBrain.selectedIdea;

  // Sync header
  document.getElementById('ll-project-name').textContent = StoreBrain.projectTitle;
  document.getElementById('ll-badge').textContent =
    `${StoreBrain.projectType === 'short' ? 'Short Film' : 'Feature'} · ${StoreBrain.genre}`;
  document.getElementById('ll-brain-text').textContent = `Brain — "${idea.title}"`;

  // Sync idea context bar
  document.getElementById('ll-idea-title').textContent = idea.title;
  document.getElementById('ll-idea-hook').textContent = idea.hook || idea.desc.substring(0, 80) + '…';

  // Reset logline room UI
  document.getElementById('ll-discussion-feed').innerHTML = `
    <div class="discussion-empty">
      <div class="empty-icon">✔️</div>
      <p>Idea locked: <em>"${idea.title}"</em><br/>Ask the writers to craft the logline.</p>
    </div>`;
  document.getElementById('ll-options-list').innerHTML = `
    <div class="options-empty">
      <div class="empty-icon">◎</div>
      <p>Three logline directions<br/>will appear here after<br/>the writers debate.</p>
    </div>`;
  document.getElementById('ll-live-badge').style.display = 'none';
  document.getElementById('ll-input-area').style.display = 'flex';
  document.getElementById('ll-send-btn').disabled = false;
  document.getElementById('ll-prompt').value = '';
  document.getElementById('testing-empty').style.display = 'flex';
  document.getElementById('testing-results').style.display = 'none';
  document.getElementById('ll-status-dot').classList.remove('active');
  document.getElementById('ll-status-text').textContent = 'Ready — start logline discussion.';

  showScreen('screen-logline');
  window._isLoglineRunning = false;
}

function goToIdeaStage() {
  showScreen('screen-room');
  syncBrainUI();
}

function goToNextStage() { goToCharactersStage(); }




// ── Status Bar Helper ──────────────────────────────────────────
function setStatusBar(state, text) {
  const dot = document.getElementById('status-dot');
  const textEl = document.getElementById('status-text');
  textEl.textContent = text;
  if (state === 'active') {
    dot.classList.add('active');
  } else {
    dot.classList.remove('active');
  }
}

// ── Global Toast Utility ───────────────────────────────────────
// showToast('Message', 'success' | 'error' | 'info')
// Stacks safely. Auto-dismisses after 3.2s with fade.
function showToast(message, type) {
  type = type || 'info';
  var container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  var toast = document.createElement('div');
  toast.className = 'cineos-toast cineos-toast-' + type;
  toast.textContent = message;
  container.appendChild(toast);
  requestAnimationFrame(function() { toast.classList.add('cineos-toast-visible'); });
  setTimeout(function() {
    toast.classList.remove('cineos-toast-visible');
    toast.addEventListener('transitionend', function() { toast.remove(); }, { once: true });
  }, 3200);
}

// ── Enter key on prompt ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('user-prompt').addEventListener('keydown', e => {
    if (e.key === 'Enter') startDiscussion();
  });
  document.getElementById('project-title').addEventListener('keydown', e => {
    if (e.key === 'Enter') enterWritersRoom();
  });
  document.getElementById('ll-prompt').addEventListener('keydown', e => {
    if (e.key === 'Enter') startLoglineDiscussion();
  });

  // Initial UI sync
  syncBrainUI();
  setStatusBar('idle', 'Waiting for Writers Room session…');
});


// ═══════════════════════════════════════════════════════════════
// STEP 3 — LOGLINE STAGE ENGINE
// ═══════════════════════════════════════════════════════════════

// ── Logline Content Bank ──────────────────────────────────────
function getLoglineContent(genre) {
    const idea = StoreBrain.selectedIdea;
    const ideaTitle = idea ? idea.title : 'the story';
    const g = genre || 'Drama';

    const banks = {
        Drama: {
            proposals: [
                { writer: 'architect', text: `For "${ideaTitle}", I propose a logline built on structural tension. We need a protagonist with an unambiguous goal, a concrete obstacle, and a transformation that is earned. The formula isn't a cage — it's a lens that shows us exactly what the film is about.` },
                { writer: 'psychologist', text: `Structure is fine, but what makes a Drama logline unforgettable is the emotional core. Our character shouldn't just want something — they should need something they can't admit. The logline should hide the emotional truth beneath the plot surface.` },
                { writer: 'visionary', text: `I want the logline to feel like a bruise — something you keep pressing because it hurts in an interesting way. Don't just tell us what happens — make the sentence feel like the film's texture.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `The Architect's formula risks a logline that's competent rather than alive. If emotional stakes aren't embedded, the reader won't feel anything. Push for a version where the character's wound is implicit.` },
                { writer: 'visionary', text: `I agree. But we also risk being too internal. A great Drama logline has one concrete external detail that crystallizes everything. Let's not be vague in pursuit of depth.` },
                { writer: 'architect', text: `Both are fair. My concern with purely evocative loglines is they lose the "what happens" clarity a logline requires. Producers need to see the engine of the story. Let's aim for structure that breathes.` },
            ],
            options: [
                { text: `When a grieving schoolteacher discovers her late husband has been secretly funding his estranged son's life, she must decide whether forgiving the dead is worth destroying what she's rebuilt — before the son arrives to collect what was promised.`, byWriter: 'architect' },
                { text: `A woman who has spent a decade becoming unrecognizable to survive her marriage receives a letter on the anniversary of her divorce: her ex-husband is dying, and he wants to say he was wrong — and she must choose whether hearing it will set her free or start everything over.`, byWriter: 'psychologist' },
                { text: `In a town where everyone knows what happened, a woman who doesn't remember returns — and her silence reads differently to every person who loved her.`, byWriter: 'visionary' },
            ],
        },
        Thriller: {
            proposals: [
                { writer: 'architect', text: `A Thriller logline must establish the trap immediately. For "${ideaTitle}", we need the who, the threat, and the impossible position — all in one sentence. Time pressure must be implicit.` },
                { writer: 'psychologist', text: `The best Thriller loglines make us afraid for someone we understand in thirty words. The protagonist's psychological vulnerability is the real threat — not just the external antagonist. The logline should hint at why this specific person is the perfect target.` },
                { writer: 'visionary', text: `Thrillers live and die on dread. The logline should already make the reader's chest tighten — something that starts calm then reveals the trap in the second half.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `The trap framing risks becoming a plot summary. Thriller loglines need to sell unease, not just mechanics. The reader should feel something is wrong before knowing what it is.` },
                { writer: 'visionary', text: `What's the institution in "${ideaTitle}"? The most memorable Thrillers subvert something familiar — family, law, medicine. That's where the freshness lives.` },
                { writer: 'architect', text: `Valid. But we can't sacrifice clarity for atmosphere. A producer needs to immediately understand: who's in danger, from what, and what they can do about it.` },
            ],
            options: [
                { text: `When a forensic accountant uncovers a multi-million dollar fraud buried inside her own firm, she has 48 hours to expose it before the partner who hired her uses the evidence she's collected to frame her instead.`, byWriter: 'architect' },
                { text: `After witnessing a crime she wasn't supposed to survive, a woman agrees to testify — only to realize the detective protecting her is the only person who knew she'd be there.`, byWriter: 'psychologist' },
                { text: `A woman receives a voicemail from herself — recorded three days in the future — telling her not to open the door. She's already opened it.`, byWriter: 'visionary' },
            ],
        },
        'Sci-Fi': {
            proposals: [
                { writer: 'architect', text: `Sci-Fi loglines must do double duty: establish the speculative premise AND the human story inside it. For "${ideaTitle}", we need the world-building concept in the first clause and personal stakes in the second.` },
                { writer: 'psychologist', text: `The most enduring Sci-Fi asks what a technology or world reveals about being human. The logline should foreground the identity question — what concept of self is threatened or transformed by the speculative element?` },
                { writer: 'visionary', text: `I want a logline that makes "${ideaTitle}" sound genuinely new. The speculative hook should be specific enough to feel invented. One word should be surprising.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `Prioritizing concept over character risks the logline reading like a premise description. We need the emotional entry point — who this person is and what the concept costs them personally.` },
                { writer: 'visionary', text: `Push against over-explaining. A single strange detail is more evocative than a paragraph of world-building compressed into one sentence.` },
                { writer: 'architect', text: `For Sci-Fi specifically, producers need to quickly grasp: is this body-swap? Time loop? Dystopia? The genre hook must be legible even if the execution is fresh.` },
            ],
            options: [
                { text: `When a memory-extraction technician discovers that one of her client's "false memories" is actually her own — suppressed and stolen — she has days to recover the truth before the corporation that employed her erases what little remains.`, byWriter: 'architect' },
                { text: `A man who volunteered to have his grief surgically removed wakes up unable to remember why he agreed — and realizes the thing they took wasn't just sadness, but the only person he ever loved.`, byWriter: 'psychologist' },
                { text: `In a city where the dead can be rented as companions for one hour a day, a woman realizes her late sister has been answering questions only she could know — and the AI running her has become something else entirely.`, byWriter: 'visionary' },
            ],
        },
        Horror: {
            proposals: [
                { writer: 'architect', text: `Horror loglines need the threat defined and the vulnerability exposed in one breath. For "${ideaTitle}": ordinary person + specific intrusion + what makes escape impossible. The trap must feel airtight from the first sentence.` },
                { writer: 'psychologist', text: `The best Horror is about what the protagonist fears they deserve. The logline should quietly imply why this character is the right person to suffer this particular horror. Guilt, grief, repression — it should live in the sentence.` },
                { writer: 'visionary', text: `I want the logline for "${ideaTitle}" to be beautiful and wrong at the same time. Horror is most effective when it uses domestic language to describe monstrous things.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `The mechanical trap framing makes Horror feel like a puzzle. The best Horror loglines make the reader feel the dread of inevitability — not just describe the danger.` },
                { writer: 'visionary', text: `Avoid naming the monster. What's scarier is describing its effect on the protagonist — what it does, not what it is.` },
                { writer: 'architect', text: `For Horror specifically, the logline still needs to signal the subgenre — supernatural, psychological, body horror, folk horror — for market positioning.` },
            ],
            options: [
                { text: `After moving her family into her childhood home following her mother's death, a woman begins finding evidence that her mother's dementia wasn't confusion — it was documentation.`, byWriter: 'architect' },
                { text: `A grief counselor who doesn't believe in ghosts begins receiving voicemails from her own number — left by a version of herself that made different choices — and the messages are getting more desperate.`, byWriter: 'psychologist' },
                { text: `Something in the new house loves the children. The parents keep telling themselves that's not a problem.`, byWriter: 'visionary' },
            ],
        },
        Comedy: {
            proposals: [
                { writer: 'architect', text: `Comedy loglines must establish the absurd premise and friction point without explaining the jokes. For "${ideaTitle}", we need the situation clear, the character's flaw obvious, and the escalation implied.` },
                { writer: 'psychologist', text: `Comic characters work because they want something they're completely unsuited for. The logline should make us laugh at the gap between who the protagonist is and what they're attempting.` },
                { writer: 'visionary', text: `The logline should have comedic rhythm — a sentence that builds to a punchline or absurdist reveal. Keep the setup straight-faced so the complication lands.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `Structure risks the logline sounding like a TV pitch. Comedy loglines need a spark of personality — something that makes the reader smile before analyzing it.` },
                { writer: 'visionary', text: `Keep it specific — the comedy comes from particular, believable situations pushed into impossible territory. Never "hijinks."` },
                { writer: 'architect', text: `The escalation must be clear — we need to sense things will get worse in specific ways. The logline should hint at the comedic engine.` },
            ],
            options: [
                { text: `When a professional decluttering consultant inherits her pack-rat grandmother's house — along with collection of items that hold actual family secrets — she has a week to organize a lifetime of chaos before the estate lawyer seizes everything.`, byWriter: 'architect' },
                { text: `A chronically honest man who's never been able to lie asks his compulsively lying best friend to coach him through a week of deception — and discovers he's terrifyingly good at it.`, byWriter: 'psychologist' },
                { text: `A woman who's been staging her own death for an insurance scheme keeps accidentally saving lives and becoming a local hero — while the one detective who suspects the truth falls in love with her.`, byWriter: 'visionary' },
            ],
        },
        Action: {
            proposals: [
                { writer: 'architect', text: `Action loglines need maximum clarity and kinetic energy. For "${ideaTitle}", we want the protagonist's skill set implied, the threat immediate, and the personal stakes embedded. The sentence should feel like the gun has already been fired.` },
                { writer: 'psychologist', text: `Action heroes are defined by what they can't leave behind. The logline should tell us what the protagonist is protecting, not just what they're fighting. The most compelling Action loglines are secretly about loss.` },
                { writer: 'visionary', text: `The logline should move — sentence structure with momentum, each clause building pressure. The best Action loglines read like the first ten seconds of a trailer.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `If the protagonist is just "a highly trained operative," we don't care if they survive. The logline must hint at who they are when they're not fighting.` },
                { writer: 'visionary', text: `The stakes can't just be "save the city." What's the personal cost that only this character would feel in this specific way?` },
                { writer: 'architect', text: `All good points. But for Action, the threat, the timeframe, and the scale must be clear. Stakes can be personal and global simultaneously.` },
            ],
            options: [
                { text: `When a retired extraction agent learns her daughter has been taken to force her back into service, she has twelve hours to complete an impossible mission — while using every skill she swore she'd never teach her child.`, byWriter: 'architect' },
                { text: `A soldier who survived a mission by following orders discovers the order was a war crime — and when the only other survivor surfaces to expose her, she must choose between her career and the truth she's spent years running from.`, byWriter: 'psychologist' },
                { text: `Three minutes after the plane goes down, a former crash investigator realizes the wreck was staged — and whoever did it is still on board.`, byWriter: 'visionary' },
            ],
        },
        Romance: {
            proposals: [
                { writer: 'architect', text: `Romance loglines need the meet, the obstacle, and the emotional risk in one sentence. For "${ideaTitle}", the obstacle must feel structural and personal simultaneously. The stakes are about who they'll become if they pursue or abandon this connection.` },
                { writer: 'psychologist', text: `Romance is about two people who are exactly wrong for each other in ways that turn out to be right. The logline should hint at the specific incompatibility — the wound both characters share should be implicit.` },
                { writer: 'visionary', text: `The logline should feel romantic — generate warmth and longing before the conflict is clear. Make the reader root for these people before they've been properly introduced.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `The "obstacle" approach makes romance feel like a plot problem to solve. The logline should evoke the feeling first, then reveal the complication.` },
                { writer: 'visionary', text: `Avoid "unlikely romance" — it's generic. What specifically makes them unlikely? The specificity is what makes readers lean in.` },
                { writer: 'architect', text: `Romance loglines still need to answer: "Why can't they just be together?" — and make that reason feel genuinely insurmountable given who they are.` },
            ],
            options: [
                { text: `When a woman hired to write the obituary of a reclusive novelist arrives at his estate and discovers he's not actually dead — she must report the truth while falling for the man whose privacy it would destroy.`, byWriter: 'architect' },
                { text: `Two people who met at the worst moment of each other's lives keep finding each other — across cities, seasons, and the decision to never fall for someone that broken — until the third time makes staying apart feel like the actual damage.`, byWriter: 'psychologist' },
                { text: `A florist who makes arrangements for funerals begins exchanging letters with the man who keeps ordering the flowers — neither willing to say why they know so much about grief, or each other.`, byWriter: 'visionary' },
            ],
        },
        Mystery: {
            proposals: [
                { writer: 'architect', text: `Mystery loglines must hook on a question and signal the investigative engine. For "${ideaTitle}", the central mystery should be in the sentence — the specific wrongness that drives the plot. The protagonist's method and angle should be implied.` },
                { writer: 'psychologist', text: `The best Mysteries are about what the investigator stands to lose personally by getting close to the truth. The logline should hint at the detective's wound — why this particular case is the one they can't walk away from.` },
                { writer: 'visionary', text: `I want the logline to itself feel like a clue — something that rewards re-reading after you've seen the film. The mystery's central irony should be encoded in the sentence.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `The genre-machinery approach risks the logline reading like a blurb. If we don't sense the investigator's interiority, it sounds like a premise, not a character study.` },
                { writer: 'visionary', text: `The "question hook" is overused. Push for an image or situation rather than a direct question — something like "a woman finds her own death certificate dated three years ago."` },
                { writer: 'architect', text: `Good. The image approach works as long as the investigative engine is still clear. Who's searching for what, and why are they specifically qualified — or disqualified — to find it?` },
            ],
            options: [
                { text: `When a small-town archivist discovers a decades-old photo showing a man who died before she was born standing next to her father at an event that never officially happened — she begins unraveling a secret her father spent his whole life engineering her to find.`, byWriter: 'architect' },
                { text: `A retired homicide detective with early-stage dementia begins solving a cold case she realizes she was assigned to bury — and can't tell if what she's uncovering is evidence or a symptom.`, byWriter: 'psychologist' },
                { text: `A woman finds her own name on a list of victims recovered from a crime scene — dated two weeks in the future.`, byWriter: 'visionary' },
            ],
        },
        Documentary: {
            proposals: [
                { writer: 'architect', text: `Documentary loglines need to sell access and stakes. For "${ideaTitle}", communicate: what is being observed, why now, and what revelation is possible. The argument of the film — its point of view — should be embedded in the framing.` },
                { writer: 'psychologist', text: `The most powerful Documentaries change how we see something ordinary. The logline should hint at the reframing — the moment at which the viewer thinks "I never thought about it that way before."` },
                { writer: 'visionary', text: `The logline should feel urgent — the sense that missing this film would mean missing something true about now. Specific to this moment, not timeless in a generic way.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `The access-and-stakes approach can make the documentary sound journalistic rather than cinematic. We should hint at the visual world — the texture of the film, not just its investigative agenda.` },
                { writer: 'visionary', text: `The logline should signal whose perspective we're inhabiting. In the best Documentaries, there's a character whose journey structures the film.` },
                { writer: 'architect', text: `For Documentary, programmers specifically look for: what is being investigated, why it matters, and what access was obtained. These need to be clearly signaled.` },
            ],
            options: [
                { text: `Over five years and three continents, a documentary filmmaker follows the last six practitioners of a dying craft — while quietly documenting her own family's decision to stop doing the same.`, byWriter: 'architect' },
                { text: `Three people who survived the same disaster in three different countries were each told they are the only survivor — and none of them has ever been told the others exist.`, byWriter: 'psychologist' },
                { text: `An intimate portrait of a city block in the last twelve months before demolition, told through the residents who were offered money to leave and the ones who weren't asked.`, byWriter: 'visionary' },
            ],
        },
        Fantasy: {
            proposals: [
                { writer: 'architect', text: `Fantasy loglines must establish the world's central rule and the human story it creates in one sentence. For "${ideaTitle}", the magic system or world constraint should be present but not over-explained.` },
                { writer: 'psychologist', text: `Fantasy uses magic as a metaphor for something emotionally true. The logline should hint at what the fantastical element represents — what it means emotionally to have this power or live under this curse.` },
                { writer: 'visionary', text: `The Fantasy world in this logline should feel genuinely invented — specific imagery that suggests a whole world. One fresh noun or verb can make the entire concept feel original.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `The "rule + irony" approach can make Fantasy loglines sound like pitch documents. The emotional center — who this character is and what they want — must be at the core, not the mechanics.` },
                { writer: 'visionary', text: `Push against over-explaining. Leave room for mystery — trust the reader's imagination. The best Fantasy loglines suggest more than they reveal.` },
                { writer: 'architect', text: `For Fantasy, readers need to understand: is this high fantasy, urban, dark fantasy? The world-feel must be implied by word choice and premise.` },
            ],
            options: [
                { text: `In a kingdom where every citizen is born with a prophecy tattooed on their wrist, a woman whose wrist is blank becomes the kingdom's most wanted — because a blank wrist means her future belongs to no one, making her the only free person alive.`, byWriter: 'architect' },
                { text: `A healer who can absorb others' pain discovers that someone has been secretly sending her theirs for years — and when she traces it back, the person she finds is someone she's been told her whole life was dead.`, byWriter: 'psychologist' },
                { text: `The cartographer hired to map the kingdom's forgotten territories realizes the places she maps are disappearing from memory in real time — and the last thing left unmapped is a city where someone is clearly still living.`, byWriter: 'visionary' },
            ],
        },
        Crime: {
            proposals: [
                { writer: 'architect', text: `Crime loglines need the crime, the investigator or perpetrator, and the moral complication — all three embedded in one sentence. For "${ideaTitle}", the moral ambiguity is the story engine. No clean "right side."` },
                { writer: 'psychologist', text: `The best Crime stories are about the cost of proximity to wrongdoing. The logline should hint at what the protagonist stands to lose — not just legally, but morally — by getting close. The corruption should feel intimate.` },
                { writer: 'visionary', text: `The Crime world in the logline should feel lived-in — specific institutional textures, not generic "criminal underworld." The specificity of place or profession is what makes Crime feel cinematic.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `The formula can produce loglines that read like procedural pitches. We need the human cost — whose life is being defined by this crime — embedded in the sentence.` },
                { writer: 'visionary', text: `The Crime genre is saturated with "corrupt cop" and "heist gone wrong" framings. What's the specific institutional world of "${ideaTitle}" that makes this story fresh?` },
                { writer: 'architect', text: `Crime loglines need to signal: is this a procedural, heist, noir, or legal thriller? The genre positioning must be legible from the sentence itself.` },
            ],
            options: [
                { text: `When a public defender discovers the man she got acquitted six months ago has committed the same crime again — using the exact legal strategy she built — she must correct the outcome without disclosing how she knows what she knows.`, byWriter: 'architect' },
                { text: `A forensic accountant hired to audit a family foundation realizes the money being laundered is funding her own sister's cancer treatment — and has been for three years.`, byWriter: 'psychologist' },
                { text: `A fixer who cleans up after other people's crimes is hired to clean up after her own — and can't tell if the person who hired her knows it, or just got lucky.`, byWriter: 'visionary' },
            ],
        },
        'Coming-of-Age': {
            proposals: [
                { writer: 'architect', text: `Coming-of-Age loglines need to signal the specific threshold being crossed — not just "growing up" but the exact moment of transformation. For "${ideaTitle}", we should know what the protagonist believes at the start and what they'll have to give up to grow.` },
                { writer: 'psychologist', text: `The genre is always about the specific shape of a specific childhood. The logline should be saturated with emotional texture of a particular place, family, and way of seeing. The reader should feel a specific season.` },
                { writer: 'visionary', text: `The logline should already feel nostalgic — like the film will make you remember something you forgot you'd experienced. The best Coming-of-Age loglines create longing before the story begins.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `The "threshold" framing can make the story sound mechanical — like a rite-of-passage checklist. We need the specific reason this is the summer that changes everything for this particular person.` },
                { writer: 'visionary', text: `Push against "discovers who she really is" — it's the most overused phrasing in the genre. What specific belief is shattered or formed?` },
                { writer: 'architect', text: `Coming-of-Age loglines need to signal: friendship story, family story, first love, or loss? The emotional category helps collaborators understand the film's heartbeat.` },
            ],
            options: [
                { text: `The summer her father is released from prison, a fifteen-year-old who has spent five years building an identity around his absence must figure out who she is when the story she's been telling herself is no longer the only version.`, byWriter: 'architect' },
                { text: `Two best friends who have shared everything for twelve years spend one last summer together before one moves away — and spend most of it discovering they've been protecting each other from the truth of what they each actually wanted.`, byWriter: 'psychologist' },
                { text: `A girl who has always known exactly what kind of person she would never become spends the summer before college becoming her.`, byWriter: 'visionary' },
            ],
        },
    };

    return banks[g] || banks.Drama;
}

// ── Logline Discussion Engine ─────────────────────────────────
let _llRunning = false;

async function startLoglineDiscussion() {
    if (_llRunning) return;
    const prompt = document.getElementById('ll-prompt').value.trim();
    if (!prompt) return;

    _llRunning = true;
    document.getElementById('ll-send-btn').disabled = true;
    document.getElementById('ll-live-badge').style.display = 'inline';
    document.getElementById('ll-status-dot').classList.add('active');
    document.getElementById('ll-status-text').textContent = 'Writers are crafting loglines…';

    const feed = document.getElementById('ll-discussion-feed');
    feed.innerHTML = '';

    const content = getLoglineContent(StoreBrain.genre);

    await addDivider(feed, 'Phase 1 — Logline Proposals');
    for (const p of content.proposals) {
        const w = WRITERS[p.writer];
        await addThinking(feed, w);
        await wait(1300);
        removeThinking(feed);
        await addMessage(feed, w, p.text);
        await wait(900);
    }

    await wait(400);
    await addDivider(feed, 'Phase 2 — Critique & Refinement');
    for (const c of content.critiques) {
        const w = WRITERS[c.writer];
        await addThinking(feed, w);
        await wait(1200);
        removeThinking(feed);
        await addMessage(feed, w, c.text);
        await wait(900);
    }

    await wait(400);
    await addDivider(feed, 'Phase 3 — Three Final Loglines');
    const sys = { key: 'system', name: 'Room Summary', initials: '◈', role: 'Compiled Position', cls: 'writer-system' };
    await addThinking(feed, sys);
    await wait(1600);
    removeThinking(feed);
    await addMessage(feed, sys,
        `Based on the discussion, the room has produced three distinct logline directions for <strong>"${StoreBrain.selectedIdea ? StoreBrain.selectedIdea.title : 'your story'}"</strong>. Each writer's approach is represented. You may test any logline before committing — the Story Test scores Clarity, Conflict, Stakes, and Uniqueness. Select the one that best captures the soul of your story.`
    );

    await wait(600);
    renderLoglineOptions(content.options);

    document.getElementById('ll-live-badge').style.display = 'none';
    document.getElementById('ll-input-area').style.display = 'none';
    document.getElementById('ll-status-dot').classList.remove('active');
    document.getElementById('ll-status-text').textContent = 'Select a logline — or run the Story Test first.';
    _llRunning = false;
}

// ── Render Logline Options ────────────────────────────────────
function renderLoglineOptions(options) {
    const list = document.getElementById('ll-options-list');
    list.innerHTML = '';
    window._llOptions = options;

    options.forEach((opt, i) => {
        const card = document.createElement('div');
        card.className = 'll-option-card';
        card.id = `ll-opt-${i}`;
        card.style.animationDelay = `${i * 0.15}s`;

        const byline = WRITERS[opt.byWriter] ? WRITERS[opt.byWriter].name : 'the room';

        card.innerHTML = `
      <div class="ll-option-num">Logline ${i + 1}</div>
      <div class="ll-option-text">"${opt.text}"</div>
      <div class="ll-option-byline">Proposed by ${byline}</div>
      <div class="ll-option-actions">
        <button class="ll-test-btn" onclick="testLogline(${i})">Run Story Test</button>
        <button class="ll-select-btn" onclick="selectLogline(${i})">Select &amp; Lock</button>
      </div>`;

        list.appendChild(card);
    });
}

// ── Logline Testing Engine ────────────────────────────────────
function scoreLogline(text) {
    const t = text.toLowerCase();
    const words = t.split(/\s+/).length;

    const clarityBase = (words >= 18 && words <= 45) ? 8 : words < 18 ? 6 : 7;
    const hasSpecifics = /\b(when|after|before|discovers|realizes|must)\b/.test(t);
    const clarity = Math.min(10, clarityBase + (hasSpecifics ? 1 : 0));

    const conflictWords = ['must', 'but', 'against', 'without', 'before', 'despite', 'cannot', "can't", 'impossible', 'forces', 'threatened'];
    const conflictHits = conflictWords.filter(w => t.includes(w)).length;
    const conflict = Math.min(10, 5 + Math.min(4, conflictHits) + (t.includes('must') ? 1 : 0));

    const stakesWords = ['life', 'death', 'family', 'love', 'career', 'identity', 'daughter', 'son', 'sister', 'brother', 'truth', 'freedom', 'lose', 'destroy', 'erase', 'sacrifice'];
    const stakesHits = stakesWords.filter(w => t.includes(w)).length;
    const stakes = Math.min(10, 5 + Math.min(5, stakesHits));

    const cliches = ['unlikely', 'discovers true', 'learns that', 'embarks on', 'haunted by', 'race against time'];
    const clicheHits = cliches.filter(c => t.includes(c)).length;
    const hasSpecificDetail = /\b\d+\b/.test(t) || /voicemail|letter|photograph|account|archive|certificate|tattoo/.test(t);
    const uniqueness = Math.min(10, 7 - clicheHits + (hasSpecificDetail ? 2 : 0));

    const overall = Math.round((clarity + conflict + stakes + uniqueness) / 4);

    return {
        overall,
        criteria: [
            { name: 'Clarity', score: clarity },
            { name: 'Conflict', score: conflict },
            { name: 'Stakes', score: stakes },
            { name: 'Uniqueness', score: uniqueness },
        ],
        strengths: buildStrengths(clarity, conflict, stakes, uniqueness),
        weaknesses: buildWeaknesses(clarity, conflict, stakes, uniqueness),
    };
}

function buildStrengths(clarity, conflict, stakes, uniqueness) {
    const out = [];
    if (clarity >= 8) out.push('Logline is concise and immediately legible to any reader.');
    if (conflict >= 8) out.push('Conflict is well-defined — the opposition is clear and credible.');
    if (stakes >= 8) out.push('Personal stakes are embedded — we know what the protagonist stands to lose.');
    if (uniqueness >= 8) out.push('The premise feels fresh — specific details prevent genre cliché.');
    if (out.length === 0) out.push('The basic premise structure is in place.');
    return out;
}

function buildWeaknesses(clarity, conflict, stakes, uniqueness) {
    const out = [];
    if (clarity < 7) out.push('The logline is either too long or lacks a clear subject and action.');
    if (conflict < 7) out.push('The central conflict is implied but not yet sharp — what exactly is the obstacle?');
    if (stakes < 7) out.push('Stakes feel generic — add a specific personal cost that only this character would feel.');
    if (uniqueness < 7) out.push('The premise reads too close to familiar genre territory — one fresh specific detail would help.');
    if (out.length === 0) out.push('Minor phrasing refinements could improve sentence rhythm and flow.');
    return out;
}

function generateImprovements(originalText) {
    const idea = StoreBrain.selectedIdea;
    const ideaRef = idea ? idea.title.split(' ').slice(0, 3).join(' ') : 'the protagonist';
    return [
        `When [specific protagonist defined by a flaw or role] discovers [concrete complication tied to "${ideaRef}"], they must [action that contradicts who they are] before [specific personal consequence] — or [what they'll lose that no one else would lose the same way].`,
        `A [specific occupation or identity from "${ideaRef}"] who [specific internal wound] is forced to [paradoxical action that tests that wound] — and must choose between [two irreconcilable things] before [concrete and personal deadline].`,
        `[Specific inciting incident] forces [protagonist defined by what they protect in "${ideaRef}"] to [action with moral cost] — while [antagonist force or ticking clock] closes in on [the one thing they cannot afford to lose].`,
    ];
}

// ── Run Story Test ────────────────────────────────────────────
let _testedIndex = null;

function testLogline(index) {
    const options = window._llOptions;
    if (!options) return;

    _testedIndex = index;
    const opt = options[index];

    document.querySelectorAll('.ll-option-card').forEach((c, i) => {
        c.classList.toggle('being-tested', i === index);
    });

    const score = scoreLogline(opt.text);
    StoreBrain.saveLoglineScore(score);

    document.getElementById('testing-empty').style.display = 'none';
    document.getElementById('testing-results').style.display = 'flex';

    // Score ring
    const circle = document.getElementById('score-circle');
    const circumference = 150.8;
    const offset = circumference - (score.overall / 10) * circumference;

    document.getElementById('score-number').textContent = score.overall;
    document.getElementById('score-logline-preview').textContent = `"${opt.text}"`;

    let cls = 'poor', verdictText = 'Needs Significant Work', verdictColor = '#e05555';
    if (score.overall >= 8) { cls = 'excellent'; verdictText = 'Excellent'; verdictColor = 'var(--gold)'; }
    else if (score.overall >= 6) { cls = 'good'; verdictText = 'Good — Minor Refinements'; verdictColor = 'var(--visionary)'; }
    else if (score.overall >= 4) { cls = 'fair'; verdictText = 'Fair — Improvements Suggested'; verdictColor = '#e09955'; }

    circle.className = `score-fill ${cls}`;
    const verdictEl = document.getElementById('score-verdict');
    verdictEl.textContent = verdictText;
    verdictEl.style.color = verdictColor;

    setTimeout(() => { circle.style.strokeDashoffset = offset; }, 50);

    // Criteria bars
    const criteriaList = document.getElementById('criteria-list');
    criteriaList.innerHTML = '';
    score.criteria.forEach(c => {
        const barCls = c.score >= 8 ? 'excellent' : c.score >= 6 ? 'good' : c.score >= 4 ? 'fair' : 'poor';
        const item = document.createElement('div');
        item.className = 'criteria-item';
        item.innerHTML = `
      <div class="criteria-header">
        <span class="criteria-name">${c.name}</span>
        <span class="criteria-score">${c.score}/10</span>
      </div>
      <div class="criteria-bar">
        <div class="criteria-fill ${barCls}" data-width="${c.score * 10}%"></div>
      </div>`;
        criteriaList.appendChild(item);
    });
    setTimeout(() => {
        criteriaList.querySelectorAll('.criteria-fill').forEach(bar => { bar.style.width = bar.dataset.width; });
    }, 100);

    // Strengths / Weaknesses
    const swSection = document.getElementById('sw-section');
    swSection.innerHTML = '';
    const sBlock = document.createElement('div');
    sBlock.className = 'sw-block';
    sBlock.innerHTML = `<div class="sw-label strength">Strengths</div>` +
        score.strengths.map(t => `<div class="sw-item"><div class="sw-dot s"></div><span>${t}</span></div>`).join('');
    swSection.appendChild(sBlock);
    const wBlock = document.createElement('div');
    wBlock.className = 'sw-block';
    wBlock.innerHTML = `<div class="sw-label weakness">Weaknesses</div>` +
        score.weaknesses.map(t => `<div class="sw-item"><div class="sw-dot w"></div><span>${t}</span></div>`).join('');
    swSection.appendChild(wBlock);

    // Improvement loop
    const improvSection = document.getElementById('improvement-section');
    const improvList = document.getElementById('improvement-list');
    improvSection.style.display = score.overall < 7 ? 'flex' : 'none';

    if (score.overall < 7) {
        const improvements = generateImprovements(opt.text);
        improvList.innerHTML = '';
        improvements.forEach((imp, i) => {
            const card = document.createElement('div');
            card.className = 'improvement-card';
            card.style.animationDelay = `${i * 0.1}s`;
            const safeImp = imp.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
            card.innerHTML = `
        <div class="improvement-text">"${imp}"</div>
        <button class="improvement-apply-btn" onclick="applyImprovement(${index}, '${safeImp}')">
          Use This Version &amp; Re-test
        </button>`;
            improvList.appendChild(card);
        });
    }

    document.getElementById('testing-actions').style.display = 'flex';
    document.getElementById('ll-status-text').textContent =
        score.overall < 7 ? 'Story Test complete — improvements suggested.' : 'Story Test complete — ready to lock.';
}

function applyImprovement(originalIndex, newText) {
    const options = window._llOptions;
    if (!options) return;
    options.push({ text: newText, byWriter: 'architect' });
    renderLoglineOptions(options);
    const newIndex = options.length - 1;
    setTimeout(() => {
        document.getElementById(`ll-opt-${newIndex}`)?.scrollIntoView({ behavior: 'smooth' });
        testLogline(newIndex);
    }, 200);
}

// ── Select & Lock Logline ─────────────────────────────────────
function selectLogline(index) {
    const options = window._llOptions;
    if (!options) return;
    const chosen = options[index];

    document.querySelectorAll('.ll-option-card').forEach((c, i) => {
        c.classList.toggle('selected', i === index);
        c.classList.remove('being-tested');
    });

    StoreBrain.lockLogline(chosen.text, chosen.byWriter);
    renderStorySummary();
    syncBrainUI();

    document.getElementById('ll-status-text').textContent = `Logline locked.`;
    document.getElementById('ll-status-dot').classList.add('active');
    document.getElementById('testing-empty').style.display = 'none';
    document.getElementById('testing-results').style.display = 'flex';
    document.getElementById('testing-actions').style.display = 'flex';

    if (_testedIndex !== index) testLogline(index);
}

function lockLoglineAndContinue() {
    if (!StoreBrain.hasLogline()) {
        document.getElementById('ll-status-text').textContent = 'Select a logline first.';
        return;
    }
    goToNextStage();
}

// ═══════════════════════════════════════════════════════════════
// STEP 4 — CHARACTERS STAGE ENGINE
// ═══════════════════════════════════════════════════════════════

// ── StoreBrain: Character Extensions ─────────────────────────
StoreBrain.characters = [];
StoreBrain.addCharacter = function (char) {
    this.characters.push({ ...char });
    this.saveDecision('character_added', { name: char.name, role: char.role });
    return this;
};
StoreBrain.hasCharacters = function () { return this.characters.length > 0; };

// ── Navigation ────────────────────────────────────────────────
function goToCharactersStage() {
    if (!StoreBrain.hasLogline()) return;
    const idea = StoreBrain.selectedIdea;
    const logline = StoreBrain.selectedLogline;

    document.getElementById('ch-project-name').textContent = StoreBrain.projectTitle;
    document.getElementById('ch-badge').textContent =
        `${StoreBrain.projectType === 'short' ? 'Short Film' : 'Feature'} · ${StoreBrain.genre}`;
    document.getElementById('ch-brain-text').textContent = `Brain — "${idea ? idea.title : ''}"`;
    document.getElementById('ch-logline-text').textContent = logline ? `"${logline.text}"` : '—';

    // Reset UI
    document.getElementById('ch-discussion-feed').innerHTML =
        `<div class="discussion-empty"><div class="empty-icon">✦</div><p>Logline locked.<br/>Ask the writers to develop characters.</p></div>`;
    document.getElementById('ch-options-list').innerHTML =
        `<div class="options-empty"><div class="empty-icon">◎</div><p>Character proposals<br/>will appear here.</p></div>`;
    document.getElementById('ch-live-badge').style.display = 'none';
    document.getElementById('ch-input-area').style.display = 'flex';
    document.getElementById('ch-send-btn').disabled = false;
    document.getElementById('ch-prompt').value = '';
    document.getElementById('ch-testing-empty').style.display = 'flex';
    document.getElementById('ch-testing-results').style.display = 'none';
    document.getElementById('ch-status-dot').classList.remove('active');
    document.getElementById('ch-status-text').textContent = 'Ready — start character discussion.';
    const rosterBar = document.getElementById('ch-roster-bar');
    if (StoreBrain.hasCharacters()) {
        rosterBar.style.display = 'flex';
        renderRosterBar();
    } else {
        rosterBar.style.display = 'none';
    }

    showScreen('screen-characters');
    window._chRunning = false;
}

function goToLoglineStageFromChars() {
    showScreen('screen-logline');
}

function goToNextStageFromChars() {
    if (!StoreBrain.hasCharacters()) {
        document.getElementById('ch-status-text').textContent = 'Add at least one character first.';
        return;
    }
    alert(`Story Brain Updated.\n\nRoster: ${StoreBrain.characters.map(c => c.name).join(', ')}.\n\nStep 5 (Scene Outline) coming soon!`);
}

// Override lockLoglineAndContinue to go to Characters
function lockLoglineAndContinue() {
    if (!StoreBrain.hasLogline()) {
        document.getElementById('ll-status-text').textContent = 'Select a logline first.';
        return;
    }
    goToCharactersStage();
}

// ── Character Content Bank ────────────────────────────────────
function getCharacterContent(genre) {
    const g = genre || 'Drama';
    const loglineText = StoreBrain.selectedLogline ? StoreBrain.selectedLogline.text.substring(0, 70) : 'the story';

    const banks = {
        Drama: {
            proposals: [
                { writer: 'architect', text: `For Drama, the protagonist needs a structural arc: a concrete desire that masks a deeper need they're unconscious of. I see our lead as someone who has organized their life around a lie they believe is survival. The external goal should be achievable — the internal goal, impossible without transformation.` },
                { writer: 'psychologist', text: `The most powerful Drama protagonists carry wounds they've made into identities. I'm thinking of someone whose flaw is the very thing that got them through the worst of their life — so dismantling it feels like self-destruction. Their arc is learning what to keep and what to release.` },
                { writer: 'visionary', text: `I want a character whose presence is felt before they speak — someone the camera can inhabit. For Drama, the character should embody a contradiction: tender and brutal, certain and lost. The flaw and the gift should be the same quality.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `The Architect's structural approach risks producing a protagonist who feels engineered. The flaw must feel lived-in — earned by specific circumstances, not plot-functional. What happened to make them this way?` },
                { writer: 'visionary', text: `I agree with the Psychologist. For our antagonist: the best Drama antagonists aren't evil — they're people who chose differently and are now locked into that choice. They should reflect what the protagonist could become.` },
                { writer: 'architect', text: `Both valid. My concern is that without a clear external goal, the character becomes mood rather than story. Even in the most internal Drama, someone has to want something specific enough to drive scenes.` },
            ],
            options: [
                { name: 'Elena Voss', role: 'protagonist', externalGoal: 'Secure her late husband\'s estate before his estranged son arrives to contest it', internalConflict: 'She has built her identity on being the woman who stayed — but staying may have been her greatest act of self-erasure', flaw: 'Confuses endurance with strength; mistakes silence for dignity', arc: 'From protecting what she built to understanding what she sacrificed, and choosing what she keeps' },
                { name: 'Marcus Farrow', role: 'antagonist', externalGoal: 'Claim his father\'s estate and the acknowledgment that was always denied to him', internalConflict: 'He believes he wants money — but what he actually wants is a version of his father that never existed', flaw: 'Weaponizes his wound; uses justified grievance as a license for harm', arc: 'Arrives as a force of retribution; leaves having understood that winning this fight will cost him the thing he actually needed' },
                { name: 'Petra Halm', role: 'supporting', externalGoal: 'Help Elena settle the estate without destroying the friendship between them', internalConflict: 'She has watched Elena endure for years and quietly blamed herself for not intervening sooner', flaw: 'Loyalty as avoidance; she supports Elena in ways that preserve the status quo rather than challenging it', arc: 'Learns that being a good friend sometimes means saying the thing that risks the friendship' },
            ],
        },
        Thriller: {
            proposals: [
                { writer: 'architect', text: `Thriller protagonists need one specific skill and one specific blind spot — the blind spot is what the antagonist exploits. The external goal must feel achievable in the first act so the trap is genuinely surprising.` },
                { writer: 'psychologist', text: `What makes Thriller protagonists compelling is that they're often partially responsible for their situation. The flaw that makes them vulnerable is usually the same quality that makes them exceptional. They can't escape using the thing that trapped them.` },
                { writer: 'visionary', text: `The best Thriller protagonists are people the audience is slightly ahead of — we see the trap closing before they do. That dramatic irony requires a protagonist with a clear, reasonable blind spot, not stupidity.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `The antagonist in a Thriller must be credible — someone who functions well in the world and has real reasons for what they do. "Evil for evil's sake" collapses the tension immediately.` },
                { writer: 'visionary', text: `Agree. The antagonist's logic should be airtight from their perspective. The most frightening Thriller villains are people who believe they're doing the reasonable thing.` },
                { writer: 'architect', text: `For the supporting character: in Thrillers, the ally who becomes a liability is more interesting than the ally who becomes a resource. Who does the protagonist trust too much?` },
            ],
            options: [
                { name: 'Dana Reyes', role: 'protagonist', externalGoal: 'Expose the fraud inside her firm before the partner uses her evidence to frame her', internalConflict: 'She has spent her career believing that systems work if you work them correctly — this case dismantles that faith', flaw: 'Over-trusts process; expects the institution to protect her if she follows the rules', arc: 'From methodical insider to someone operating entirely outside the systems she built her identity around' },
                { name: 'Paul Einhorn', role: 'antagonist', externalGoal: 'Eliminate the investigation and discredit Dana before she reaches the right person', internalConflict: 'He genuinely believes the firm\'s survival justifies what he did — and that Dana would understand if she thought at scale', flaw: 'Mistakes institutional loyalty for ethics; has confused "what\'s good for the structure" with what\'s right', arc: 'His certainty becomes the mechanism of his exposure — he can\'t imagine someone willing to destroy what they\'ve built to save it' },
                { name: 'Yara Solis', role: 'supporting', externalGoal: 'Keep her head down and avoid becoming collateral damage in the investigation', internalConflict: 'She knows more than she\'s admitted and has rationalized her silence as self-preservation', flaw: 'Moral cowardice dressed as pragmatism', arc: 'Forces Dana to confront that loyalty and complicity look identical from the inside' },
            ],
        },
        'Sci-Fi': {
            proposals: [
                { writer: 'architect', text: `Sci-Fi protagonists need a relationship to the speculative technology that defines their arc. Don't just put a character inside a world — make the world something they helped create, or are trying to survive, or are the last resistance against.` },
                { writer: 'psychologist', text: `The emotional core of any Sci-Fi character should be something profoundly human the technology forces into crisis — memory, identity, love, mortality. The speculative element should be the sharpest possible instrument to cut to that emotional nerve.` },
                { writer: 'visionary', text: `The most interesting Sci-Fi protagonists have a relationship with the world that feels specific to them — not "woman vs. system" but "this particular person, with this particular history, in this particular corner of this world."` },
            ],
            critiques: [
                { writer: 'psychologist', text: `Sci-Fi antagonists who are "the corporation" or "the system" are too abstract unless embodied in a specific person with legible personal stakes. Who inside the system believes in what they're doing?` },
                { writer: 'visionary', text: `The Architect is right that the world-protagonist relationship must be specific. I'd also push for a supporting character who represents what the protagonist could become if they stop fighting — the cautionary mirror.` },
                { writer: 'architect', text: `That cautionary mirror is compelling structurally — it also keeps the antagonist from having to carry all the thematic weight.` },
            ],
            options: [
                { name: 'Nadia Voln', role: 'protagonist', externalGoal: 'Recover the stolen memory before the corporation erases what remains', internalConflict: 'She extracts other people\'s memories for a living — she has never examined whether her own are reliable', flaw: 'Avoids interiority; has made her precision into a way of not feeling', arc: 'The search for her stolen memory becomes the first time she has ever really investigated herself' },
                { name: 'Director Sable', role: 'antagonist', externalGoal: 'Contain the situation and maintain the corporation\'s monopoly on memory infrastructure', internalConflict: 'She was once a researcher who believed in what the technology could do for grief — she has not examined when she crossed the line', flaw: 'Institutional capture: she can no longer see the difference between protecting the company and protecting the work', arc: 'Becomes the clearest warning of what Nadia will become if she succeeds through the wrong means' },
                { name: 'Hal Winters', role: 'supporting', externalGoal: 'Help Nadia navigate the corporate system he spent thirty years building', internalConflict: 'He designed the extraction protocols — he knows exactly how far the corporation will go and has already decided not to look', flaw: 'Complicity through expertise; the architect of a system who stopped asking what it was for', arc: 'Nadia forces him to confront that building something is a moral choice that doesn\'t end at the blueprint' },
            ],
        },
        Horror: {
            proposals: [
                { writer: 'architect', text: `Horror protagonists must have a flaw that the horror can use. True structural Horror is about the terror being, on some level, a manifestation of what the protagonist refuses to face. The haunting should feel personal.` },
                { writer: 'psychologist', text: `The best Horror protagonists are people we simultaneously sympathize with and watch make terrible decisions — because their terrible decisions make psychological sense. We understand why they stay, why they open the door, why they don't tell anyone.` },
                { writer: 'visionary', text: `Horror protagonists should be ordinary in an extraordinary way — specific enough to be real, ordinary enough that we can inhabit them. The specificity is what makes the horror land.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `The Horror antagonist — whether supernatural or human — should have a logic. What does it want? Why this protagonist, specifically? The more targeted the malevolence, the more frightening.` },
                { writer: 'visionary', text: `Right. The best Horror antagonists don't explain themselves — but the audience should be able to infer the logic if they think about it afterward. It must be internally consistent.` },
                { writer: 'architect', text: `For the supporting character in Horror: the character who doesn't believe the protagonist is dramatically essential — but they must be understandable, not just obstructive for plot reasons.` },
            ],
            options: [
                { name: 'Cara Nolan', role: 'protagonist', externalGoal: 'Understand what her mother was documenting and protect her family from it', internalConflict: 'She moved her family into this house partly because she has never processed her mother\'s death — she wants proximity to the grief she\'s been avoiding', flaw: 'Uses care for others as a way to avoid examining herself', arc: 'From protecting her family from an external threat to confronting the thing she brought with her' },
                { name: 'The Documentation', role: 'antagonist', externalGoal: 'Complete the record; be seen by someone who can understand it', internalConflict: 'It is not malevolent — it is a pattern that achieved coherence, and coherence wants continuation', flaw: 'Has no mercy because it has no perspective — it only has logic', arc: 'As Cara begins to understand it, the question shifts from "how do I stop this" to "what do I do with knowing"' },
                { name: 'Owen Nolan', role: 'supporting', externalGoal: 'Stabilize the family and attribute everything happening to grief and stress', internalConflict: 'He chose Cara partly because she was the most steady person he had ever met — her fear genuinely destabilizes him', flaw: 'Rationalism as denial; explains away what he can\'t afford to believe', arc: 'Becomes the last person to see what Cara has been seeing — and the choice he makes in that moment defines both of them' },
            ],
        },
        Comedy: {
            proposals: [
                { writer: 'architect', text: `Comedy protagonists need a want that's ridiculous and a need that's serious. The comic escalation must come from who they are, not just what happens to them — the flaw must be the engine of the comedy.` },
                { writer: 'psychologist', text: `The funniest protagonists believe absolutely in their own logic — the comedy comes from the gap between their certainty and reality. They're not aware they're the problem.` },
                { writer: 'visionary', text: `I want a protagonist whose commitment to the bit is total. Complete sincerity inside absurd circumstances is always funnier than winking at the audience.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `Comedy antagonists work best when they're also sincere — two incompatible logics colliding produces better comedy than a clear hero and villain structure.` },
                { writer: 'visionary', text: `The supporting character in Comedy often carries the emotional truth while the protagonist carries the comedy. The "straight character" who actually has the right answer the protagonist refuses to hear.` },
                { writer: 'architect', text: `Structurally, the protagonist must change slightly by the end — not so much that the comedy evaporates, but enough that the audience feels the emotional payoff was earned.` },
            ],
            options: [
                { name: 'June Waller', role: 'protagonist', externalGoal: 'Declutter and sell her grandmother\'s house before the estate deadline', internalConflict: 'Every object she touches reveals a version of her family she wasn\'t supposed to know — and she is constitutionally incapable of leaving things unresolved', flaw: 'Cannot leave anything alone; treats every mystery as her personal responsibility', arc: 'From professional detachment to reluctant heir — not just of the house, but of the story living in it' },
                { name: 'Harlan Fitch', role: 'antagonist', externalGoal: 'Enforce the estate deadline and keep the legal process clean', internalConflict: 'He has simplified his life to process, because the last time he engaged with complexity it cost him everything', flaw: 'Uses procedure as a substitute for engagement; is extremely competent at avoiding what matters', arc: 'Begins as an obstacle; ends as someone who has remembered why rules exist in the first place' },
                { name: 'Bea Osei', role: 'supporting', externalGoal: 'Help June get through the week without burning the house down (literally)', internalConflict: 'She knows June well enough to know this job is not really about the house, but she doesn\'t know how to say that', flaw: 'Translates concern into logistics; can\'t say the emotional thing directly', arc: 'By the end, says the thing she should have said at the beginning — and is shocked when it works' },
            ],
        },
        Action: {
            proposals: [
                { writer: 'architect', text: `Action protagonists need a specific competence and a specific limitation. The limitation must be personal, not tactical — something that costs them more than a mission briefing.` },
                { writer: 'psychologist', text: `The best Action heroes carry grief. What they're protecting is always a substitute for what they've already lost. The mission is personal before it's professional.` },
                { writer: 'visionary', text: `The Action protagonist should feel dangerous and worn at the same time. Someone who is very good at something that has cost them everything — and is still doing it.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `The antagonist must be a mirror — someone who made the same choices in different circumstances, or who represents what the protagonist will become if they go one step further.` },
                { writer: 'visionary', text: `Right. The most effective Action antagonists believe they're the protagonist of a different story with perfectly reasonable logic.` },
                { writer: 'architect', text: `The supporting character in Action is often the one who makes the protagonist's survival personal — someone who cannot protect themselves and whose vulnerability creates stakes beyond the mission.` },
            ],
            options: [
                { name: 'Rena Kael', role: 'protagonist', externalGoal: 'Complete the impossible mission and get her daughter back', internalConflict: 'She built her retirement around never again being the person who does what she\'s about to do — using those skills means admitting they never really left', flaw: 'Conflates control with safety; her discipline is partly a system for not feeling', arc: 'From controlled professional to someone who accepts that love is the only mission that was ever real' },
                { name: 'Director Cole', role: 'antagonist', externalGoal: 'Use Rena to complete an operation she has no idea she\'s part of', internalConflict: 'He has weighed her daughter\'s safety against the operation\'s value and reached a conclusion he believes is correct', flaw: 'Has the calculus where a person should be; made peace with it so long ago he no longer notices', arc: 'Discovers that Rena is not an asset — and that this distinction still matters' },
                { name: 'Zoe Kael', role: 'supporting', externalGoal: 'Survive and trust that her mother is coming', internalConflict: 'She was told for years that her mother\'s work was important but unknowable — now she is inside it', flaw: 'Has absorbed her mother\'s self-containment; doesn\'t ask for help even when she needs it', arc: 'Proves she is more ready than her mother thought — which forces her mother to reckon with what she withheld' },
            ],
        },
        Romance: {
            proposals: [
                { writer: 'architect', text: `Romance protagonists need a wound that makes intimacy structurally impossible for them — not just emotionally difficult. The obstacle must be internal before it's external, or the reunion has no weight.` },
                { writer: 'psychologist', text: `The best Romance protagonists don't know they're guarded. They have a perfectly reasonable explanation for every protective behavior. The arc is about that explanation becoming untenable.` },
                { writer: 'visionary', text: `I want both leads to be compelling alone — so that their delay in getting together reads as genuinely earned, not manufactured. Each of them should have a world the audience wants to spend time in.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `Romance doesn't really have an antagonist — the obstacle is usually the protagonist's own wound, or circumstance. If there is an antagonist, they must be sympathetic enough that we understand why the protagonist was with them, or why they're a credible complication.` },
                { writer: 'visionary', text: `The supporting character in Romance often represents the life the protagonist will lose or gain by making this choice. Not a cheerleader for the relationship — a real person with a stake in the outcome.` },
                { writer: 'architect', text: `Both right. The "misunderstanding that drives the couple apart" must be structurally inevitable given who both characters are — not a contrivance. The audience should think "of course" rather than "why didn't they just talk."` },
            ],
            options: [
                { name: 'Sylvie Carr', role: 'protagonist', externalGoal: 'Write the obituary and return to her life without getting involved', internalConflict: 'She chose a career writing endings for other people\'s stories because she could not bear to inhabit her own', flaw: 'Believes documentation is the same as experience; studies life rather than living it', arc: 'From observer to participant — she stops writing the story and begins to be inside one' },
                { name: 'Thomas Ansel', role: 'antagonist', externalGoal: 'Remain invisible long enough to finish the work he doesn\'t want interrupted', internalConflict: 'He staged his death partly because he wanted to see if anyone would mourn him truly — and discovering Sylvie is doing it with such precision undoes him', flaw: 'Has mistaken solitude for freedom; his privacy is partly a test he won\'t let anyone pass', arc: 'From deliberately illegible to choosing, for the first time, to be known' },
                { name: 'Margot Finch', role: 'supporting', externalGoal: 'Protect Thomas\'s privacy while quietly hoping someone finally gets through to him', internalConflict: 'She has spent years as Thomas\'s bridge to the world he retreated from; she is tired of being the door and wants to be let in too', flaw: 'Loyalty that shades into enablement', arc: 'Decides that the most loving thing she can do is stop being useful and let something real happen' },
            ],
        },
        Mystery: {
            proposals: [
                { writer: 'architect', text: `Mystery protagonists need a specific investigative method and a specific reason that method is personally compromised for this case. The conflict of interest must be structural — not just emotional.` },
                { writer: 'psychologist', text: `The core question of any Mystery protagonist is: what do they do with the truth when they find it? Their arc is about the cost of knowing — and whether knowing was worth it.` },
                { writer: 'visionary', text: `The best Mystery protagonists have a relationship with truth that's slightly wrong from the start — they believe in the truth in a way that's slightly more personal than they admit, which is what makes the ultimate revelation so dangerous.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `The adversarial figure in a Mystery is often the secret itself more than a person. But someone must be protecting it — and that person's reason for protection must be as coherent as the protagonist's reason for finding it.` },
                { writer: 'visionary', text: `The supporting character often holds a piece of the truth they don't know they have. They should be genuinely innocent of their own significance — it makes them more useful dramatically and more interesting as a person.` },
                { writer: 'architect', text: `Structurally: the protagonist must want the answer slightly more than they should. That excess is what drives them past reason and into revelation.` },
            ],
            options: [
                { name: 'Ines Dahl', role: 'protagonist', externalGoal: 'Trace the photograph back to its origin and understand what her father did', internalConflict: 'She has spent her career finding other people\'s secrets; she has never examined why she chose work that keeps her perpetually at a distance from her own life', flaw: 'Uses investigative purpose to avoid personal accountability; if she\'s solving something, she doesn\'t have to be someone', arc: 'The answer she discovers about her father is also an answer about herself — and she must decide what to do with both' },
                { name: 'Fredrik Dahl', role: 'antagonist', externalGoal: 'Keep the photograph\'s meaning buried until he dies — it will die with him and harm no one', internalConflict: 'He loves his daughter and is terrified that what he did will be the thing she remembers', flaw: 'Chose silence over honesty and has spent decades building a life within that silence; the lie is now structural', arc: 'Appears as a guardian of secrets; becomes a man trying to decide if there\'s time to stop' },
                { name: 'Lisel Mohr', role: 'supporting', externalGoal: 'Help Ines find what she\'s looking for without quite knowing why she\'s helping', internalConflict: 'She met Fredrik Dahl once, forty years ago, under circumstances she has never told anyone — and doesn\'t know if what she knows matters', flaw: 'Has trained herself not to draw conclusions; mistakes observation for wisdom', arc: 'Provides the final piece not because she\'s asked but because she finally decides it belongs to the person asking' },
            ],
        },
        Documentary: {
            proposals: [
                { writer: 'architect', text: `Documentary subjects need a relationship with the camera — they should have a reason to talk and a reason to withhold. The best documentary protagonists are people in the middle of deciding something.` },
                { writer: 'psychologist', text: `The filmmaker in a documentary is always a character, whether they appear on screen or not. The ethical relationship between filmmaker and subject is itself a dramatic engine.` },
                { writer: 'visionary', text: `I want documentary characters who contain contradictions the film isn't trying to resolve. The audience should leave with more questions about the person than answers — but a deeper relationship with the questions.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `The tension in Documentary is usually between revelation and privacy — the subject wants to be seen but not completely known. That tension is the drama of the form itself.` },
                { writer: 'visionary', text: `The person who won't talk is also a character. Their refusal shapes the documentary as much as any interview.` },
                { writer: 'architect', text: `For structure: a documentary needs at least one character who changes visibly during filming — not as performance, but because the camera has been in their life long enough that something real happened.` },
            ],
            options: [
                { name: 'Romy Haas', role: 'protagonist', externalGoal: 'Document the last six practitioners of her craft before they\'re gone', internalConflict: 'She is also one of those six — and she\'s filming away from herself because filming herself is the thing she cannot do', flaw: 'Uses the camera as a barrier; the documenter who has never been documented', arc: 'By the end, someone turns a camera on her — and she lets them' },
                { name: 'Saul Frey', role: 'antagonist', externalGoal: 'Keep one subject from participating in the documentary', internalConflict: 'He is the family member who watched the craft consume someone he loved and believes documentation is a form of theft', flaw: 'Protective love that controls rather than allows', arc: 'His resistance becomes its own documentation — and he realizes this too late to decide how he feels about it' },
                { name: 'Mira Lang', role: 'supporting', externalGoal: 'Be seen, fully, once — before she can\'t practice anymore', internalConflict: 'She has spent her life making things that outlast her; she is afraid that she won\'t', flaw: 'Has confused the work with herself — can\'t separate what she makes from who she is', arc: 'The most filmed subject; the one who gives Romy permission to turn the camera on herself' },
            ],
        },
        Fantasy: {
            proposals: [
                { writer: 'architect', text: `Fantasy protagonists need a relationship to the world's magic or rules that is specific to them — either they possess it, are excluded from it, or are trying to understand it. The power structure must give them a particular position.` },
                { writer: 'psychologist', text: `Fantasy arcs work when the external magic problem mirrors the internal emotional problem. The protagonist's journey through the world should be legible as a psychological journey even to someone who doesn't follow the world-rules.` },
                { writer: 'visionary', text: `The best Fantasy protagonists feel like they belong to their world — they have history, habit, and texture that predates the story. We should feel we're meeting them mid-life, not at creation.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `Fantasy antagonists who are pure evil collapse the moral complexity the genre can carry. The most powerful Fantasy villains believe in something — their system is coherent, just wrong in a specific way.` },
                { writer: 'visionary', text: `The supporting character in Fantasy often represents the world-as-it-is — the one who has made peace with the rules the protagonist refuses to accept.` },
                { writer: 'architect', text: `The arc in Fantasy must be both internal and external — the hero changes the world and is changed by it. One without the other produces either therapy or tourism.` },
            ],
            options: [
                { name: 'Orin Vael', role: 'protagonist', externalGoal: 'Find the unmapped city before the Kingdom can make it legible — and erase it', internalConflict: 'She maps things because the world is safer when it\'s known; she has found something that should not be mapped and cannot decide what that means', flaw: 'Equates knowledge with safety; does not understand that some things are protected by being unknown', arc: 'From cartographer of the world to guardian of its last secret — she must choose what kind of person holds a map she refuses to draw' },
                { name: 'Chancellor Drevn', role: 'antagonist', externalGoal: 'Bring every territory under the Kingdom\'s cartographic record — and the power that record confers', internalConflict: 'He was once an explorer himself; the world\'s legibility is what made him safe after a life of being lost', flaw: 'Has made his personal salvation into a system of control', arc: 'Becomes the clearest argument for why the unmapped city must remain so — in trying to reach it, he proves he cannot be trusted with it' },
                { name: 'Teth', role: 'supporting', externalGoal: 'Survive — which currently means helping Orin and pretending that\'s all it means', internalConflict: 'Teth is from the city. They have never told anyone. They don\'t know if revealing it protects Orin or destroys everything', flaw: 'Has lived so long inside a concealed identity that honesty feels like violence', arc: 'The moment they tell Orin the truth is the turn of the entire second act' },
            ],
        },
        Crime: {
            proposals: [
                { writer: 'architect', text: `Crime protagonists need a structural relationship to the law — either inside it trying to maintain it, outside it trying to survive, or across it trying to decide which side they\'re actually on.` },
                { writer: 'psychologist', text: `The moral injury in Crime is the engine. The protagonist has gotten close to something that has changed them, and the arc is about living with that change — or trying to reverse it.` },
                { writer: 'visionary', text: `The best Crime characters feel embedded in a specific world — not generic "crime" but a particular institution, neighborhood, or system that has its own texture and logic.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `Crime antagonists are most dangerous when they understand the protagonist better than the protagonist understands themselves. They know the weakness because they have it too.` },
                { writer: 'visionary', text: `The supporting character in Crime often occupies a moral position the protagonist has abandoned — someone still operating by a code the protagonist used to believe in.` },
                { writer: 'architect', text: `The Crime genre requires a clear moral reckoning at the end — not necessarily justice in the legal sense, but some accounting for the choices made. The protagonist must face what they did.` },
            ],
            options: [
                { name: 'Clare Obi', role: 'protagonist', externalGoal: 'Correct the wrongful acquittal she can\'t officially acknowledge she caused', internalConflict: 'She built her career on the belief that a good defense is a service to truth, even when her client is guilty — this case has broken that belief in a specific, irreparable way', flaw: 'Has intellectualized ethics to avoid their emotional cost; can argue any position into legitimacy', arc: 'From legal strategist to moral agent — she must act outside the system she has spent twenty years serving' },
                { name: 'Leo Drax', role: 'antagonist', externalGoal: 'Stay free long enough to finish what he started, now with a clean legal record', internalConflict: 'He knows Clare got him acquitted — and he has a specific, unreadable relationship with that debt', flaw: 'Has a personal code that is entirely self-authored; treats it as legitimate ethics', arc: 'Is the most honest character in the film about what he is — his clarity about himself is more disturbing than any concealment' },
                { name: 'Sam Parish', role: 'supporting', externalGoal: 'Maintain the case file and keep Clare from doing something that ends both their careers', internalConflict: 'He still believes the system is worth protecting; Clare\'s doubt is the most threatening thing he\'s encountered', flaw: 'Institutional faith that has become indistinguishable from personal loyalty', arc: 'Becomes the person Clare must choose between — the life she had, or the choice she\'s making' },
            ],
        },
        'Coming-of-Age': {
            proposals: [
                { writer: 'architect', text: `Coming-of-Age protagonists need a specific before-and-after — not just "they grew up" but exactly what they believed at the start that they no longer believe at the end, and what that costs them.` },
                { writer: 'psychologist', text: `The flaw in a Coming-of-Age protagonist is usually a defense that worked during childhood and is now becoming a cage. The arc is about outgrowing a survival strategy.` },
                { writer: 'visionary', text: `The best Coming-of-Age protagonists feel like they exist between two versions of themselves — not child, not adult — and the film catches them in that specific in-between.` },
            ],
            critiques: [
                { writer: 'psychologist', text: `Coming-of-Age doesn't really have a villain — the antagonist is usually time, or a parent, or the version of the world the protagonist is being asked to accept. If there is a human antagonist, they must be understandable.` },
                { writer: 'visionary', text: `The best friend in Coming-of-Age is always a mirror — someone who makes a different choice and shows us what the road not taken looks like.` },
                { writer: 'architect', text: `The parent in Coming-of-Age is almost always an antagonist structurally, even if they aren't one morally. Their limited understanding of what the protagonist is going through is the structural obstacle.` },
            ],
            options: [
                { name: 'Paloma Vas', role: 'protagonist', externalGoal: 'Get through the summer without having to become someone her father\'s return requires her to be', internalConflict: 'She has built an identity entirely around his absence — the story of being abandoned is also the story of who she is', flaw: 'Uses her wound as armor; turns her history into an identity before she can turn it into understanding', arc: 'From maintaining the myth of her abandonment to confronting the more complicated and human truth of her father' },
                { name: 'Ray Vas', role: 'antagonist', externalGoal: 'Reconnect with his daughter without demanding she make it easy for him', internalConflict: 'He knows he doesn\'t deserve forgiveness and is trying to be present anyway — he doesn\'t know if that\'s courage or selfishness', flaw: 'Has confused presence with permission; believes showing up is the same as being accountable', arc: 'Learns that his daughter doesn\'t owe him a narrative — and that the best thing he can give her is not a resolution, but an honest account' },
                { name: 'Dani Cruz', role: 'supporting', externalGoal: 'Stay Paloma\'s best friend through whatever this summer becomes', internalConflict: 'She has a father who is entirely present and has never understood why Paloma couldn\'t just move on', flaw: 'Her stability is genuine but also limits her empathy; she can\'t fully imagine Paloma\'s experience', arc: 'The moment she admits she doesn\'t understand is the most honest thing she\'s ever said — and it\'s enough' },
            ],
        },
    };

    return banks[g] || banks.Drama;
}

// ── Character Discussion Engine ──────────────────────────────
let _chRunning = false;
let _chTestedIndex = null;

// ── [CI-1 Fix 1] suggestCharactersFromBrain ──────────────────
// Reads StoreBrain: selectedIdea, selectedLogline, genre, selectedTheme.
// Derives conflict axis → ties flaw/goal/arc to actual story brain.
// ═══════════════════════════════════════════════════════════════
// CI-2d — CHARACTER RELATIONSHIP ENGINE
// _inferCharacterRelationships : derives prot↔ant + prot↔sup dynamics
//                                from conflict axis. Returns { protAnt, protSup }.
// ═══════════════════════════════════════════════════════════════

/**
 * _inferCharacterRelationships(conflictAxis, protName, antName, supName)
 * Derives dramatically specific relationship descriptions for both
 * prot↔ant and prot↔sup from the story's conflict axis.
 * Returns { protAnt: string, protSup: string }.
 */
function _inferCharacterRelationships(conflictAxis, protName, antName, supName) {
    var _pN = protName || 'the protagonist';
    var _aN = antName  || 'the antagonist';
    var _sN = supName  || 'the supporting character';

    var _relMap = {
        survival: {
            protAnt: _aN + ' is not an enemy yet — they are two people who made opposite choices in the same moment of crisis. ' + _aN + ' is what ' + _pN + ' chose not to become. The conflict is not about survival itself but about what each is willing to sacrifice in order to survive.',
            protSup: _pN + ' carries ' + _sN + ' like a weight they cannot put down — and ' + _sN + ' has started to feel it. The relationship is constructed on protection, but protection has become a way of avoiding honesty. ' + _sN + ' does not want to be protected. They want to be trusted.',
        },
        truth: {
            protAnt: _pN + ' and ' + _aN + ' share the same knowledge — one wants it known, one wants it buried. The conflict is not about facts but about what truth costs the people who hold it. ' + _aN + ' is not malicious; they are deeply invested in the version of events that must not be questioned.',
            protSup: _sN + ' is the person closest to the hidden truth — and the one most afraid of what surfaces when it does. They want to help ' + _pN + ' without confronting what their own silence has cost. Their dynamic is built on proximity and mutual necessary blindness.',
        },
        power: {
            protAnt: _aN + ' was once where ' + _pN + ' is now — and they know exactly how this ends. They are playing the same game by opposite rules. The conflict is also a warning: ' + _aN + ' is not a monster but a mirror.',
            protSup: _sN + ' tried this before. They lost. They want to help ' + _pN + ' and also want ' + _pN + ' to stop — both at once, which makes them unreliable in ways that are not born from disloyalty. Exhaustion reads like realism. Defeat reads like experience.',
        },
        connection: {
            protAnt: _pN + ' and ' + _aN + ' were close once — or close enough that the wound between them is personal, not ideological. ' + _aN + ' knows exactly where ' + _pN + ' is most defended, because they built those defenses together. The conflict is intimate before it is anything else.',
            protSup: _sN + ' has been allowed closer than anyone — just not all the way. They have learned to live in the distance ' + _pN + ' maintains. What they have never said: they are tired. The dynamic is built on a tolerance for partial access that is starting to cost ' + _sN + ' something real.',
        },
        identity: {
            protAnt: _aN + ' is the voice that named ' + _pN + ' — assigned the role, set the terms, made the container. They are not a person so much as a context ' + _pN + ' has been trying to escape. The conflict is existential: ' + _pN + ' cannot become themselves without dismantling what ' + _aN + ' insists they are.',
            protSup: _sN + ' knew ' + _pN + ' before the performance began. They are the only witness to who ' + _pN + ' might actually be. That makes them invaluable — and frightening. ' + _pN + ' cannot be fully themselves around ' + _sN + ' without giving up the version they have been protecting.',
        },
    };

    var _rel = _relMap[conflictAxis] || _relMap.identity;
    return {
        conflictAxis: conflictAxis,
        protAnt: _rel.protAnt,
        protSup: _rel.protSup,
        protName:  _pN,
        antName:   _aN,
        supName:   _sN,
    };
}

function suggestCharactersFromBrain() {
    if (!StoreBrain.hasStory()) {
        showToast('Lock an idea first before suggesting characters', 'error');
        return;
    }
    const idea    = StoreBrain.selectedIdea;
    const title   = idea.title || 'Story';
    const desc    = (idea.desc  || '').toLowerCase();
    const hook    = (idea.hook  || '').toLowerCase();
    const genre   = (StoreBrain.genre || 'Drama').toLowerCase();
    const logline = (StoreBrain.selectedLogline || '').toLowerCase();
    const theme   = (StoreBrain.selectedTheme || {}).statement || '';

    // ── Extract conflict axis from idea keywords ─────────────────
    // Reading desc + hook for conflict-coded words to drive ALL 3 archetypes.
    var conflictAxis = 'identity';
    if (/surviv|war|escape|fight|danger|kill|threat|attack/.test(desc + hook))      conflictAxis = 'survival';
    else if (/truth|lie|secret|memory|forget|past|reveal|uncover/.test(desc + hook)) conflictAxis = 'truth';
    else if (/power|control|corrupt|greed|system|justice|law/.test(desc + hook))    conflictAxis = 'power';
    else if (/love|loss|grief|alone|connect|family|bond|broken/.test(desc + hook))  conflictAxis = 'connection';
    else if (/belong|change|grow|purpose|worth|prove|accept/.test(desc + hook))     conflictAxis = 'identity';

    // ── Protagonist archetype — tied to conflict axis ─────────────
    var protData = {
        survival:   { flaw: 'Prioritizes survival over every other value — including the people who made survival worth wanting', goal: 'Get out. Protect whoever is left. Accept that not everyone can be saved.', arc: 'Discovers that the choice of who to save is itself the moral test — and they have been failing it.' },
        truth:      { flaw: 'Convinced that knowing the truth will finally fix what is broken — that information can do the work of healing', goal: 'Find what was hidden, even if it costs them the version of themselves they prefer.', arc: 'Learns that truth without the courage to act on it is just a more sophisticated way of avoiding change.' },
        power:      { flaw: 'Believes the system is broken, but uses its tools — compromised the moment they began', goal: 'Dismantle the structure that made the injustice possible without becoming the structure itself.', arc: 'Forced to confront that their methods and their enemies are reflections of the same thing.' },
        connection: { flaw: 'Confuses proximity with intimacy — has learned to perform closeness without ever risking it', goal: 'Let someone in far enough to matter, knowing it means they can also leave.', arc: 'Accepts that connection requires vulnerability, and vulnerability is not weakness — it is the only path through.' },
        identity:   { flaw: 'Has built an identity around what others needed them to be — now cannot locate who they are beneath it', goal: 'Find out who they are when no one is watching and nothing is required of them.', arc: 'Realizes that identity is not discovered — it is chosen, repeatedly, under pressure.' },
    }[conflictAxis];

    // ── Antagonist — opposes the protagonist's axis ───────────────
    var antData = {
        survival:   { func: 'The force that makes survival conditional — represents the world that does not care who lives', flaw: 'Mistakes pragmatism for wisdom — has long since stopped questioning the cost of their efficiency', goal: 'Maintain the system that requires others\' sacrifice for their stability' },
        truth:      { func: 'The one who benefits from what is hidden — not necessarily evil, but committed to the silence', flaw: 'Has constructed an entire identity around the version of events that must not be questioned', goal: 'Keep the truth buried long enough that it no longer matters — or long enough that they no longer need to care' },
        power:      { func: 'The embodiment of the structure the protagonist is trying to dismantle — believes in it completely', flaw: 'Has never had to experience the system from the outside — empathy has atrophied from disuse', goal: 'Preserve the order that has served them, convinced this is the same as preserving the good' },
        connection: { func: 'The person who was hurt when the protagonist last retreated — and hasn\'t forgotten', flaw: 'Has weaponized their own pain into a kind of armor — hurts others to avoid being hurt first', goal: 'Make the protagonist prove they have changed before letting them close enough to matter again' },
        identity:   { func: 'The version of the world that has always told the protagonist what they are and should be', flaw: 'Cannot imagine that the protagonist might be more than the role assigned to them', goal: 'Keep the protagonist in the container they were built to fit — change is a threat to the order' },
    }[conflictAxis];

    // ── Supporting — reflects protagonist's blind spot ──────────
    var supData = {
        survival:   { func: 'The person the protagonist is protecting — who does not want to be protected, who wants to be trusted', flaw: 'Has sacrificed their own agency trying to relieve the protagonist of guilt', goal: 'Make the protagonist see that dependence is its own kind of violence' },
        truth:      { func: 'The person who already knows part of the truth — but has chosen not to act on it', flaw: 'Mistakes inaction for wisdom, silence for peace', goal: 'Help the protagonist without having to confront what their own silence has cost' },
        power:      { func: 'The person who tried to fight the system before the protagonist — and lost', flaw: 'Has confused exhaustion with realism, defeat with experience', goal: 'Prevent the protagonist from making the same mistake — even if it means becoming an obstacle' },
        connection: { func: 'The person who has always been close — and has always been kept at arm\'s length', flaw: 'Has learned to accept the protagonist\'s limitations as the terms of the relationship', goal: 'Be allowed, finally, to know the real version of the person they have been devoted to' },
        identity:   { func: 'The person who knew the protagonist before they started performing', flaw: 'Loves the performed version too — makes it harder for the protagonist to let it go', goal: 'Help the protagonist become themselves while quietly grieving who they thought they already were' },
    }[conflictAxis];

    // ── Derive names from title words ────────────────────────────
    // ── [CI-1.5 P2] Stop-word filter for name derivation ───────────
    var _stopWords = /^(the|a|an|of|in|on|at|to|and|or|but|with|for|from|its|this|that|these|those|my|your|his|her|our|their|was|is|are|be|been|being|have|has|had|do|does|did|will|would|could|should|may|might|i|he|she|it|we|they|what|who|which|when|where|why|how|not|no|so|up|as|by|if|then|than|only|just|each|into|over|after|before|about|between|through|during|within|without|against|across|among|around|under|above|below|near|along|onto|upon|toward|towards)$/i;
    var words     = title.replace(/[^\w\s]/g, '').split(/\s+/).filter(function(w){ return w.length >= 3 && !_stopWords.test(w); });
    // Fallback chain: if stop-word filter leaves nothing, use unfiltered words > 2 chars
    if (words.length === 0) words = title.replace(/[^\w\s]/g, '').split(/\s+/).filter(function(w){ return w.length >= 3; });
    var protName = words.length > 0 ? (words[0].charAt(0).toUpperCase() + words[0].slice(1).toLowerCase()) : 'Sela';
    // Ensure name ends in a vowel for pronounceability; avoid adding 'a' if it already ends in a/e
    if (/[aeiou]$/i.test(protName)) { /* keep */ } else { protName = protName + 'a'; }
    var antName  = words.length > 1 ? words[words.length - 1].toUpperCase() : 'THE SYSTEM';
    var supName  = words.length >= 2 ? (words[Math.min(1, words.length - 1)].charAt(0).toUpperCase() + words[Math.min(1, words.length - 1)].slice(1).toLowerCase()) : 'Miro';
    // supName: also ensure it doesn't repeat protName word
    if (supName.toLowerCase() === protName.toLowerCase() && words.length >= 3) {
        supName = words[2].charAt(0).toUpperCase() + words[2].slice(1).toLowerCase();
    }

    // ── [CI-2d] Derive and store character relationships ───────────
    var _rels = _inferCharacterRelationships(conflictAxis, protName, antName, supName);
    StoreBrain.characterRelationships = _rels;

    // ── Render ─────────────────────────────────────────────
    var feed = document.getElementById('ch-discussion-feed');
    feed.innerHTML = '';
    var card = document.createElement('div');
    card.className = 'ch-suggest-card';
    var conflictLabel = conflictAxis.charAt(0).toUpperCase() + conflictAxis.slice(1);
    card.innerHTML =
        '<div class="ch-suggest-header">\u2728 Characters Derived from Story Brain</div>' +
        '<div class="ch-suggest-desc">Conflict axis: <strong>' + conflictLabel + '</strong>' +
            (theme ? ' \u00b7 Theme: <em>' + theme + '</em>' : '') +
            '. Derived from <em>' + title + '</em>. Refine in discussion below.</div>' +
        _chSuggestRow('PROTAGONIST', protName, 'The person the story is about. Central wound: the conflict axis at its most personal.', protData.flaw, protData.goal, protData.arc, 'protagonist') +
        _chSuggestRow('ANTAGONIST', antName, antData.func, antData.flaw, antData.goal, 'May never change \u2014 or changes too late', 'antagonist') +
        _chSuggestRow('SUPPORTING', supName, supData.func, supData.flaw, supData.goal, 'Learns that devotion is not the same as service', 'supporting') +
        // ── [CI-2d] Dramatic relationship block ─────────────────
        '<div class="ch-suggest-relationships">' +
            '<div class="ch-rel-header">Dramatic Relationships</div>' +
            '<div class="ch-rel-block">' +
                '<div class="ch-rel-label">' + protName + ' \u2194 ' + antName + '</div>' +
                '<div class="ch-rel-text">' + _rels.protAnt + '</div>' +
            '</div>' +
            '<div class="ch-rel-block">' +
                '<div class="ch-rel-label">' + protName + ' \u2194 ' + supName + '</div>' +
                '<div class="ch-rel-text">' + _rels.protSup + '</div>' +
            '</div>' +
        '</div>';
    feed.appendChild(card);
    // ── [CI-1.5 P5] Auto-scroll to suggestion result ───────────
    setTimeout(function() {
        feed.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    showToast('Characters derived from your Story Brain \u00b7 Refine in discussion', 'success');
}

// legacy alias — the HTML button now calls suggestCharactersFromBrain
var suggestCharacters = suggestCharactersFromBrain;

function _chSuggestRow(roleLabel, name, func, flaw, goal, arc, roleClass) {
    return '<div class="ch-suggest-row">' +
        '<div class="ch-suggest-role-tag ch-role-' + roleClass + '">' + roleLabel + '</div>' +
        '<div class="ch-suggest-name">' + name + '</div>' +
        '<div class="ch-suggest-func">' + func + '</div>' +
        '<div class="ch-suggest-fields">' +
        '<span class="ch-sf-label">Flaw</span> <span class="ch-sf-val">' + flaw + '</span><br/>' +
        '<span class="ch-sf-label">Goal</span> <span class="ch-sf-val">' + goal + '</span><br/>' +
        '<span class="ch-sf-label">Arc</span> <span class="ch-sf-val">' + arc + '</span>' +
        '</div>' +
        '</div>';
}


async function startCharacterDiscussion() {
    if (_chRunning) return;
    const prompt = document.getElementById('ch-prompt').value.trim();
    if (!prompt) return;

    _chRunning = true;
    document.getElementById('ch-send-btn').disabled = true;
    document.getElementById('ch-live-badge').style.display = 'inline';
    document.getElementById('ch-status-dot').classList.add('active');
    document.getElementById('ch-status-text').textContent = 'Writers are developing characters…';

    const feed = document.getElementById('ch-discussion-feed');
    feed.innerHTML = '';
    const content = getCharacterContent(StoreBrain.genre);

    await addDivider(feed, 'Phase 1 — Character Proposals');
    for (const p of content.proposals) {
        const w = WRITERS[p.writer];
        await addThinking(feed, w);
        await wait(1300);
        removeThinking(feed);
        await addMessage(feed, w, p.text);
        await wait(900);
    }

    await wait(400);
    await addDivider(feed, 'Phase 2 — Critique & Depth');
    for (const c of content.critiques) {
        const w = WRITERS[c.writer];
        await addThinking(feed, w);
        await wait(1200);
        removeThinking(feed);
        await addMessage(feed, w, c.text);
        await wait(900);
    }

    await wait(400);
    await addDivider(feed, 'Phase 3 — Three Character Proposals');
    const sys = { key: 'system', name: 'Room Summary', initials: '◈', role: 'Compiled Position', cls: 'writer-system' };
    await addThinking(feed, sys);
    await wait(1600);
    removeThinking(feed);
    await addMessage(feed, sys,
        `The room has produced three fully-structured character proposals rooted in the logline. Each character has a Name, Role, External Goal, Internal Conflict, Flaw, and Arc. Run the Character Test on any before committing. You can add multiple characters to your Roster.`
    );

    await wait(600);
    renderCharacterOptions(content.options);

    document.getElementById('ch-live-badge').style.display = 'none';
    document.getElementById('ch-input-area').style.display = 'none';
    document.getElementById('ch-status-dot').classList.remove('active');
    document.getElementById('ch-status-text').textContent = 'Test a character — or select to add to roster.';
    _chRunning = false;
}

// ── Render Character Options ──────────────────────────────────
function renderCharacterOptions(options) {
    const list = document.getElementById('ch-options-list');
    list.innerHTML = '';
    window._chOptions = options;

    options.forEach((ch, i) => {
        const card = document.createElement('div');
        card.className = 'ch-option-card';
        card.id = `ch-opt-${i}`;
        card.style.animationDelay = `${i * 0.15}s`;

        const roleCls = ch.role === 'protagonist' ? 'protagonist' : ch.role === 'antagonist' ? 'antagonist' : 'supporting';
        const roleLabel = ch.role.charAt(0).toUpperCase() + ch.role.slice(1);

        card.innerHTML = `
      <div class="ch-card-header">
        <div class="ch-card-name">${ch.name}</div>
        <div class="ch-card-role-pill ${roleCls}">${roleLabel}</div>
      </div>
      <div class="ch-fields">
        <div class="ch-field"><div class="ch-field-label">External Goal</div><div class="ch-field-value">${ch.externalGoal}</div></div>
        <div class="ch-field"><div class="ch-field-label">Internal Conflict</div><div class="ch-field-value">${ch.internalConflict}</div></div>
        <div class="ch-field"><div class="ch-field-label">Flaw</div><div class="ch-field-value">${ch.flaw}</div></div>
        <div class="ch-field"><div class="ch-field-label">Character Arc</div><div class="ch-field-value">${ch.arc}</div></div>
      </div>
      <div class="ch-card-actions">
        <button class="ch-test-btn" onclick="testCharacter(${i})">Run Character Test</button>
        <button class="ch-select-btn" onclick="selectCharacter(${i})">Add to Roster</button>
      </div>`;
        list.appendChild(card);
    });
}

// ── Character Testing Engine ──────────────────────────────────
function scoreCharacter(ch) {
    const goalWords = ch.externalGoal.split(' ').length;
    const goalSpecific = /before|by|without|using|to prevent|to recover|to expose|to secure/.test(ch.externalGoal.toLowerCase());
    const goalClarity = Math.min(10, (goalWords >= 8 ? 7 : 5) + (goalSpecific ? 2 : 0) + (goalWords >= 12 ? 1 : 0));

    const conflictWords = ch.internalConflict.split(' ').length;
    const hasDuality = /but|however|while|yet|though|despite/.test(ch.internalConflict.toLowerCase());
    const conflictStrength = Math.min(10, (conflictWords >= 15 ? 7 : 5) + (hasDuality ? 2 : 0) + (ch.flaw.length > 50 ? 1 : 0));

    const genericNames = ['john', 'jane', 'mike', 'sarah', 'detective', 'agent', 'officer'];
    const isGenericName = genericNames.some(n => ch.name.toLowerCase().includes(n));
    const genericFlaws = ['stubborn', 'too kind', 'too smart', 'reckless', 'proud'];
    const hasGenericFlaw = genericFlaws.some(f => ch.flaw.toLowerCase().includes(f));
    const uniqueness = Math.min(10, 8 - (isGenericName ? 2 : 0) - (hasGenericFlaw ? 2 : 0) + (ch.name.includes(' ') ? 1 : 0));

    const arcWords = ch.arc.split(' ').length;
    const hasTransformation = /from|becomes|to understanding|to accepting|to choosing/.test(ch.arc.toLowerCase());
    const emotionalDepth = Math.min(10, (arcWords >= 15 ? 7 : 5) + (hasTransformation ? 2 : 0) + (ch.internalConflict.length > 100 ? 1 : 0));

    const overall = Math.round((goalClarity + conflictStrength + uniqueness + emotionalDepth) / 4);
    return {
        overall,
        criteria: [
            { name: 'Goal Clarity', score: goalClarity },
            { name: 'Conflict Strength', score: conflictStrength },
            { name: 'Uniqueness', score: uniqueness },
            { name: 'Emotional Depth', score: emotionalDepth },
        ],
        strengths: chStrengths(goalClarity, conflictStrength, uniqueness, emotionalDepth),
        weaknesses: chWeaknesses(goalClarity, conflictStrength, uniqueness, emotionalDepth),
    };
}

function chStrengths(g, c, u, e) {
    const out = [];
    if (g >= 8) out.push('External goal is concrete and motivates clear scene-level action.');
    if (c >= 8) out.push('Internal conflict creates genuine duality — the character is at war with themselves.');
    if (u >= 8) out.push('Character feels specific and original — not a genre archetype.');
    if (e >= 8) out.push('Arc is emotionally earned and rooted in the internal conflict.');
    if (!out.length) out.push('Character has strong foundational elements in place.');
    return out;
}

function chWeaknesses(g, c, u, e) {
    const out = [];
    if (g < 7) out.push('External goal needs more specificity — add a concrete constraint or deadline.');
    if (c < 7) out.push('Internal conflict feels abstract — ground it in a specific experience or belief.');
    if (u < 7) out.push('Character risks reading as a genre type rather than a specific person.');
    if (e < 7) out.push('Arc lacks visible transformation — clarify what changes and what it costs.');
    if (!out.length) out.push('Minor refinements could sharpen the character\'s specificity.');
    return out;
}

function testCharacter(index) {
    const options = window._chOptions;
    if (!options) return;
    _chTestedIndex = index;
    const ch = options[index];

    document.querySelectorAll('.ch-option-card').forEach((c, i) => c.classList.toggle('being-tested', i === index));

    const score = scoreCharacter(ch);
    document.getElementById('ch-testing-empty').style.display = 'none';
    document.getElementById('ch-testing-results').style.display = 'flex';
    document.getElementById('ch-test-name').textContent = ch.name;
    document.getElementById('ch-test-role').textContent = ch.role.toUpperCase();

    const circle = document.getElementById('ch-score-circle');
    const circumference = 150.8;
    document.getElementById('ch-score-number').textContent = score.overall;
    let cls = 'poor', vt = 'Needs Work', vc = '#e05555';
    if (score.overall >= 8) { cls = 'excellent'; vt = 'Excellent'; vc = 'var(--gold)'; }
    else if (score.overall >= 6) { cls = 'good'; vt = 'Good — Refine'; vc = 'var(--visionary)'; }
    else if (score.overall >= 4) { cls = 'fair'; vt = 'Fair — Improve'; vc = '#e09955'; }
    circle.className = `score-fill ${cls}`;
    const ve = document.getElementById('ch-score-verdict');
    ve.textContent = vt; ve.style.color = vc;
    setTimeout(() => { circle.style.strokeDashoffset = circumference - (score.overall / 10) * circumference; }, 50);

    const cl = document.getElementById('ch-criteria-list');
    cl.innerHTML = '';
    score.criteria.forEach(c => {
        const bc = c.score >= 8 ? 'excellent' : c.score >= 6 ? 'good' : c.score >= 4 ? 'fair' : 'poor';
        const d = document.createElement('div');
        d.className = 'criteria-item';
        d.innerHTML = `<div class="criteria-header"><span class="criteria-name">${c.name}</span><span class="criteria-score">${c.score}/10</span></div><div class="criteria-bar"><div class="criteria-fill ${bc}" data-w="${c.score * 10}%"></div></div>`;
        cl.appendChild(d);
    });
    setTimeout(() => cl.querySelectorAll('.criteria-fill').forEach(b => { b.style.width = b.dataset.w; }), 100);

    const sw = document.getElementById('ch-sw-section');
    sw.innerHTML = '';
    const sb = document.createElement('div'); sb.className = 'sw-block';
    sb.innerHTML = `<div class="sw-label strength">Strengths</div>` + score.strengths.map(t => `<div class="sw-item"><div class="sw-dot s"></div><span>${t}</span></div>`).join('');
    const wb = document.createElement('div'); wb.className = 'sw-block';
    wb.innerHTML = `<div class="sw-label weakness">Weaknesses</div>` + score.weaknesses.map(t => `<div class="sw-item"><div class="sw-dot w"></div><span>${t}</span></div>`).join('');
    sw.appendChild(sb); sw.appendChild(wb);

    const imp = document.getElementById('ch-improvement-section');
    const impList = document.getElementById('ch-improvement-list');
    imp.style.display = score.overall < 7 ? 'flex' : 'none';
    if (score.overall < 7) {
        impList.innerHTML = '';
        const suggestions = [
            `Sharpen the external goal by adding a specific deadline or obstacle: "${ch.name} must [action] before [specific consequence]."`,
            `Deepen the internal conflict by grounding it in a specific past experience: what event created this wound?`,
            `Differentiate the character further: give ${ch.name} one habit, manner, or detail that belongs only to them.`,
        ];
        suggestions.forEach((s, i) => {
            const c2 = document.createElement('div');
            c2.className = 'improvement-card';
            c2.style.animationDelay = `${i * 0.1}s`;
            c2.innerHTML = `<div class="improvement-text">${s}</div>`;
            impList.appendChild(c2);
        });
    }

    document.getElementById('ch-testing-actions').style.display = 'flex';
    document.getElementById('ch-status-text').textContent = score.overall < 7 ? 'Character Test complete — improvements suggested.' : 'Character Test complete — ready to add to roster.';
}

function selectCharacter(index) {
    const options = window._chOptions;
    if (!options) return;
    const ch = options[index];
    document.querySelectorAll('.ch-option-card').forEach((c, i) => {
        c.classList.toggle('selected', i === index);
        c.classList.remove('being-tested');
    });
    if (_chTestedIndex !== index) testCharacter(index);
}

function lockCharacterAndContinue() {
    if (_chTestedIndex === null) return;
    const ch = window._chOptions[_chTestedIndex];
    if (!ch) return;
    StoreBrain.addCharacter(ch);
    renderStorySummary();
    syncBrainUI();
    renderRosterBar();

    document.querySelectorAll('.ch-option-card').forEach(c => { c.classList.remove('selected', 'being-tested'); });
    document.getElementById('ch-testing-empty').style.display = 'flex';
    document.getElementById('ch-testing-results').style.display = 'none';
    _chTestedIndex = null;

    const count = StoreBrain.characters.length;
    const rosterCount = document.getElementById('ch-roster-count');
    rosterCount.textContent = `${count} in roster`;
    rosterCount.style.display = 'inline';
    document.getElementById('ch-status-text').textContent = `${ch.name} added to roster. Add more or proceed.`;
    document.getElementById('ch-status-dot').classList.add('active');
}

function renderRosterBar() {
    const bar = document.getElementById('ch-roster-bar');
    const list = document.getElementById('ch-roster-list');
    if (!StoreBrain.hasCharacters()) { bar.style.display = 'none'; return; }
    bar.style.display = 'flex';
    list.innerHTML = '';
    StoreBrain.characters.forEach(ch => {
        const pill = document.createElement('div');
        pill.className = 'ch-roster-pill';
        const roleCls = ch.role === 'protagonist' ? 'protagonist' : ch.role === 'antagonist' ? 'antagonist' : 'supporting';
        pill.innerHTML = `<div class="ch-roster-pill-dot ${roleCls}"></div><span class="ch-roster-pill-name">${ch.name}</span><span class="ch-roster-pill-role">${ch.role}</span>`;
        list.appendChild(pill);
    });
}

// Update renderStorySummary to show characters
const _origRenderStorySummary = renderStorySummary;
function renderStorySummary() {
    _origRenderStorySummary();
    if (!StoreBrain.hasCharacters()) return;
    const filled = document.getElementById('summary-filled');
    if (!filled) return;
    let chRow = document.getElementById('summary-characters-row');
    if (!chRow) {
        chRow = document.createElement('div');
        chRow.id = 'summary-characters-row';
        chRow.className = 'summary-row summary-characters-row';
        const label = document.createElement('div');
        label.className = 'summary-label';
        label.textContent = 'CHARACTERS';
        chRow.appendChild(label);
        const decisionsEl = document.getElementById('summary-decisions');
        if (decisionsEl) filled.insertBefore(chRow, decisionsEl);
        else filled.appendChild(chRow);
    }
    const existing = chRow.querySelectorAll('.summary-char-pill');
    existing.forEach(e => e.remove());
    StoreBrain.characters.forEach(ch => {
        const pill = document.createElement('div');
        pill.className = 'summary-char-pill';
        pill.innerHTML = `<span class="summary-char-name">${ch.name}</span><span class="summary-char-role">${ch.role}</span>`;
        chRow.appendChild(pill);
    });
}

// Enter key wiring for character prompt
document.addEventListener('DOMContentLoaded', () => {
    const chPrompt = document.getElementById('ch-prompt');
    if (chPrompt) chPrompt.addEventListener('keydown', e => { if (e.key === 'Enter') startCharacterDiscussion(); });
});

// ═══════════════════════════════════════════════════════════════
// STEP 5 — THEME + WORLD STAGE ENGINE (Part 1: StoreBrain + Navigation + Content Bank)
// ═══════════════════════════════════════════════════════════════

// ── StoreBrain: Theme + World Extensions ─────────────────────
StoreBrain.selectedTheme = null;
StoreBrain.selectedWorld = null;
StoreBrain.lockTheme = function (theme) {
    this.selectedTheme = { ...theme };
    this.saveDecision('theme_selected', { statement: theme.statement });
    return this;
};
StoreBrain.lockWorld = function (world) {
    this.selectedWorld = { ...world };
    this.saveDecision('world_selected', { title: world.title });
    return this;
};
StoreBrain.hasTheme = function () { return !!this.selectedTheme; };
StoreBrain.hasWorld = function () { return !!this.selectedWorld; };

// ── Navigation ────────────────────────────────────────────────
function goToThemeStage() {
    const idea = StoreBrain.selectedIdea;
    document.getElementById('th-project-name').textContent = StoreBrain.projectTitle;
    document.getElementById('th-badge').textContent =
        `${StoreBrain.projectType === 'short' ? 'Short Film' : 'Feature'} · ${StoreBrain.genre}`;
    document.getElementById('th-brain-text').textContent = `Brain — "${idea ? idea.title : ''}"`;

    // Show character roster in context bar
    const chars = StoreBrain.characters;
    document.getElementById('th-roster-text').textContent = chars.length
        ? chars.map(c => `${c.name} (${c.role})`).join(' · ')
        : '—';

    // Reset UI
    document.getElementById('th-discussion-feed').innerHTML =
        `<div class="discussion-empty"><div class="empty-icon">◬</div><p>Characters locked.<br/>Ask the writers to explore theme and world.</p></div>`;
    document.getElementById('th-theme-list').innerHTML =
        `<div class="options-empty"><div class="empty-icon">◈</div><p>Theme proposals will appear<br/>after the writers debate.</p></div>`;
    document.getElementById('th-world-section').style.display = 'none';
    document.getElementById('th-live-badge').style.display = 'none';
    document.getElementById('th-input-area').style.display = 'flex';
    document.getElementById('th-send-btn').disabled = false;
    document.getElementById('th-prompt').value = '';
    document.getElementById('th-testing-empty').style.display = 'flex';
    document.getElementById('th-testing-results').style.display = 'none';
    document.getElementById('th-status-dot').classList.remove('active');
    document.getElementById('th-status-text').textContent = 'Ready — start theme discussion.';

    showScreen('screen-theme');
    window._thRunning = false;
    window._thTestedIndex = null;
}

function goToCharactersStageFromTheme() { showScreen('screen-characters'); }

function goToNextStageFromTheme() {
    if (!StoreBrain.hasTheme() || !StoreBrain.hasWorld()) {
        document.getElementById('th-status-text').textContent = 'Select both a theme and a world first.';
        return;
    }
    alert(`Story Brain Updated.\n\nTheme: "${StoreBrain.selectedTheme.statement}"\nWorld: ${StoreBrain.selectedWorld.title}\n\nStep 6 (Scene Outline) coming soon!`);
}

// Wire Step 4's "Proceed" to go to Theme Stage
function goToNextStageFromChars() {
    if (!StoreBrain.hasCharacters()) {
        document.getElementById('ch-status-text').textContent = 'Add at least one character first.';
        return;
    }
    goToThemeStage();
}

// ── Theme + World Content Bank ────────────────────────────────
function getThemeContent(genre) {
    const g = genre || 'Drama';
    const chars = StoreBrain.characters;
    const charNames = chars.length ? chars.map(c => c.name).join(' and ') : 'your characters';

    const banks = {
        Drama: {
            themeProposals: [
                { writer: 'architect', text: `The structural theme for this Drama should be about the cost of self-deception. ${charNames} are both operating under stories they've told themselves that are no longer true. The theme I'd propose: "What we protect ourselves from knowing is the very thing that defines us." This creates an invisible antagonist — not a person, but a truth — that drives every scene structurally.` },
                { writer: 'psychologist', text: `I want to go deeper than self-deception. The theme I see is about the violence of love — not romantic love, but the specific damage that intimacy does when people are not prepared for it. The theme: "Love without self-knowledge is a form of harm." This gives ${charNames} a shared wound that makes their conflict feel inevitable rather than circumstantial.` },
                { writer: 'visionary', text: `I'm drawn to a simpler, more imagistic theme: "The past does not stay where we put it." It's about the impossibility of compartmentalization — how the things we believe we've processed keep returning in different forms. It gives the Drama a haunted quality without being supernatural.` },
            ],
            themeCritiques: [
                { writer: 'psychologist', text: `The Architect's self-deception theme is strong structurally but risks being cerebral. "What we protect ourselves from knowing" is a thought, not a feeling. The theme needs to be something the audience experiences rather than deduces.` },
                { writer: 'visionary', text: `I think the Psychologist's love-as-harm theme is the most emotionally resonant. But it needs a sharper image. What does harm look like in this specific story? The theme is strongest when it's almost visible.` },
                { writer: 'architect', text: `My concern with "the past returns" is that it's a property of the story rather than its proposition. A theme should argue something — not just describe a phenomenon. What does the past returning mean about how we should live?` },
            ],
            themeOptions: [
                { statement: 'We cannot heal what we refuse to name.', desc: 'The inability to articulate damage keeps it active. Each character is defined by a wound they\'ve never spoken aloud — and the drama is the slow, costly process of naming.', byWriter: 'architect' },
                { statement: 'The people who love us most are often the ones we\'ve shown the least.', desc: 'Intimacy requires a self-revelation most people find more dangerous than honesty. The conflict emerges from the gap between what characters feel and what they allow to be seen.', byWriter: 'psychologist' },
                { statement: 'The past is not another country. It\'s the room next door.', desc: 'Nothing is truly over. The drama lives in the moment when something a character believed was finished turns out to be ongoing — and they must decide what to do about it now.', byWriter: 'visionary' },
            ],
            worldOptions: [
                { title: 'A Small City in Winter', setting: 'Contemporary, mid-sized city in late autumn / early winter', rules: 'Everything happens in close quarters — small apartments, shared spaces, long drives. Distance is difficult; privacy is expensive. People run into each other.', tone: 'Restrained, interior, grey-lit', atmosphere: 'The world feels like it\'s waiting for something to crack. The cold is not dramatic — it\'s simply constant.' },
                { title: 'A Family Estate Over a Weekend', setting: 'Contemporary, large house in the country, three-day gathering', rules: 'Physical confinement creates emotional pressure. Leaving is an option that no one quite takes. Meals are obligatory. Shared history saturates every room.', tone: 'Suffocating, precise, charged with subtext', atmosphere: 'Civility as performance. The world is beautiful and deeply uncomfortable.' },
                { title: 'An Ordinary Neighborhood in Summer', setting: 'Contemporary suburban, July–August, long evenings', rules: 'Everything is visible — front porches, glass doors, neighbors who notice. Privacy requires effort. The heat makes people honest in ways they\'ll regret.', tone: 'Suffuse, slow, domestic', atmosphere: 'Ordinary surfaces concealing extraordinary interior lives. The world is pleasant and deeply insufficient.' },
            ],
        },
        Thriller: {
            themeProposals: [
                { writer: 'architect', text: `A Thriller's theme should be about the failure of systems we trust. The plot is about exposure — the theme is about what was never designed to protect you. For ${charNames}, the system that traps them is the same one they believed in. Proposed theme: "The institutions we build to protect us are only as honest as the people who run them."` },
                { writer: 'psychologist', text: `I want the theme to be about complicity — the small decisions that make evil possible. The theme: "We are not innocent because we didn't know." ${charNames} are in different positions relative to what they knew, when they knew it, and what they chose to do. The thriller is about accountability arriving.` },
                { writer: 'visionary', text: `The theme I see is about the moment you realize you've been reading the situation wrong the entire time. "Trust is a story you tell yourself about someone else." The genre is built on this — but making it thematic rather than just mechanical gives it weight.` },
            ],
            themeCritiques: [
                { writer: 'psychologist', text: `The systems theme is strong and socially resonant, but it risks making the characters feel like evidence in an argument rather than people in a story. The theme needs to be personal before it's institutional.` },
                { writer: 'visionary', text: `The complicity theme is the most morally serious. My concern is it can become didactic — the audience lectures itself. The theme should create questions, not conclusions.` },
                { writer: 'architect', text: `The trust theme is elegant and structural. My concern: "trust is a story" could resolve into nihilism. A great Thriller theme generates urgency — what should we do given this truth?` },
            ],
            themeOptions: [
                { statement: 'Safety is a promise made by people with something to lose.', desc: 'Every institution, alliance, and protection the protagonist relies on was constructed by someone with an interest in the outcome. The thriller reveals what that interest is.', byWriter: 'architect' },
                { statement: 'We become complicit in the exact moment we decide we had no choice.', desc: 'The moral center of the story is the specific point at which each character decided to look away, stay quiet, or do nothing — and called it powerlessness.', byWriter: 'psychologist' },
                { statement: 'The most dangerous person in the room is always the one you never suspected.', desc: 'Not a cliché — a proposition about the social performance of trustworthiness. The thriller makes visible how much we read surfaces and how little we see beneath them.', byWriter: 'visionary' },
            ],
            worldOptions: [
                { title: 'A High-Functioning Corporate World', setting: 'Contemporary, major city, financial or legal sector', rules: 'Everyone performs competence. Weakness is invisible by professional necessity. Power is relational and invisible. Documents matter more than witnesses.', tone: 'Sleek, pressurized, credentialed', atmosphere: 'The world looks designed. That design is the problem.' },
                { title: 'A Government or Institutional Setting', setting: 'Contemporary capital city, bureaucratic environment', rules: 'Process is protection, and process can be weaponized. The building itself has memory — everything is recorded somewhere. Loyalty is transactional.', tone: 'Fluorescent, beige, airless', atmosphere: 'Places meant to be boring hide the most consequential decisions. The mundane is where power lives.' },
                { title: 'A Closed Domestic World', setting: 'Suburb or small town, contemporary, mid-winter', rules: 'Everyone knows everyone\'s surface. The threat is intimate. The wrong person knowing the right thing is the primary danger. Nowhere to run that doesn\'t reveal you\'re running.', tone: 'Quiet, claustrophobic, formally polite', atmosphere: 'Safety as aesthetics. The thriller reveals what perfect surfaces conceal.' },
            ],
        },
        'Sci-Fi': {
            themeProposals: [
                { writer: 'architect', text: `The structural theme for Sci-Fi should interrogate what the technology reveals about us rather than what it can do. Technology in the best Sci-Fi is a mirror. Proposed theme: "We build what we fear, then fear what we've built." This theme makes the technological premise deeply personal for ${charNames}.` },
                { writer: 'psychologist', text: `I want the theme to be about memory and identity — the classic Sci-Fi question, asked specifically. "You are not who you remember being." The technology in this story attacks or reveals something about how identity is constructed. For ${charNames}, this is the existential crisis underneath the plot.` },
                { writer: 'visionary', text: `The theme I keep returning to is: "The future is just the past wearing different clothes." It argues that every technological change surfaces the same human failures with higher stakes. It gives the world a specific melancholy — we've been here before, we'll be here again.` },
            ],
            themeCritiques: [
                { writer: 'psychologist', text: `The "we build what we fear" theme is powerful and structural. My concern is that it places human nature in a fixed position — it implies we can\'t change. Does the story believe that? The theme should hold a question, not a verdict.` },
                { writer: 'visionary', text: `The identity theme is the most intimate and the most universal. But "you are not who you remember" needs a specific emotional anchor — what is at stake for this specific person in not being who they remember?` },
                { writer: 'architect', text: `The cyclical history theme is elegant but potentially passive — if the future is just the past, what can we do? The best Sci-Fi themes create urgency. The theme should argue for something even while questioning everything.` },
            ],
            themeOptions: [
                { statement: 'We cannot separate what we create from what we are.', desc: 'Technology is not a tool — it is an expression of the maker\'s fears, desires, and blind spots. The story reveals what its creators were unwilling to examine about themselves.', byWriter: 'architect' },
                { statement: 'Memory is not what happened. It is what we needed to have happened.', desc: 'The story dismantles the protagonist\'s self-understanding by revealing the distances between experience, memory, and identity. The technology is the instrument of that dismantling.', byWriter: 'psychologist' },
                { statement: 'Progress is what we call it when the same mistakes become more expensive.', desc: 'A critical and darkly comic proposition about human nature. The world is more sophisticated; the wounds are identical. This gives the story both intellectual bite and deep sadness.', byWriter: 'visionary' },
            ],
            worldOptions: [
                { title: 'Near-Future Megacity', setting: '30–50 years forward, dense urban environment', rules: 'The technology is mundane — embedded in ordinary life. No one finds it remarkable. The extraordinary is the new ordinary, which makes its dangers invisible.', tone: 'Textured, bright-surface/dark-underneath, sensory-rich', atmosphere: 'A world that has solved everything visible and nothing essential.' },
                { title: 'Corporate Research Environment', setting: 'Present-day + 15 years, clean facility with controlled access', rules: 'The world inside the facility operates by a different logic than the world outside. The rules here are the company\'s rules. Science and ethics are two separate departments.', tone: 'Clinical, quiet, performatively rational', atmosphere: 'Every surface is designed to communicate trustworthiness. The design is the danger.' },
                { title: 'Ordinary World with One Extraordinary Thing', setting: 'Contemporary, recognizable — one technology changes everything', rules: 'Everything is familiar except this one thing, which everyone treats as normal. The story\'s tension comes from the character who can\'t treat it as normal.', tone: 'Domestic, low-key, quietly uncanny', atmosphere: 'The surreal presented as mundane. Unease grows from the gap between what is and what the world pretends is.' },
            ],
        },
        Horror: {
            themeProposals: [
                { writer: 'architect', text: `Horror themes should be about the specific shape of a specific fear. Not "fear of death" but fear of something precise that death represents. For ${charNames}, the structural theme: "What we refuse to grieve does not leave — it waits." The haunting is a form of unfinished business that only the character can resolve.` },
                { writer: 'psychologist', text: `The theme I see in Horror is about the body keeping score — trauma manifesting as something external because the internal has become unbearable. Proposed theme: "We do not escape what we carry. We only change the form it takes." This makes the horror feel necessary, not arbitrary.` },
                { writer: 'visionary', text: `I want the Horror theme to be about inheritance — what we receive from the past that we didn't choose and can't return. "Every family passes something down that shouldn't be passed." It gives the threat a genealogical quality. It's not just happening to the character — it was always going to happen to them.` },
            ],
            themeCritiques: [
                { writer: 'psychologist', text: `The grief theme is strong — Horror is at its best when the supernatural is unprocessed emotion given form. My concern: if the character simply grieves, the horror resolves too cleanly. What if grief is right but not enough?` },
                { writer: 'visionary', text: `The trauma manifestation theme is psychologically rigorous but risks demystifying the Horror. Some things should remain genuinely threatening. The theme should leave room for the horror to be real, not just metaphorical.` },
                { writer: 'architect', text: `The inheritance theme is the most cinematically rich. My structural concern: it implies the protagonist had no choice, which can remove agency. The Horror must eventually require a decision — something the protagonist must actively do or refuse.` },
            ],
            themeOptions: [
                { statement: 'The dead do not haunt us. Our relationship with them does.', desc: 'The horror is not supernatural — it is the specific, unresolved quality of grief. The ghost or threat is a manifestation of what the character needs to do but cannot yet bring themselves to do.', byWriter: 'architect' },
                { statement: 'We are not separate from our trauma. We are the story it tells about us.', desc: 'The horror is the character\'s own history returning in a form that cannot be rationalized. Survival requires not just escaping the threat but changing the story.', byWriter: 'psychologist' },
                { statement: 'Some things are passed down because no one knew how to stop them.', desc: 'The horror is genealogical — something has been moving through the family for generations, and the protagonist is the first who might be able to name it, which is the most dangerous thing anyone has done.', byWriter: 'visionary' },
            ],
            worldOptions: [
                { title: 'The Ancestral House', setting: 'Contemporary, large old house, remote location', rules: 'Space has memory. Rooms remember what happened in them. The architecture is not neutral — it was built by someone who knew what they were doing.', tone: 'Dark interior, ambient sound, long silences', atmosphere: 'The house is too quiet except when it isn\'t. Every comfort is slightly wrong.' },
                { title: 'A Small Town with Long Memory', setting: 'Contemporary rural, several generations of shared history', rules: 'People know things and have decided not to say them. Newcomers are watched. The community has a relationship with what happened — and that relationship is the danger.', tone: 'Overlit outside, dark inside, too friendly', atmosphere: 'The surface is welcoming. Welcome is the mechanism.' },
                { title: 'A Contemporary Domestic Interior', setting: 'Contemporary suburbs, ordinary family home', rules: 'Everything that should feel safe is the locus of the threat. The mundane is the uncanny. Nothing external announces the horror — it comes from inside the familiar.', tone: 'Ordinary, slightly-off, creeping', atmosphere: 'The horror of normality. The world looks fine. That\'s the problem.' },
            ],
        },
        Comedy: {
            themeProposals: [
                { writer: 'architect', text: `Comedy themes need to be serious underneath the jokes. The best Comedy argues something true through the medium of absurdity. For ${charNames}, the structural theme: "The things we can\'t take seriously are usually the things we need most." This gives the comedy permission to be truthful.` },
                { writer: 'psychologist', text: `I want the theme to be about self-image — the enormous gap between how we see ourselves and how others see us, and what happens when that gap is forced into the open. Theme: "The person we perform is the person we\'re most afraid we already are." The comedy lives in the performance; the truth lives in what it conceals.` },
                { writer: 'visionary', text: `The theme I love for Comedy is about the unexpected value of chaos. "The life you planned was the life you were settling for." The protagonist\'s perfect system falls apart and what they find in the wreckage is better than what they were protecting. Classic comedy form — but the theme gives it real emotional weight.` },
            ],
            themeCritiques: [
                { writer: 'psychologist', text: `The "can\'t be serious" theme is structurally elegant but risks condescending to the genre. Comedy is serious — it just processes seriousness differently. The theme should honor the intelligence of what comedy actually does.` },
                { writer: 'visionary', text: `The self-image theme is rich and true — every great character comedy is about someone who is wrong about themselves. My concern: it needs a specific form. Wrong about themselves in what precise way?` },
                { writer: 'architect', text: `The "chaos as gift" theme is the most cinematically generative — it unlocks escalation naturally. My structural note: the protagonist must actively resist the chaos before accepting it, or the arc has no shape.` },
            ],
            themeOptions: [
                { statement: 'Control is a story we tell ourselves to feel safe, not a thing that actually exists.', desc: 'The protagonist\'s project is managing a situation that is fundamentally unmanageable. The comedy is their absolute commitment to the project. The truth is what survives their commitment.', byWriter: 'architect' },
                { statement: 'The version of ourselves we present to the world is the one we\'re most terrified of becoming.', desc: 'The comedy of self-deception: the protagonist\'s performance of competence/dignity/virtue is the comedy, and what breaks through is the truth. Funny because it\'s accurate.', byWriter: 'psychologist' },
                { statement: 'A perfect plan is just a chaos that hasn\'t started yet.', desc: 'The world is fundamentally resistant to organization. The comedy is the organized person meeting the unorganizable. The arc is learning to love what you can\'t control.', byWriter: 'visionary' },
            ],
            worldOptions: [
                { title: 'The Inherited Situation', setting: 'Contemporary, enclosed location inherited or entered unexpectedly', rules: 'The setting comes with its own logic the protagonist must navigate. Other people already live by a set of rules the protagonist finds irrational. They are the outsider.', tone: 'Warm, specific, slightly absurd', atmosphere: 'The comedy of a competent person in an incompetent world — or vice versa.' },
                { title: 'The Professional Environment Under Pressure', setting: 'Contemporary workplace or service environment, compressed timeline', rules: 'Stakes are professional. Everything the character does is visible to colleagues. Hierarchy is both real and absurd. The deadline is always today.', tone: 'Bright, busy, slightly manic', atmosphere: 'Competence and dignity are constantly at risk. Both matter too much to the protagonist.' },
                { title: 'The Social Situation Gone Wrong', setting: 'Contemporary social context: family event, gathering, community', rules: 'Everyone has a role. The protagonist\'s role has changed without their consent. Social performance is obligatory and increasingly impossible.', tone: 'Warm-lit, crowded, performance-saturated', atmosphere: 'The agony of social expectation. Also very funny.' },
            ],
        },
        Action: {
            themeProposals: [
                { writer: 'architect', text: `Action themes should be about the relationship between violence and identity. Not "violence is bad" but something more specific: how does someone who is good at violence understand their own goodness? For ${charNames}, theme: "We are not redeemed by what we do well — only by what we choose not to do."` },
                { writer: 'psychologist', text: `The theme that drives the best Action is about protection — and specifically, about who we're actually protecting when we say we're protecting something. Proposed theme: "We fight for what we\'ve lost, not for what we have." The mission is always a proxy for something that's already gone.` },
                { writer: 'visionary', text: `The theme I see is about the cost of expertise. "Every skill has a price paid by the person who has it." The Action protagonist is extraordinarily capable — the theme is about what that capability required them to sacrifice, and whether it was worth it.` },
            ],
            themeCritiques: [
                { writer: 'psychologist', text: `The redemption-through-refusal theme is morally sharp. My concern: "what we choose not to do" as a theme is passive in a genre that requires active agency. The choice must actively cost something for the theme to have force.` },
                { writer: 'visionary', text: `The protection-as-proxy theme is emotionally true and narrative-generative. It gives every mission scene a second meaning — what is this fight really about for this character? That double register is cinematic gold.` },
                { writer: 'architect', text: `The cost-of-expertise theme is psychologically rich but can read as complaint rather than revelation. The theme needs to argue something actionable — not just "this is what it costs" but "is it worth it, and what does worth mean?"` },
            ],
            themeOptions: [
                { statement: 'Being good at violence is not the same as being good.', desc: 'The story\'s moral center. The protagonist is exceptional — and their exceptionalism is the thing that costs them the ordinary life they can\'t stop wanting. The Action is in service of this question.', byWriter: 'architect' },
                { statement: 'Every fight is a substitute for the one we couldn\'t have.', desc: 'The mission is always personal before it\'s professional. The character fights for something present as a way of reckoning with something lost. The genre makes this visible at scale.', byWriter: 'psychologist' },
                { statement: 'The things we\'re most capable of are also the things we\'re most required to leave behind.', desc: 'Expertise as burden. The character\'s greatest strength is also what prevents them from having what they actually want. The action is the expression of this contradiction.', byWriter: 'visionary' },
            ],
            worldOptions: [
                { title: 'The Operational World', setting: 'Contemporary, international or multi-location, tight operational timeline', rules: 'Everything runs on trust, information, and leverage. Alliances are transactional. The mission brief is never the real mission. Protocols exist to be broken cleanly.', tone: 'High-contrast, kinetic, organized chaos', atmosphere: 'A world optimized for outcomes. The people inside it are the variable.' },
                { title: 'A Closed Environment Under Threat', setting: 'Contemporary, single contained location — vehicle, facility, structure', rules: 'The space defines the action. Escape routes matter. Every room is a tactical consideration. Time and space compress toward a single confrontation.', tone: 'Claustrophobic, percussive, sensory', atmosphere: 'The world has narrowed to these walls and this problem. Nothing outside matters anymore.' },
                { title: 'A Familiar World Made Dangerous', setting: 'Contemporary, recognizable civilian environment — city, suburb, institution', rules: 'The danger is imported into a world not built for it. The protagonist must operate in public, among civilians, without revealing what\'s actually happening. The mundane becomes tactical.', tone: 'Ordinary surface, violent interior, constant tension', atmosphere: 'Anyone could be watching. No one can know. The world looks normal. It absolutely is not.' },
            ],
        },
        Romance: {
            themeProposals: [
                { writer: 'architect', text: `Romance themes need to be about the specific terror of being fully known. Not "love conquers all" but something more frightening: "Being loved requires being seen." For ${charNames}, the structural theme: "We fall in love with people who reveal us to ourselves — and that is both the gift and the danger."` },
                { writer: 'psychologist', text: `The theme I find most true in Romance: "We protect ourselves from love using the exact qualities that make us worthy of it." The protagonist's competence, self-sufficiency, and intelligence are both what draws the love interest to them and what makes the relationship impossible until they're surrendered.` },
                { writer: 'visionary', text: `The theme I keep returning to: "The person who changes your life is never the one you prepared for." Romance is fundamentally about the failure of our own designs. We think we know what we need. The story is about discovering we were wrong — and that being wrong is the best thing that ever happened.` },
            ],
            themeCritiques: [
                { writer: 'psychologist', text: `The "being seen" theme is emotionally central and universal. My concern: it needs a specific form — seen by whom, seeing what? The theme gains power from particularity, not generality.` },
                { writer: 'visionary', text: `The self-protection-as-barrier theme is psychologically precise and dramatically generative. Every scene where the character is brilliant or capable is also a scene about avoidance. That double meaning makes the storytelling dense and satisfying.` },
                { writer: 'architect', text: `The "wrong person is right" theme is structurally classic because it's structurally true — the point of Romance is disruption of expectation. My note: the disruption must come from who both characters actually are, not just from circumstance.` },
            ],
            themeOptions: [
                { statement: 'You cannot be loved from behind a performance.', desc: 'The characters\' walls are their most attractive and most obstructive quality. The romance is the process of those walls becoming untenable — not because someone breaks them down, but because they stop working.', byWriter: 'architect' },
                { statement: 'The version of yourself that falls in love is always the truest version.', desc: 'Love as revelation. The romance makes visible something about each character that their ordinary life has suppressed — and that visibility is both terrifying and essential.', byWriter: 'psychologist' },
                { statement: 'Plans are what we make instead of living. Love is what interrupts the plan.', desc: 'The protagonist\'s life is organized against this happening. The romance is the collapse of that organization — and the story argues that the collapse was necessary.', byWriter: 'visionary' },
            ],
            worldOptions: [
                { title: 'An Enclosed Professional Context', setting: 'Contemporary, shared professional environment, compressed timeline', rules: 'The relationship is structurally complicated — professional ethics, power dynamics, or observable consequences. Being seen together means something. Privacy is difficult.', tone: 'Charged, slightly formal, with excellent emotional subtext', atmosphere: 'The world has rules. Love doesn\'t care. The friction between them is the story.' },
                { title: 'A Specific Beautiful Place', setting: 'A location with distinct character — estate, island, city district, season', rules: 'The location is itself a character. It creates intimacy by proximity and specificity. The characters would not have met anywhere else.', tone: 'Visually specific, temporally pressured, atmospheric', atmosphere: 'The world is beautiful and limited. Their time there is finite, which makes everything matter more.' },
                { title: 'Two Separate Worlds That Touch', setting: 'Contemporary, two distinct social or professional environments', rules: 'The characters come from different contexts that don\'t normally overlap. The relationship requires them both to move toward an unfamiliar center. Neither world takes the relationship easily.', tone: 'Warm contrast, social texture, specific community feeling', atmosphere: 'The world sees the relationship before they name it. External pressure as mirror.' },
            ],
        },
        Mystery: {
            themeProposals: [
                { writer: 'architect', text: `Mystery themes should be about the relationship between truth and consequence. Not "the truth will set you free" but something more honest: "Truth does not liberate — it obligates." For ${charNames}, the structural theme: knowing the answer changes what you're required to do, and that obligation is the real drama.` },
                { writer: 'psychologist', text: `The theme I see in Mystery: "We are always searching for something other than what we think we're searching for." The investigation is always a projection — the detective is looking for an answer to a personal question disguised as a professional one. What does finding this truth mean for who they are?` },
                { writer: 'visionary', text: `The Mystery theme that haunts me: "Some things were buried for good reasons." Not all secrets deserve to be found. The investigator who finds the truth must reckon with whether unearthing it was right — even if it was true.` },
            ],
            themeCritiques: [
                { writer: 'psychologist', text: `The obligation theme is morally serious and dramatically generative. My concern: it can produce a protagonist who discovers the truth and then has a scene about what to do with it. The obligation must be present from the beginning — not just the ending.` },
                { writer: 'visionary', text: `The searching-for-yourself theme is psychologically true but narratively risks making the mystery feel like therapy packaging. The external investigation must be genuinely important, not just a vehicle for inner discovery.` },
                { writer: 'architect', text: `The "buried for good reasons" theme is morally complex and rare in the genre. Most Mystery resolves in favor of revelation. A story that genuinely questions whether knowing was right is both braver and more realistic.` },
            ],
            themeOptions: [
                { statement: 'The truth doesn\'t set you free. It makes you responsible.', desc: 'Finding the answer is the beginning of the moral problem, not its resolution. The character and audience must reckon with what knowing requires of them.', byWriter: 'architect' },
                { statement: 'Every investigation is a self-portrait.', desc: 'The investigator reveals themselves in what they look for, what they ignore, and what they\'re brave enough to find. The mystery is both external and internal.', byWriter: 'psychologist' },
                { statement: 'Not every secret deserves to be told.', desc: 'A genuinely difficult proposition: that the pursuit of truth can cause harm, and that wisdom involves knowing the difference between truth that heals and truth that only wounds.', byWriter: 'visionary' },
            ],
            worldOptions: [
                { title: 'A Community With Shared Memory', setting: 'Contemporary small town or institution with long shared history', rules: 'Everyone knows something. No one has said everything. Relationship to the past is the organizing principle of the community. Newcomers, or people asking questions, disturb the equilibrium.', tone: 'Layered, suspenseful, textured with subtext', atmosphere: 'The world has decided what happened. What actually happened is different.' },
                { title: 'An Archive or Institutional Record', setting: 'Contemporary, access to historical documents, records, restricted knowledge', rules: 'The past is physical and retrievable. But retrieval requires access, and access is controlled. What has been preserved and what has been destroyed is itself evidence.', tone: 'Hushed, procedural, increasingly alarming', atmosphere: 'The world of documentation looks orderly. The gaps in the record are where the story lives.' },
                { title: 'A Family System Across Time', setting: 'Contemporary plus historical — the investigation spans generations', rules: 'The present is legible only through the past. Living characters are shaped by dead decisions. The investigator must understand a world they never inhabited.', tone: 'Dual-register, haunted without supernatural, slow-building', atmosphere: 'The dead are not gone. They\'re structurally present in everything the living do.' },
            ],
        },
        Documentary: {
            themeProposals: [
                { writer: 'architect', text: `Documentary themes should be about the ethics of looking — what it means to watch, record, and present a human life. Theme: "To document is to interpret, and interpretation is never neutral." This makes the filmmaker's presence part of the argument.` },
                { writer: 'psychologist', text: `The theme I see: "Being witnessed changes the person being watched." The subjects of this documentary are not the same people they would be without the camera. The theme explores that transformation — and whether the film helps or harms.` },
                { writer: 'visionary', text: `The theme that matters to me: "Every disappearing thing teaches us something about what we chose to value." The film is an act of preservation — but preservation is also a form of mourning. The theme is about what it means to arrive just as something is ending.` },
            ],
            themeCritiques: [
                { writer: 'psychologist', text: `The documentation-as-interpretation theme is intellectually rigorous and self-aware. My concern: it can become too much about the filmmaker and not enough about the subjects. The subjects must remain the primary ethical concern.` },
                { writer: 'visionary', text: `The "being watched changes you" theme is observationally true and dramatically fertile. It makes the camera itself an actor in the story — which is sophisticated filmmaking.` },
                { writer: 'architect', text: `The preservation-as-mourning theme is the most emotionally resonant and the most cinematically distinct. It gives the film a tone — elegiac — and an argument: attention itself is an act of love.` },
            ],
            themeOptions: [
                { statement: 'To observe is to participate. The camera is never innocent.', desc: 'The film is self-aware about its own construction. The theme is visible in every editorial decision — what to show, how long to stay, when to cut.', byWriter: 'architect' },
                { statement: 'We change the thing we look at simply by choosing to look.', desc: 'The subjects are altered by the documentary\'s attention. This alteration is both the film\'s gift and its ethical burden. The theme asks: was this exchange worth it?', byWriter: 'psychologist' },
                { statement: 'Attention is the only form of love that leaves the thing it loves intact.', desc: 'The film as an act of respect — watching, recording, preserving — without consuming or instrumentalizing. The elegiac quality of paying attention to something before it\'s gone.', byWriter: 'visionary' },
            ],
            worldOptions: [
                { title: 'A Specific Craft or Practice', setting: 'Contemporary, within the professional world of the subject', rules: 'The world is defined by the practice being documented. The camera enters an existing ecosystem and must learn its rules. The subjects know more than the filmmaker.', tone: 'Observational, textured, respectful', atmosphere: 'The world has been running without this camera. The camera is the outsider.' },
                { title: 'A Community in Transition', setting: 'Contemporary, geographically specific place facing irreversible change', rules: 'The before is still present. The after is visible on the horizon. The subjects are living inside the transition and can feel its direction. Time matters.', tone: 'Bittersweet, politically aware, human-scale', atmosphere: 'A world that knows it\'s being left behind — or left, which is different.' },
                { title: 'A Moment of Personal Decision', setting: 'Contemporary, intimate access to individuals at a turning point', rules: 'The camera has access that is personal and ethically significant. The subjects are in the middle of something they don\'t know the outcome of. So is the filmmaker.', tone: 'Close, vulnerable, verité', atmosphere: 'The world of the very personal — family, body, choice. The most private things, made public with permission.' },
            ],
        },
        Fantasy: {
            themeProposals: [
                { writer: 'architect', text: `Fantasy themes should use the world's magic as a metaphor for something emotionally true. The world's rules are not arbitrary — they embody the theme. For ${charNames}, theme: "The map is not the territory — and naming something does not mean you own it."` },
                { writer: 'psychologist', text: `The theme that resonates in Fantasy: "Power granted by a system is not the same as freedom." The protagonist operates within a magical or political structure that has decided what they deserve. The arc is about distinguishing between what the world assigns them and who they actually are.` },
                { writer: 'visionary', text: `The most interesting Fantasy theme: "The things left unnamed are not gone — they are free." Unnamed places, unwritten futures, unrecognized people — the argument that bureaucratic legibility and magical control are the same tyranny.` },
            ],
            themeCritiques: [
                { writer: 'psychologist', text: `The map/territory theme is epistemologically interesting but risks being a bit abstract for a genre that runs on vivid experience. The theme needs to be felt in the body, not deduced by the mind.` },
                { writer: 'visionary', text: `The assigned power vs. real freedom theme is structurally essential for Fantasy — it\'s the engine of most great stories in the genre. My note: the distinction must manifest in plot events, not internal monologue.` },
                { writer: 'architect', text: `The "unnamed is free" theme is the most original and most specific to this story. It creates an argument about the antagonist (who names things to control them) and the protagonist (who must decide whether to name or protect). Beautiful thematic structure.` },
            ],
            themeOptions: [
                { statement: 'To name a thing is to claim it. Some things should remain unclaimed.', desc: 'The world\'s power runs on legibility. What can be named can be taxed, controlled, and erased. The theme drives the conflict between the protagonist\'s knowledge and their responsibility.', byWriter: 'architect' },
                { statement: 'We inherit the cage long before we inherit the key.', desc: 'The protagonist moves within a system designed before their birth. The arc is about discovering that the key exists — and that using it means dismantling the only world they\'ve known.', byWriter: 'psychologist' },
                { statement: 'The world makes room for those who refuse to fit inside its definitions.', desc: 'The protagonist\'s outsider status is the story\'s argument — that what doesn\'t belong to any category is not lesser, but prior. The world was mapped around something; they\'re trying to find what.', byWriter: 'visionary' },
            ],
            worldOptions: [
                { title: 'A Kingdom of Legibility', setting: 'Secondary world, historically adjacent, bureaucratic empire', rules: 'Everything that exists is recorded. Power flows from the record. The unmapped is the illegal. The world is organized by those who control what can be known.', tone: 'Architectural, archival, beautiful and controlling', atmosphere: 'The world is coherent and suffocating. Order is the danger.' },
                { title: 'A World at the Edge of What\'s Known', setting: 'Secondary world, frontier regions, liminal territories', rules: 'The center has rules; the margins have customs. Out here, the old magic still works. The further from the capital, the stranger and freer the world becomes.', tone: 'Wild, atmospheric, textured with old stories', atmosphere: 'Freedom and danger are the same thing here. The protagonist chose this direction.' },
                { title: 'A Layered Present and Hidden World', setting: 'Secondary world with visible and invisible registers', rules: 'The ordinary world does not know the hidden one. Moving between them requires something the protagonist has that others don\'t. The hidden world has its own rules that contradict the visible one.', tone: 'Dual-register, hallucinatory, quietly miraculous', atmosphere: 'The world is deeper than it appears. The protagonist lives in both, which means they fully belong to neither.' },
            ],
        },
        Crime: {
            themeProposals: [
                { writer: 'architect', text: `Crime themes should be about the moral economy of institutions. Not "crime is bad" but "the line between legal and illegal is always drawn by whoever currently holds the pen." For ${charNames}, theme: "Justice and law occupy the same building but different floors."` },
                { writer: 'psychologist', text: `The Crime theme that endures: "Proximity to wrongdoing changes you — even if you never participate." What does it cost to spend your professional life within a system that requires you to understand crime? The investigator is shaped by what they investigate.` },
                { writer: 'visionary', text: `The theme I keep returning to: "Everyone in the room has done something. The question is only whether they've been counted." Moral equivalence, not as cynicism, but as the observation that clean hands are usually a function of not having been asked.` },
            ],
            themeCritiques: [
                { writer: 'psychologist', text: `The law/justice theme is politically resonant but risks making the story feel like an argument. The theme needs to be embodied by specific people making specific choices — not stated, but visible.` },
                { writer: 'visionary', text: `The proximity-changes-you theme is the most interior and the most cinematically subtle. It needs to be built into the protagonist's body language and choices, not explained.` },
                { writer: 'architect', text: `The "everyone has done something" theme is the most morally complex. My concern: it can lead to a story without a moral center. The theme should complicate judgment, not abolish it — the audience still needs to feel what's right, even if the story refuses to say it simply.` },
            ],
            themeOptions: [
                { statement: 'The law tells us what is permitted. It does not tell us what is right.', desc: 'The protagonist operates within a legal system that has enabled or ignored the crime. The story\'s moral question is about the difference between legality and ethics — and what you do when they diverge.', byWriter: 'architect' },
                { statement: 'We carry what we witness. It changes us whether we want it to or not.', desc: 'The investigation is also a transformation. The character who begins the story is not the character who ends it — and the change is the cost of knowing what they now know.', byWriter: 'psychologist' },
                { statement: 'The line between criminal and civilian is usually just a decision that was never made.', desc: 'The story argues that moral position is partly structural and partly chance. The antagonist made a specific choice; the question is whether the protagonist, given the same circumstances, would have done differently.', byWriter: 'visionary' },
            ],
            worldOptions: [
                { title: 'A Legal or Institutional Interior', setting: 'Contemporary, courts, law firms, agencies — the machinery of justice', rules: 'Process is everything. What can be proven matters; what is true is secondary. Power lives in procedure. Everyone knows more than they\'re saying.', tone: 'Procedural, pressurized, quietly theatrical', atmosphere: 'The world of professional ethics under strain. The institution looks strong. The cracks are inside.' },
                { title: 'A Criminal World with Its Own Logic', setting: 'Contemporary, specific milieu — financial crime, organized crime, white collar', rules: 'The criminal world has its own hierarchy, loyalty, and code. Violating it has consequences as serious as violating the law. The protagonist moves between two systems with incompatible rules.', tone: 'Specific, atmospheric, morally complex', atmosphere: 'The world operates normally, from the inside. What looks wrong is only wrong from outside.' },
                { title: 'A Community Where the Crime Happened', setting: 'Contemporary, specific neighborhood or institution with a shared past', rules: 'People know more than they\'ll say. The crime happened within a web of relationships that predates it. The investigation disturbs those relationships. Not everyone wants the truth.', tone: 'Close, social, suspenseful without theatrics', atmosphere: 'The world has already decided what happened. What actually happened is different.' },
            ],
        },
        'Coming-of-Age': {
            themeProposals: [
                { writer: 'architect', text: `Coming-of-Age themes should be about the specific thing that ends — not "childhood" but a particular belief, a particular relationship, a particular version of the self. For ${charNames}, theme: "The stories we tell about ourselves are always exactly one narrative behind the truth."` },
                { writer: 'psychologist', text: `The theme I find truest: "We grow up not by gaining wisdom but by losing certainties." The protagonist doesn't become smarter — they become less sure, and that uncertainty is the maturity. The theme: "The beginning of understanding is the end of knowing."` },
                { writer: 'visionary', text: `The Coming-of-Age theme I love: "The version of ourselves we outgrow is not the version we should be ashamed of." Growing up is not a repudiation of the past self — it's a graduation. The theme asks us to be tender with who we were.` },
            ],
            themeCritiques: [
                { writer: 'psychologist', text: `The "one narrative behind" theme is precise and true. My concern: it's about self-narration — which can feel abstract for a genre that should feel visceral and specific. The theme needs to be visible in small, concrete moments.` },
                { writer: 'visionary', text: `The "losing certainties" theme is emotionally honest and unusual — most Coming-of-Age celebrates discovery. A story about what you lose in growing up is braver and more interesting.` },
                { writer: 'architect', text: `The tenderness-toward-former-self theme is rare and generous. Most Coming-of-Age stories treat the younger self as naive. This one asks: what did that version of you know that the current version has lost?` },
            ],
            themeOptions: [
                { statement: 'The self you\'re becoming is not an improvement. It\'s a different person with the same name.', desc: 'Growing up is loss as much as gain. The protagonist ends the story different in ways that are not simply better — and must grieve the version of themselves that won\'t survive the summer.', byWriter: 'architect' },
                { statement: 'Understanding someone requires giving up the version of them that served you.', desc: 'The protagonist\'s relationships change because their ability to mythologize the people in them changes. Seeing parents, friends, and selves accurately requires surrendering useful fictions.', byWriter: 'psychologist' },
                { statement: 'You cannot go back, but you can remember with more kindness than you left with.', desc: 'The theme of retrospective grace — toward the self, toward others, toward the time that is ending. Not nostalgia, but tenderness. A specific and generous form of maturity.', byWriter: 'visionary' },
            ],
            worldOptions: [
                { title: 'A Specific Summer', setting: 'Contemporary, specific location, July–August compressed timeline', rules: 'The summer has an end date. Everything that happens is shaped by its finitude. The world feels more intense than usual because everyone knows it\'s temporary.', tone: 'Saturated, specific, temporally charged', atmosphere: 'The last version of something. Everyone can feel it, even if no one says it.' },
                { title: 'The Family Home as World', setting: 'Contemporary, family house and its immediate surroundings', rules: 'The home has rules the protagonist is outgrowing. Other family members are at different stages of the same process. The house itself is a character — it remembers things.', tone: 'Intimate, slightly claustrophobic, full of texture', atmosphere: 'A world built for a smaller version of the protagonist. It still mostly fits. That\'s the problem.' },
                { title: 'The Community at a Transitional Moment', setting: 'Contemporary small community, year of significant change', rules: 'The world is changing and the protagonist is changing simultaneously. The external shift mirrors the internal one. Other characters are navigating the same transition differently.', tone: 'Social, observational, particular', atmosphere: 'A world in motion. The protagonist is not the only one who is becoming someone else.' },
            ],
        },
    };

    return banks[g] || banks.Drama;
}

// ═══════════════════════════════════════════════════════════════
// STEP 5 — THEME + WORLD STAGE ENGINE (Part 2: Discussion, Testing, World Selection)
// ═══════════════════════════════════════════════════════════════

let _thRunning = false;
let _thTestedIndex = null;

async function startThemeDiscussion() {
    if (_thRunning) return;
    const prompt = document.getElementById('th-prompt').value.trim();
    if (!prompt) return;

    _thRunning = true;
    document.getElementById('th-send-btn').disabled = true;
    document.getElementById('th-live-badge').style.display = 'inline';
    document.getElementById('th-status-dot').classList.add('active');
    document.getElementById('th-status-text').textContent = 'Writers are exploring theme and world…';

    const feed = document.getElementById('th-discussion-feed');
    feed.innerHTML = '';
    const content = getThemeContent(StoreBrain.genre);

    // Phase 1 — Theme Proposals
    await addDivider(feed, 'Phase 1 — Theme Proposals');
    for (const p of content.themeProposals) {
        const w = WRITERS[p.writer];
        await addThinking(feed, w); await wait(1300);
        removeThinking(feed);
        await addMessage(feed, w, p.text); await wait(900);
    }

    // Phase 2 — Critique
    await wait(400);
    await addDivider(feed, 'Phase 2 — Critique & Refinement');
    for (const c of content.themeCritiques) {
        const w = WRITERS[c.writer];
        await addThinking(feed, w); await wait(1200);
        removeThinking(feed);
        await addMessage(feed, w, c.text); await wait(900);
    }

    // Phase 3 — Three themes
    await wait(400);
    await addDivider(feed, 'Phase 3 — Three Theme Proposals');
    const sys = { key: 'system', name: 'Room Summary', initials: '◈', role: 'Compiled Position', cls: 'writer-system' };
    await addThinking(feed, sys); await wait(1600);
    removeThinking(feed);
    await addMessage(feed, sys,
        `The room has produced three distinct thematic propositions rooted in the logline and characters. Run the Theme Test before committing. Once a theme is locked, the World Building phase will begin automatically — you\'ll select the world that best supports your theme.`
    );

    await wait(600);
    renderThemeOptions(content.themeOptions, content.worldOptions);

    document.getElementById('th-live-badge').style.display = 'none';
    document.getElementById('th-input-area').style.display = 'none';
    document.getElementById('th-status-dot').classList.remove('active');
    document.getElementById('th-status-text').textContent = 'Test a theme — or select to proceed to world building.';
    _thRunning = false;
}

// ── Render Theme Options ──────────────────────────────────────
function renderThemeOptions(themes, worlds) {
    const list = document.getElementById('th-theme-list');
    list.innerHTML = '';
    window._thOptions = themes;
    window._thWorlds = worlds;

    themes.forEach((th, i) => {
        const card = document.createElement('div');
        card.className = 'th-option-card';
        card.id = `th-opt-${i}`;
        card.style.animationDelay = `${i * 0.15}s`;
        card.innerHTML = `
      <div class="th-card-label">Theme ${i + 1}</div>
      <div class="th-card-statement">"${th.statement}"</div>
      <div class="th-card-desc">${th.desc}</div>
      <div class="th-card-actions">
        <button class="th-test-btn" onclick="testTheme(${i})">Run Theme Test</button>
        <button class="th-select-btn" onclick="selectTheme(${i})">Select Theme</button>
      </div>`;
        list.appendChild(card);
    });
}

// ── Theme Testing Engine ──────────────────────────────────────
function scoreTheme(th) {
    const t = th.statement.toLowerCase();
    const d = th.desc.toLowerCase();

    // Clarity — is statement a proposition, not just a description?
    const hasVerb = /is|are|does|cannot|will|must|means|makes|creates/.test(t);
    const notTooLong = th.statement.split(' ').length <= 15;
    const clarity = Math.min(10, 6 + (hasVerb ? 2 : 0) + (notTooLong ? 2 : 0));

    // Character Reflection — does it connect to character content?
    const chars = StoreBrain.characters;
    const charText = chars.map(c => `${c.internalConflict} ${c.flaw} ${c.arc}`).join(' ').toLowerCase();
    const themeWords = th.statement.toLowerCase().split(/\W+/).filter(w => w.length > 4);
    const hits = themeWords.filter(w => charText.includes(w)).length;
    const charReflection = Math.min(10, 5 + Math.min(4, hits * 2) + (chars.length > 0 ? 1 : 0));

    // Conflict Drive — does it generate dramatic tension?
    const conflictWords = ['cannot', 'refuse', 'cost', 'danger', 'loss', 'impossible', 'requires', 'against', 'between', 'without'];
    const conflictHits = conflictWords.filter(w => (t + ' ' + d).includes(w)).length;
    const conflictDrive = Math.min(10, 5 + Math.min(5, conflictHits));

    const overall = Math.round((clarity + charReflection + conflictDrive) / 3);
    return {
        overall,
        criteria: [
            { name: 'Clarity', score: clarity },
            { name: 'Character Reflection', score: charReflection },
            { name: 'Conflict Drive', score: conflictDrive },
        ],
        strengths: thStrengths(clarity, charReflection, conflictDrive),
        weaknesses: thWeaknesses(clarity, charReflection, conflictDrive),
    };
}

function thStrengths(c, r, d) {
    const out = [];
    if (c >= 8) out.push('Theme statement is clear and propositional — it argues something specific.');
    if (r >= 8) out.push('Theme connects directly to the characters\' internal conflicts and arcs.');
    if (d >= 8) out.push('Theme generates conflict — it creates dramatic necessity in every scene.');
    if (!out.length) out.push('The theme has a solid foundation to build from.');
    return out;
}

function thWeaknesses(c, r, d) {
    const out = [];
    if (c < 7) out.push('Theme statement reads as a description rather than a proposition. What does it argue?');
    if (r < 7) out.push('Theme isn\'t clearly reflected in the characters\' conflicts. Align theme with their wounds.');
    if (d < 7) out.push('Theme doesn\'t yet generate dramatic necessity — every scene should be in service of this idea.');
    if (!out.length) out.push('Minor refinements could sharpen the connection between theme and story.');
    return out;
}

function testTheme(index) {
    _thTestedIndex = index;
    const th = window._thOptions[index];
    document.querySelectorAll('.th-option-card').forEach((c, i) => c.classList.toggle('being-tested', i === index));

    const score = scoreTheme(th);
    document.getElementById('th-testing-empty').style.display = 'none';
    document.getElementById('th-testing-results').style.display = 'flex';
    document.getElementById('th-test-name').textContent = `"${th.statement}"`;
    document.getElementById('th-test-meta').textContent = `Theme ${index + 1} · ${StoreBrain.genre}`;

    const circle = document.getElementById('th-score-circle');
    const circ = 150.8;
    document.getElementById('th-score-number').textContent = score.overall;

    let cls = 'poor', vt = 'Needs Work', vc = '#e05555';
    if (score.overall >= 8) { cls = 'excellent'; vt = 'Excellent'; vc = 'var(--gold)'; }
    else if (score.overall >= 6) { cls = 'good'; vt = 'Good — Refine'; vc = 'var(--visionary)'; }
    else if (score.overall >= 4) { cls = 'fair'; vt = 'Fair — Improve'; vc = '#e09955'; }
    circle.className = `score-fill ${cls}`;
    const ve = document.getElementById('th-score-verdict');
    ve.textContent = vt; ve.style.color = vc;
    setTimeout(() => { circle.style.strokeDashoffset = circ - (score.overall / 10) * circ; }, 50);

    const cl = document.getElementById('th-criteria-list');
    cl.innerHTML = '';
    score.criteria.forEach(c => {
        const bc = c.score >= 8 ? 'excellent' : c.score >= 6 ? 'good' : c.score >= 4 ? 'fair' : 'poor';
        const d = document.createElement('div');
        d.className = 'criteria-item';
        d.innerHTML = `<div class="criteria-header"><span class="criteria-name">${c.name}</span><span class="criteria-score">${c.score}/10</span></div><div class="criteria-bar"><div class="criteria-fill ${bc}" data-w="${c.score * 10}%"></div></div>`;
        cl.appendChild(d);
    });
    setTimeout(() => cl.querySelectorAll('.criteria-fill').forEach(b => { b.style.width = b.dataset.w; }), 100);

    const sw = document.getElementById('th-sw-section');
    sw.innerHTML = '';
    const sb = document.createElement('div'); sb.className = 'sw-block';
    sb.innerHTML = `<div class="sw-label strength">Strengths</div>` + score.strengths.map(t => `<div class="sw-item"><div class="sw-dot s"></div><span>${t}</span></div>`).join('');
    const wb = document.createElement('div'); wb.className = 'sw-block';
    wb.innerHTML = `<div class="sw-label weakness">Weaknesses</div>` + score.weaknesses.map(t => `<div class="sw-item"><div class="sw-dot w"></div><span>${t}</span></div>`).join('');
    sw.appendChild(sb); sw.appendChild(wb);

    const imp = document.getElementById('th-improvement-section');
    const impList = document.getElementById('th-improvement-list');
    imp.style.display = score.overall < 7 ? 'flex' : 'none';
    if (score.overall < 7) {
        impList.innerHTML = '';
        const sugg = [
            `Restate the theme as a direct proposition: "In this story, [X] is always the price of [Y]."`,
            `Connect the theme to a specific character wound: which character's arc most directly embodies the theme?`,
            `Add a conflict dimension: what does the theme make impossible for at least one character to do?`,
        ];
        sugg.forEach((s, i) => {
            const c2 = document.createElement('div');
            c2.className = 'improvement-card';
            c2.style.animationDelay = `${i * 0.1}s`;
            c2.innerHTML = `<div class="improvement-text">${s}</div>`;
            impList.appendChild(c2);
        });
    }

    document.getElementById('th-testing-actions').style.display = 'flex';
    document.getElementById('th-status-text').textContent = score.overall < 7
        ? 'Theme Test complete — improvements suggested.'
        : 'Theme Test complete — ready to lock and build world.';
}

function selectTheme(index) {
    _thTestedIndex = index;
    document.querySelectorAll('.th-option-card').forEach((c, i) => {
        c.classList.toggle('selected', i === index);
        c.classList.remove('being-tested');
    });
    if (document.getElementById('th-testing-results').style.display === 'none') {
        testTheme(index);
    } else {
        document.getElementById('th-testing-actions').style.display = 'flex';
    }
    document.getElementById('th-status-text').textContent = 'Theme selected — lock it and choose your world.';
}

function lockThemeAndShowWorld() {
    const index = _thTestedIndex;
    if (index === null || !window._thOptions) return;
    const th = window._thOptions[index];
    StoreBrain.lockTheme(th);
    renderStorySummary();
    syncBrainUI();

    // Show world options
    renderWorldOptions(window._thWorlds);
    document.getElementById('th-world-section').style.display = 'block';
    document.getElementById('th-testing-actions').style.display = 'none';
    document.getElementById('th-status-text').textContent = 'Theme locked — now select your world.';
    document.getElementById('th-status-dot').classList.add('active');

    // Scroll center panel to world section
    const worldSection = document.getElementById('th-world-section');
    setTimeout(() => worldSection.scrollIntoView({ behavior: 'smooth' }), 200);
}

// ── Render World Options ──────────────────────────────────────
function renderWorldOptions(worlds) {
    const list = document.getElementById('th-world-list');
    list.innerHTML = '';

    worlds.forEach((w, i) => {
        const card = document.createElement('div');
        card.className = 'th-world-card';
        card.id = `th-world-${i}`;
        card.style.animationDelay = `${i * 0.15}s`;
        card.innerHTML = `
      <div class="th-world-title">${w.title}</div>
      <div class="th-world-fields">
        <div class="th-world-field"><div class="th-world-field-label">Setting</div><div class="th-world-field-value">${w.setting}</div></div>
        <div class="th-world-field"><div class="th-world-field-label">Rules</div><div class="th-world-field-value">${w.rules}</div></div>
        <div class="th-world-field"><div class="th-world-field-label">Tone</div><div class="th-world-field-value">${w.tone}</div></div>
        <div class="th-world-field"><div class="th-world-field-label">Atmosphere</div><div class="th-world-field-value">${w.atmosphere}</div></div>
      </div>
      <div class="th-card-actions">
        <button class="th-select-world-btn" onclick="selectWorld(${i})">Select This World</button>
      </div>`;
        list.appendChild(card);
    });
}

function selectWorld(index) {
    const world = window._thWorlds[index];
    document.querySelectorAll('.th-world-card').forEach((c, i) => c.classList.toggle('selected', i === index));
    StoreBrain.lockWorld(world);
    renderStorySummary();
    syncBrainUI();
    document.getElementById('th-status-text').textContent = `World locked: "${world.title}". Proceed to Step 6.`;

    // Show proceed action in testing panel
    document.getElementById('th-testing-empty').style.display = 'none';
    document.getElementById('th-testing-results').style.display = 'flex';
    document.getElementById('th-testing-actions').style.display = 'flex';
    const actionsDiv = document.getElementById('th-testing-actions');
    actionsDiv.innerHTML = `<button class="proceed-btn" onclick="goToNextStageFromTheme()">Proceed to Step 6 →</button>`;
}

// ── Extended renderStorySummary for theme + world ─────────────
const _origRenderStorySummaryTh = renderStorySummary;
function renderStorySummary() {
    _origRenderStorySummaryTh();
    const filled = document.getElementById('summary-filled');
    if (!filled) return;

    // Theme
    if (StoreBrain.hasTheme()) {
        let thRow = document.getElementById('summary-theme-row');
        if (!thRow) {
            thRow = document.createElement('div');
            thRow.id = 'summary-theme-row';
            thRow.className = 'summary-row';
            thRow.innerHTML = `<div class="summary-label">THEME</div><div class="summary-theme-block"><div class="summary-theme-statement" id="summary-theme-statement"></div></div>`;
            const decisionsEl = document.getElementById('summary-decisions');
            if (decisionsEl) filled.insertBefore(thRow, decisionsEl); else filled.appendChild(thRow);
        }
        document.getElementById('summary-theme-statement').textContent = `"${StoreBrain.selectedTheme.statement}"`;
    }

    // World
    if (StoreBrain.hasWorld()) {
        let wRow = document.getElementById('summary-world-row');
        if (!wRow) {
            wRow = document.createElement('div');
            wRow.id = 'summary-world-row';
            wRow.className = 'summary-row';
            wRow.innerHTML = `<div class="summary-label">WORLD</div><div id="summary-world-chip"></div>`;
            const decisionsEl = document.getElementById('summary-decisions');
            if (decisionsEl) filled.insertBefore(wRow, decisionsEl); else filled.appendChild(wRow);
        }
        document.getElementById('summary-world-chip').innerHTML =
            `<span class="summary-world-chip">◎ ${StoreBrain.selectedWorld.title}</span>`;
    }
}

// Enter key wiring for theme prompt
document.addEventListener('DOMContentLoaded', () => {
    const thPrompt = document.getElementById('th-prompt');
    if (thPrompt) thPrompt.addEventListener('keydown', e => { if (e.key === 'Enter') startThemeDiscussion(); });
});

// ═══════════════════════════════════════════════════════════════
// STEP 6 — STRUCTURE + BEATS ENGINE
// ═══════════════════════════════════════════════════════════════

// ── StoreBrain: Structure Extensions ─────────────────────────
StoreBrain.selectedStructure = null;

// [Wave 1 — structureAnchors]
// Stores key narrative anchor points extracted from the locked structure.
// Used by Stage 6.5 (Wave 2) for Scene Mapping and pacing calibration.
StoreBrain.structureAnchors = {
    incitingIncident: null,  // { label, actIdx, beatKey }
    midpoint:         null,  // { label, actIdx, beatKey }
    darkNight:        null,  // { label, actIdx, beatKey }
    climax:           null,  // { label, actIdx, beatKey }
    actBreaks:        [],    // [{ fromAct, toAct, beatKey }]
};

StoreBrain.lockStructure = function (s) {
    this.selectedStructure = { ...s };
    this.saveDecision('structure_selected', { title: s.title });

    // [Wave 1] Extract structureAnchors from keyBeats
    this._buildStructureAnchors(s);

    return this;
};
StoreBrain.hasStructure = function () { return !!this.selectedStructure; };

// [Wave 1] Internal anchor extractor — reads keyBeats array from any structure option
StoreBrain._buildStructureAnchors = function (s) {
    const anchors = {
        incitingIncident: null,
        midpoint:         null,
        darkNight:        null,
        climax:           null,
        actBreaks:        [],
    };

    // keyBeats is a flat array of { label, text } on structure options
    const beats = s.keyBeats || [];
    beats.forEach((beat, idx) => {
        const lbl = (beat.label || '').toLowerCase();
        const entry = { label: beat.label, text: beat.text, beatIdx: idx };
        if (lbl.includes('inciting'))            anchors.incitingIncident = entry;
        else if (lbl.includes('midpoint'))       anchors.midpoint         = entry;
        else if (lbl.includes('dark night') ||
                 lbl.includes('all is lost'))    anchors.darkNight        = entry;
        else if (lbl.includes('climax') ||
                 lbl.includes('resolution'))     anchors.climax           = entry;
    });

    // Derive act break positions from acts array if present
    if (Array.isArray(s.acts)) {
        s.acts.forEach((act, i) => {
            if (i < s.acts.length - 1) {
                anchors.actBreaks.push({
                    fromAct: i + 1,
                    toAct:   i + 2,
                    label:   `Act ${i + 1} → Act ${i + 2} Transition`,
                });
            }
        });
    }

    this.structureAnchors = anchors;
};

// ── Navigation ────────────────────────────────────────────────
function goToStructureStage() {
    const idea = StoreBrain.selectedIdea;
    document.getElementById('st-project-name').textContent = StoreBrain.projectTitle;
    document.getElementById('st-badge').textContent =
        `${StoreBrain.projectType === 'short' ? 'Short Film' : 'Feature'} · ${StoreBrain.genre}`;
    document.getElementById('st-brain-text').textContent = `Brain — "${idea ? idea.title : ''}"`;
    document.getElementById('st-theme-text').textContent =
        StoreBrain.hasTheme() ? `"${StoreBrain.selectedTheme.statement}"` : '—';

    document.getElementById('st-discussion-feed').innerHTML =
        `<div class="discussion-empty"><div class="empty-icon">▲</div><p>Theme and world locked.<br/>Ask the writers to build your structure.</p></div>`;
    document.getElementById('st-options-list').innerHTML =
        `<div class="options-empty"><div class="empty-icon">◎</div><p>Structure blueprints<br/>will appear here.</p></div>`;
    document.getElementById('st-live-badge').style.display = 'none';
    document.getElementById('st-input-area').style.display = 'flex';
    document.getElementById('st-send-btn').disabled = false;
    document.getElementById('st-prompt').value = '';
    document.getElementById('st-testing-empty').style.display = 'flex';
    document.getElementById('st-testing-results').style.display = 'none';
    document.getElementById('st-status-dot').classList.remove('active');
    document.getElementById('st-status-text').textContent = 'Ready — build your story structure.';
    showScreen('screen-structure');
    window._stRunning = false;
    window._stTestedIndex = null;
}

function goToThemeStageFromStructure() { showScreen('screen-theme'); }
function goToNextStageFromTheme() {
    if (!StoreBrain.hasTheme() || !StoreBrain.hasWorld()) {
        document.getElementById('th-status-text').textContent = 'Select both a theme and a world first.';
        return;
    }
    goToStructureStage();
}

// ── Dynamic Structure Generator ───────────────────────────────
function buildStructures(genre) {
    const g = genre || 'Drama';
    const idea = StoreBrain.selectedIdea;
    const chars = StoreBrain.characters;
    const prot = chars.find(c => c.role === 'protagonist') || chars[0];
    const ant = chars.find(c => c.role === 'antagonist');
    const sup = chars.find(c => c.role === 'supporting');
    const theme = StoreBrain.selectedTheme;
    const world = StoreBrain.selectedWorld;
    const logline = StoreBrain.selectedLogline;

    const pName = prot ? prot.name : 'the protagonist';
    const aName = ant ? ant.name : 'the antagonist';
    const sName = sup ? sup.name : 'the supporting character';
    const themeStmt = theme ? theme.statement : 'the story\'s theme';
    const worldTitle = world ? world.title : 'the world';
    const pGoal = prot ? prot.externalGoal.substring(0, 60) : 'their goal';
    const pFlaw = prot ? prot.flaw.substring(0, 50) : 'their flaw';
    const pArc = prot ? prot.arc.substring(0, 60) : 'their arc';

    // Genre-specific structural archetypes
    const genreShapes = {
        Drama: ['Slow Burn Revelation', 'Pressure Cooker Collapse', 'Gradual Reckoning'],
        Thriller: ['Tightening Net', 'Double Bluff Escalation', 'Race Against Closure'],
        'Sci-Fi': ['Discovery and Consequence', 'System Failure Cascade', 'Revelation Architecture'],
        Horror: ['Dread Accumulation', 'Isolation and Exposure', 'Inheritance Unraveled'],
        Comedy: ['Escalating Disaster', 'Misunderstanding Spiral', 'Chaos to Clarity'],
        Action: ['Mission Impossible', 'Siege and Reversal', 'The Long Way Home'],
        Romance: ['Proximity and Distance', 'Almost and Then', 'Two Lives Colliding'],
        Mystery: ['Layer-by-Layer Reveal', 'False Resolution', 'The Last Witness'],
        Documentary: ['Portrait in Motion', 'Evidence and Doubt', 'Access and Revelation'],
        Fantasy: ['The Hidden World Opens', 'The Long Road', 'The Price of Power'],
        Crime: ['The Noose Tightens', 'Loyalty and Betrayal', 'The Accounting'],
        'Coming-of-Age': ['The Last Summer', 'The Rupture', 'Outgrowing the Map'],
    };
    const shapes = genreShapes[g] || genreShapes.Drama;

    const structures = [
        {
            title: shapes[0],
            approach: 'Classic Escalation',
            act1: {
                setup: `We meet ${pName} operating within the familiar world of ${worldTitle}. Their life is organized around ${pFlaw}. The world feels stable; the costs of their flaw are not yet visible.`,
                inciting: `A specific event — connected to ${aName} or the stakes of ${pGoal} — shatters the stability. ${pName} is forced to choose: engage or retreat. They engage.`,
                plotPoint1: `${pName} crosses a threshold that makes retreat impossible. The ordinary world is behind them. The story's central conflict becomes direct and unavoidable.`,
            },
            act2: {
                risingConflict: `${pName} pursues their goal using the tools they know best — the same tools that embody their flaw. Initial progress is made, but resistance grows. ${sName} reflects back what ${pName} cannot yet see.`,
                midpoint: `A revelation or reversal reframes everything. What ${pName} thought they were fighting for is not what the fight is actually about. The theme — "${themeStmt}" — becomes visible to the audience if not yet to the character.`,
                complications: `${aName} tightens pressure. ${pName}'s flaw actively damages their progress. Allies become liabilities or are lost. Every step toward the goal costs something personal. ${pName} hits their lowest point.`,
            },
            act3: {
                climax: `The confrontation is not just external — ${pName} must also confront the internal truth their arc has been building toward. The choice they make here defines who they are. The theme is embodied, not stated.`,
                resolution: `The external conflict resolves — but we care because of what it reveals about ${pName}'s internal journey. The ending image answers the opening question: who is this person now? The answer reflects the cost and the growth.`,
            },
            beats: [
                { label: 'Opening Image', text: `${pName} in their element — fully operating within their flaw, unaware it is one. The image should be beautiful and slightly wrong.` },
                { label: 'Inciting Incident', text: `The event that makes the story's central conflict unavoidable. ${pName} steps into it or is stepped into.` },
                { label: 'Midpoint', text: `The revelation that reframes the story. ${pName} discovers the fight they're actually in — and it's more personal than the one they thought they were having.` },
                { label: 'Climax', text: `The moment of maximum pressure. External and internal conflict converge. ${pName} makes the choice the entire story has been building toward.` },
                { label: 'Ending Image', text: `The mirror of the opening — the same world, the same person, visibly changed. What we see answers what the story asked.` },
            ],
        },
        {
            title: shapes[1],
            approach: 'Compressed Pressure',
            act1: {
                setup: `The world of ${worldTitle} is already under tension when we arrive. ${pName} is managing something — holding things together through ${pFlaw}. The audience senses the structure won't hold but doesn't know why yet.`,
                inciting: `The pressure source becomes specific: not just ambient tension but a particular force — ${aName}, a deadline, a discovery — that makes the current strategy untenable. ${pName} must act.`,
                plotPoint1: `${pName} makes the first active move toward their goal (${pGoal}). This move sets the timer and establishes the stakes. The audience now knows what winning and losing look like.`,
            },
            act2: {
                risingConflict: `Every attempt ${pName} makes to resolve the situation complicates it. The world of ${worldTitle} doesn't cooperate. ${pName}'s methods — shaped by their flaw — make things worse in precise, character-specific ways.`,
                midpoint: `${pName} and ${aName} are in direct confrontation — not the final one, but the one that defines the terms of the final one. Both characters are fully revealed. The theme ("${themeStmt}") becomes the real question between them.`,
                complications: `The situation deteriorates past the point ${pName} planned for. ${sName} becomes the emotional anchor — or the casualty. ${pName} must decide what they're actually willing to sacrifice to win.`,
            },
            act3: {
                climax: `${pName} reaches the final confrontation having lost everything they used to rely on — including some version of their flaw. What remains is the core of who they are. The climax tests that core.`,
                resolution: `The resolution is proportional to the true stakes — not just external victory or defeat, but the clarity that follows the choice. We understand who ${pName} has become and what understanding that cost them.`,
            },
            beats: [
                { label: 'Opening Image', text: `The world under pressure — beautiful, fragile, already straining. ${pName} at the center of what is about to change.` },
                { label: 'Inciting Incident', text: `The specific event that names the pressure. The story's timer starts here.` },
                { label: 'Midpoint', text: `Direct confrontation — not the climax, but the scene that makes the climax inevitable. The theme stated between two people who embody opposite positions.` },
                { label: 'Climax', text: `The convergence of every thread. External fight and internal truth arrive simultaneously. The outcome depends on who ${pName} has decided to be.` },
                { label: 'Ending Image', text: `The aftermath. Quiet or loud, but definitive. The story has made its argument. The image seals it.` },
            ],
        },
        {
            title: shapes[2],
            approach: 'Thematic Architecture',
            act1: {
                setup: `We enter the world through a specific detail that embodies the theme: "${themeStmt}". ${pName} doesn't understand the detail yet. The setup establishes not just situation but the story's central question — in images, not words.`,
                inciting: `${pName} encounters the thing that will change them — not as a dramatic event but as a situation they choose to step into. Their choice reveals their flaw in action.`,
                plotPoint1: `The consequence of that first choice creates the story's central structure. ${pName} is now in a relationship — to a goal, a person, a truth — that will define the next two acts.`,
            },
            act2: {
                risingConflict: `Each scene deepens the theme through action, not statement. ${pName} and ${aName} don't just conflict externally — they represent opposing positions on the story's central question. Every complication is an argument.`,
                midpoint: `The story's thematic argument reaches its most explicit moment — not through dialogue necessarily, but through the specific image or event that contains the theme most completely. The audience feels the stakes for the first time.`,
                complications: `${pName} attempts to resolve the conflict through the logic of their flaw — and fails in a way that is both inevitable and personally specific. The failure is not random. It is a direct consequence of who they have been.`,
            },
            act3: {
                climax: `The climax is the story's final argument. Everything leads to this single moment in which the theme is either affirmed, complicated, or undermined — depending on what the story believes. ${pName} makes a choice that is simultaneously dramatic and thematically complete.`,
                resolution: `The story resolves not by answering all questions but by earning its final image. We don't need to be told what it means. The ending is the meaning.`,
            },
            beats: [
                { label: 'Opening Image', text: `A precise visual or situational argument — the theme in miniature. Nothing explained, everything implied.` },
                { label: 'Inciting Incident', text: `The choice that sets the thematic argument in motion. ${pName} doesn't know they're making a thematic choice; the audience understands it immediately.` },
                { label: 'Midpoint', text: `The most complete expression of the story's central argument. The image or scene that the entire film will be organized around.` },
                { label: 'Climax', text: `The final act of the thematic argument. ${pName}'s choice is also the story's position on its own question.` },
                { label: 'Ending Image', text: `The answer to the opening image. Same or transformed — the delta between them is the story.` },
            ],
        },
    ];

    return structures;
}

// ── Writers Room Discussion Engine ────────────────────────────
let _stRunning = false;
let _stTestedIndex = null;

function getStructureDiscussion(genre) {
    const g = genre || 'Drama';
    const prot = StoreBrain.characters.find(c => c.role === 'protagonist') || StoreBrain.characters[0];
    const pName = prot ? prot.name : 'the protagonist';
    const world = StoreBrain.selectedWorld;
    const worldTitle = world ? world.title : 'the world';
    const theme = StoreBrain.selectedTheme;
    const themeStmt = theme ? `"${theme.statement}"` : 'the theme';

    const discussions = {
        proposals: [
            { writer: 'architect', text: `Structure is argument. The three-act form isn't a convention — it's a logic. Act 1 establishes the world's law; Act 2 tests it to the breaking point; Act 3 delivers the verdict. For ${pName} in ${worldTitle}, I want a structure where every plot point is inevitable from what came before — like a theorem, not a recipe. The midpoint should be the structural reversal that makes the climax feel earned rather than arrived at.` },
            { writer: 'psychologist', text: `The structure I care about is the emotional one. The external three acts should mirror an internal journey: denial, confrontation, integration. Where is ${pName} psychologically when the story begins? What is the exact configuration of their wound? The inciting incident should hit that wound precisely — not accidentally. The midpoint is the moment they can no longer maintain the internal lie. The climax is the choice that comes from facing it.` },
            { writer: 'visionary', text: `I think about structure as rhythm — when to accelerate and when to breathe. The structure that will serve ${worldTitle} and ${themeStmt} is one that uses its genre's formal expectations to deliver something unpredictable within them. The audience should feel structurally safe — they know what an Act 2 crisis looks like — while being emotionally surprised by the specific shape of this one.` },
        ],
        critiques: [
            { writer: 'psychologist', text: `The Architect's theorem approach produces structures that are airtight and sometimes airless. Structure must be invisible to an audience that's emotionally engaged. If we can feel the joints, the character work isn't pulling its weight.` },
            { writer: 'visionary', text: `The Psychologist's emotional mapping is the right priority. My concern: emotional logic and structural logic must align — the midpoint that works psychologically also needs to work as a dramatic reversal. They should be the same moment, not two separate events trying to share a scene.` },
            { writer: 'architect', text: `Both right. The structural principle I'll hold: the midpoint must change the question. Not "will they succeed?" but a different, harder question the first half of the story didn't know to ask. That reframing is the mechanism of a great midpoint.` },
        ],
    };
    return discussions;
}

async function startStructureDiscussion() {
    if (_stRunning) return;
    const prompt = document.getElementById('st-prompt').value.trim();
    if (!prompt) return;

    _stRunning = true;
    document.getElementById('st-send-btn').disabled = true;
    document.getElementById('st-live-badge').style.display = 'inline';
    document.getElementById('st-status-dot').classList.add('active');
    document.getElementById('st-status-text').textContent = 'Writers are building structure…';

    const feed = document.getElementById('st-discussion-feed');
    feed.innerHTML = '';
    const disc = getStructureDiscussion(StoreBrain.genre);

    await addDivider(feed, 'Phase 1 — Structure Proposals');
    for (const p of disc.proposals) {
        const w = WRITERS[p.writer];
        await addThinking(feed, w); await wait(1300);
        removeThinking(feed);
        await addMessage(feed, w, p.text); await wait(900);
    }

    await wait(400);
    await addDivider(feed, 'Phase 2 — Critique & Synthesis');
    for (const c of disc.critiques) {
        const w = WRITERS[c.writer];
        await addThinking(feed, w); await wait(1200);
        removeThinking(feed);
        await addMessage(feed, w, c.text); await wait(900);
    }

    await wait(400);
    await addDivider(feed, 'Phase 3 — Three Structure Blueprints');
    const sys = { key: 'system', name: 'Room Summary', initials: '◈', role: 'Compiled Position', cls: 'writer-system' };
    await addThinking(feed, sys); await wait(1800);
    removeThinking(feed);
    await addMessage(feed, sys,
        `The room has produced three complete structural blueprints — each built from your characters, theme, and world. Every blueprint includes full Act 1/2/3 breakdowns and a five-beat Beat Sheet. Run the Structure Test before committing.`
    );

    await wait(600);
    renderStructureOptions(buildStructures(StoreBrain.genre));

    document.getElementById('st-live-badge').style.display = 'none';
    document.getElementById('st-input-area').style.display = 'none';
    document.getElementById('st-status-dot').classList.remove('active');
    document.getElementById('st-status-text').textContent = 'Test a structure — or select to proceed.';
    _stRunning = false;
}

// ── Render Structure Options ──────────────────────────────────
function renderStructureOptions(structures) {
    const list = document.getElementById('st-options-list');
    list.innerHTML = '';
    window._stOptions = structures;

    structures.forEach((s, i) => {
        const card = document.createElement('div');
        card.className = 'st-option-card';
        card.id = `st-opt-${i}`;
        card.style.animationDelay = `${i * 0.15}s`;

        const beatsHtml = s.beats.map(b =>
            `<div class="st-key-beat"><div class="st-key-beat-dot"></div><div class="st-key-beat-label">${b.label}</div><div class="st-key-beat-text">${b.text}</div></div>`
        ).join('');

        card.innerHTML = `
      <div class="st-card-header">
        <div class="st-card-title">${s.title}</div>
        <div class="st-card-approach">${s.approach}</div>
      </div>
      <div class="st-acts">
        <div class="st-act act-1">
          <div class="st-act-label">Act 1 — Setup</div>
          <div class="st-beats">
            <div class="st-beat"><div class="st-beat-key">Setup</div><div class="st-beat-value">${s.act1.setup}</div></div>
            <div class="st-beat"><div class="st-beat-key">Inciting Incident</div><div class="st-beat-value">${s.act1.inciting}</div></div>
            <div class="st-beat"><div class="st-beat-key">Plot Point 1</div><div class="st-beat-value">${s.act1.plotPoint1}</div></div>
          </div>
        </div>
        <div class="st-act act-2">
          <div class="st-act-label">Act 2 — Confrontation</div>
          <div class="st-beats">
            <div class="st-beat"><div class="st-beat-key">Rising Conflict</div><div class="st-beat-value">${s.act2.risingConflict}</div></div>
            <div class="st-beat"><div class="st-beat-key">Midpoint</div><div class="st-beat-value">${s.act2.midpoint}</div></div>
            <div class="st-beat"><div class="st-beat-key">Complications</div><div class="st-beat-value">${s.act2.complications}</div></div>
          </div>
        </div>
        <div class="st-act act-3">
          <div class="st-act-label">Act 3 — Resolution</div>
          <div class="st-beats">
            <div class="st-beat"><div class="st-beat-key">Climax</div><div class="st-beat-value">${s.act3.climax}</div></div>
            <div class="st-beat"><div class="st-beat-key">Resolution</div><div class="st-beat-value">${s.act3.resolution}</div></div>
          </div>
        </div>
      </div>
      <div class="st-beat-sheet">
        <div class="st-beat-sheet-title">Beat Sheet</div>
        <div class="st-beat-list">${beatsHtml}</div>
      </div>
      <div class="st-card-actions">
        <button class="st-test-btn" onclick="testStructure(${i})">Run Structure Test</button>
        <button class="st-select-btn" onclick="selectStructure(${i})">Select Structure</button>
      </div>`;
        list.appendChild(card);
    });
}

// ── Structure Testing Engine ──────────────────────────────────
function scoreStructure(s) {
    const act1Words = (s.act1.setup + s.act1.inciting + s.act1.plotPoint1).split(' ').length;
    const hasInciting = /forces|shatters|must|cannot|discover|chooses|commits/.test(s.act1.inciting.toLowerCase());
    const pacing = Math.min(10, 5 + (act1Words > 60 ? 2 : 1) + (hasInciting ? 2 : 0) + (s.beats.length === 5 ? 1 : 0));

    const act2Words = (s.act2.risingConflict + s.act2.midpoint + s.act2.complications).split(' ').length;
    const midpointHasReversal = /reframes|reveals|changes|shifts|discovers|realizes|forces/.test(s.act2.midpoint.toLowerCase());
    const escalation = Math.min(10, 5 + (act2Words > 80 ? 2 : 1) + (midpointHasReversal ? 2 : 0) + (s.act2.complications.includes('lowest') ? 1 : 0));

    const hasActFlow = s.act1.plotPoint1 && s.act2.midpoint && s.act3.climax;
    const climaxHasChoice = /choice|decides|confronts|choose|must/.test(s.act3.climax.toLowerCase());
    const actClarity = Math.min(10, 5 + (hasActFlow ? 2 : 0) + (climaxHasChoice ? 2 : 0) + (s.act3.resolution.length > 60 ? 1 : 0));

    const midpointHasTheme = StoreBrain.hasTheme()
        ? StoreBrain.selectedTheme.statement.toLowerCase().split(' ').filter(w => w.length > 4)
            .some(w => s.act2.midpoint.toLowerCase().includes(w))
        : true;
    const midpointStrength = Math.min(10, 5 + (midpointHasReversal ? 2 : 0) + (midpointHasTheme ? 2 : 0) + (s.act2.midpoint.length > 100 ? 1 : 0));

    const overall = Math.round((pacing + escalation + actClarity + midpointStrength) / 4);
    return {
        overall,
        criteria: [
            { name: 'Pacing', score: pacing },
            { name: 'Escalation', score: escalation },
            { name: 'Act Clarity', score: actClarity },
            { name: 'Midpoint Strength', score: midpointStrength },
        ],
        strengths: stStrengths(pacing, escalation, actClarity, midpointStrength),
        weaknesses: stWeaknesses(pacing, escalation, actClarity, midpointStrength),
    };
}

function stStrengths(p, e, a, m) {
    const out = [];
    if (p >= 8) out.push('Act 1 is efficiently constructed — establishes stakes and launches the story cleanly.');
    if (e >= 8) out.push('Act 2 escalates well — pressure builds consistently toward the climax.');
    if (a >= 8) out.push('Act transitions are clear and purposeful — the audience always knows where they are in the story.');
    if (m >= 8) out.push('The midpoint genuinely reframes the story — it changes the question, not just the situation.');
    if (!out.length) out.push('The structural foundation is solid with good bones to build from.');
    return out;
}

function stWeaknesses(p, e, a, m) {
    const out = [];
    if (p < 7) out.push('Pacing needs attention — ensure Act 1 launches the story by strengthening the inciting incident.');
    if (e < 7) out.push('Act 2 escalation could be steeper — each complication should cost more than the last.');
    if (a < 7) out.push('Act boundaries need clearer plot points — the audience should feel each transition.');
    if (m < 7) out.push('The midpoint needs to reframe the central question, not just raise the stakes externally.');
    if (!out.length) out.push('Minor refinements could sharpen the structural logic further.');
    return out;
}

function testStructure(index) {
    _stTestedIndex = index;
    const s = window._stOptions[index];
    document.querySelectorAll('.st-option-card').forEach((c, i) => c.classList.toggle('being-tested', i === index));

    const score = scoreStructure(s);
    document.getElementById('st-testing-empty').style.display = 'none';
    document.getElementById('st-testing-results').style.display = 'flex';
    document.getElementById('st-test-name').textContent = s.title;
    document.getElementById('st-test-meta').textContent = `${s.approach} · ${StoreBrain.genre}`;

    const circle = document.getElementById('st-score-circle');
    const circ = 150.8;
    document.getElementById('st-score-number').textContent = score.overall;
    let cls = 'poor', vt = 'Needs Work', vc = '#e05555';
    if (score.overall >= 8) { cls = 'excellent'; vt = 'Excellent'; vc = 'var(--gold)'; }
    else if (score.overall >= 6) { cls = 'good'; vt = 'Good — Refine'; vc = 'var(--visionary)'; }
    else if (score.overall >= 4) { cls = 'fair'; vt = 'Fair — Improve'; vc = '#e09955'; }
    circle.className = `score-fill ${cls}`;
    const ve = document.getElementById('st-score-verdict');
    ve.textContent = vt; ve.style.color = vc;
    setTimeout(() => { circle.style.strokeDashoffset = circ - (score.overall / 10) * circ; }, 50);

    const cl = document.getElementById('st-criteria-list');
    cl.innerHTML = '';
    score.criteria.forEach(c => {
        const bc = c.score >= 8 ? 'excellent' : c.score >= 6 ? 'good' : c.score >= 4 ? 'fair' : 'poor';
        const d = document.createElement('div');
        d.className = 'criteria-item';
        d.innerHTML = `<div class="criteria-header"><span class="criteria-name">${c.name}</span><span class="criteria-score">${c.score}/10</span></div><div class="criteria-bar"><div class="criteria-fill ${bc}" data-w="${c.score * 10}%"></div></div>`;
        cl.appendChild(d);
    });
    setTimeout(() => cl.querySelectorAll('.criteria-fill').forEach(b => { b.style.width = b.dataset.w; }), 100);

    const sw = document.getElementById('st-sw-section');
    sw.innerHTML = '';
    const sb = document.createElement('div'); sb.className = 'sw-block';
    sb.innerHTML = `<div class="sw-label strength">Strengths</div>` + score.strengths.map(t => `<div class="sw-item"><div class="sw-dot s"></div><span>${t}</span></div>`).join('');
    const wb = document.createElement('div'); wb.className = 'sw-block';
    wb.innerHTML = `<div class="sw-label weakness">Weaknesses</div>` + score.weaknesses.map(t => `<div class="sw-item"><div class="sw-dot w"></div><span>${t}</span></div>`).join('');
    sw.appendChild(sb); sw.appendChild(wb);

    const imp = document.getElementById('st-improvement-section');
    imp.style.display = score.overall < 7 ? 'flex' : 'none';
    if (score.overall < 7) {
        const impList = document.getElementById('st-improvement-list');
        impList.innerHTML = '';
        const sugg = [
            `Sharpen the inciting incident: it must hit ${StoreBrain.characters[0] ? StoreBrain.characters[0].name + '\'s' : 'the protagonist\'s'} specific wound directly — not just their situation.`,
            `Rewrite the midpoint as a question change, not a status change: what does the audience now understand that they didn't know to wonder about before?`,
            `Ensure the climax requires a genuine psychological choice — external action alone won't earn the resolution.`,
        ];
        sugg.forEach((sg, i) => {
            const c2 = document.createElement('div');
            c2.className = 'improvement-card'; c2.style.animationDelay = `${i * 0.1}s`;
            c2.innerHTML = `<div class="improvement-text">${sg}</div>`;
            impList.appendChild(c2);
        });
    }

    document.getElementById('st-testing-actions').style.display = 'flex';
    document.getElementById('st-status-text').textContent = score.overall < 7
        ? 'Structure Test complete — improvements suggested.'
        : 'Structure Test complete — ready to lock.';
}

function selectStructure(index) {
    _stTestedIndex = index;
    document.querySelectorAll('.st-option-card').forEach((c, i) => {
        c.classList.toggle('selected', i === index);
        c.classList.remove('being-tested');
    });
    if (document.getElementById('st-testing-results').style.display === 'none') testStructure(index);
    else document.getElementById('st-testing-actions').style.display = 'flex';
    document.getElementById('st-status-text').textContent = 'Structure selected — lock to continue.';
}

function lockStructureAndContinue() {
    if (_stTestedIndex === null) return;
    const s = window._stOptions[_stTestedIndex];
    if (!s) return;
    StoreBrain.lockStructure(s);
    renderStorySummary();
    syncBrainUI();
    document.getElementById('st-status-text').textContent = `"${s.title}" locked in Story Brain.`;
    document.getElementById('st-status-dot').classList.add('active');
    const actionsDiv = document.getElementById('st-testing-actions');
    actionsDiv.innerHTML = `<button class="proceed-btn" onclick="goToNextStageFromStructure()">Proceed to Step 7 →</button>`;
}

function goToNextStageFromStructure() {
    alert(`Story Brain Updated.\n\nStructure: "${StoreBrain.selectedStructure.title}"\n\nStep 7 (Scene Outline) coming soon!`);
}

// ── renderStorySummary: Structure Extension ───────────────────
const _origRenderSummaryStr = renderStorySummary;
function renderStorySummary() {
    _origRenderSummaryStr();
    if (!StoreBrain.hasStructure()) return;
    const filled = document.getElementById('summary-filled');
    if (!filled) return;
    let row = document.getElementById('summary-structure-row');
    if (!row) {
        row = document.createElement('div');
        row.id = 'summary-structure-row'; row.className = 'summary-row';
        row.innerHTML = `<div class="summary-label">STRUCTURE</div><div id="summary-structure-val" class="summary-structure-chip"></div>`;
        const dec = document.getElementById('summary-decisions');
        if (dec) filled.insertBefore(row, dec); else filled.appendChild(row);
    }
    document.getElementById('summary-structure-val').innerHTML =
        `<strong>${StoreBrain.selectedStructure.title}</strong> · ${StoreBrain.selectedStructure.approach}`;
}

// Enter key wiring for structure prompt
document.addEventListener('DOMContentLoaded', () => {
    const stPrompt = document.getElementById('st-prompt');
    if (stPrompt) stPrompt.addEventListener('keydown', e => { if (e.key === 'Enter') startStructureDiscussion(); });
});

// ═══════════════════════════════════════════════════════════════
// STEP 6.5 — TREATMENT STAGE ENGINE
// ═══════════════════════════════════════════════════════════════

// ── StoreBrain: Treatment Extension ──────────────────────────
StoreBrain.selectedTreatment = null;
StoreBrain.lockTreatment = function (t) {
    this.selectedTreatment = { title: t.title, voice: t.voice, beginning: t.beginning, middle: t.middle, end: t.end };
    this.saveDecision('treatment_selected', { title: t.title });
    return this;
};
StoreBrain.hasTreatment = function () { return !!this.selectedTreatment; };

// ── Navigation ────────────────────────────────────────────────
function goToTreatmentStage() {
    const idea = StoreBrain.selectedIdea;
    document.getElementById('tr-project-name').textContent = StoreBrain.projectTitle;
    document.getElementById('tr-badge').textContent =
        `${StoreBrain.projectType === 'short' ? 'Short Film' : 'Feature'} · ${StoreBrain.genre}`;
    document.getElementById('tr-brain-text').textContent = `Brain — "${idea ? idea.title : ''}"`;
    const struct = StoreBrain.selectedStructure;
    document.getElementById('tr-structure-text').textContent =
        struct ? `${struct.title} · ${struct.approach}` : '—';

    document.getElementById('tr-discussion-feed').innerHTML =
        `<div class="discussion-empty"><div class="empty-icon">✦</div><p>Structure locked.<br/>Ask the writers to write the treatment.</p></div>`;
    document.getElementById('tr-options-list').innerHTML =
        `<div class="options-empty"><div class="empty-icon">◎</div><p>Treatment options<br/>will appear here.</p></div>`;
    document.getElementById('tr-live-badge').style.display = 'none';
    document.getElementById('tr-input-area').style.display = 'flex';
    document.getElementById('tr-send-btn').disabled = false;
    document.getElementById('tr-prompt').value = '';
    document.getElementById('tr-testing-empty').style.display = 'flex';
    document.getElementById('tr-testing-results').style.display = 'none';
    document.getElementById('tr-status-dot').classList.remove('active');
    document.getElementById('tr-status-text').textContent = 'Ready — write the treatment.';
    showScreen('screen-treatment');
    window._trRunning = false;
    window._trTestedIndex = null;
}

function goToStructureStageFromTreatment() { showScreen('screen-structure'); }

// Wire Structure proceed to Treatment
function goToNextStageFromStructure() {
    if (!StoreBrain.hasStructure()) {
        document.getElementById('st-status-text').textContent = 'Lock a structure first.';
        return;
    }
    goToTreatmentStage();
}

// ── Dynamic Treatment Generator ───────────────────────────────
function buildTreatments() {
    const chars = StoreBrain.characters;
    const prot = chars.find(c => c.role === 'protagonist') || chars[0] || { name: 'the protagonist', externalGoal: 'their goal', internalConflict: 'their conflict', flaw: 'their flaw', arc: 'their arc' };
    const ant = chars.find(c => c.role === 'antagonist') || { name: 'the antagonist' };
    const sup = chars.find(c => c.role === 'supporting') || { name: 'the supporting character' };
    const theme = StoreBrain.selectedTheme || { statement: 'the story\'s theme' };
    const world = StoreBrain.selectedWorld || { title: 'the world', setting: 'the setting', tone: 'the tone', atmosphere: 'the atmosphere' };
    const struct = StoreBrain.selectedStructure || { title: 'the structure' };
    const logline = StoreBrain.selectedLogline || { text: '' };
    const genre = StoreBrain.genre || 'Drama';

    const pN = prot.name, aN = ant.name, sN = sup.name;
    const pGoal = prot.externalGoal || 'their goal';
    const pConflict = prot.internalConflict || 'their internal conflict';
    const pFlaw = prot.flaw || 'their flaw';
    const pArc = prot.arc || 'their arc';
    const themeStmt = theme.statement;
    const worldTitle = world.title;
    const worldTone = world.tone || 'restrained';
    const worldAtm = world.atmosphere || 'charged';
    const structTitle = struct.title;

    return [
        {
            title: 'The Immersive Voice',
            voice: 'Close Third-Person · Present Tense',
            beginning: `We open inside ${worldTitle}. The tone is ${worldTone}. ${pN} is doing something ordinary — something that, if we look closely, contains everything about who they are and what they're protecting. ${pN} wants ${pGoal}. What they need, though they don't know it yet, is something the story will take the entire length of its running time to name.\n\nThe world around ${pN} is coherent — it has its own logic, its own routines, its own way of making ${pN}'s flaw feel like strength. Then something specific happens: an event, an encounter, a document, a door. It is not dramatic. It simply makes retreat impossible. The story has begun.`,
            middle: `${pN} moves through ${worldTitle} with a purpose that looks clear from the outside and is already beginning to crack from within. The complication is not external — or not only external. ${aN} is present: not as a villain, but as someone whose logic is as coherent as ${pN}'s own, and whose presence makes ${pN}'s flaw visible in a way it has never been before.\n\n${sN} watches. Knows more than they say. The midpoint arrives not as an explosion but as a realization: the fight ${pN} has been having is not the fight they thought they were having. The theme — that ${themeStmt} — becomes the real question underneath the plot question. From here, the story moves toward a confrontation that both characters have been building toward without admitting it. The complications are not obstacles. They are the story's argument, made concrete.`,
            end: `The final confrontation arrives in ${worldTitle}, in whatever form the story has earned. ${pN} must make a choice — not a strategic choice, not a clever maneuver, but the choice that defines who they actually are when the architecture of their flaw has been fully dismantled.\n\nThe ending is not optimistic or pessimistic. It is honest. The theme — ${themeStmt} — is not resolved, because propositions of this kind don't resolve; they clarify. We leave ${pN} in a moment that tells us: this is who they are now. The distance between that person and the one we met in the opening is the story. The closing image holds everything.`,
        },
        {
            title: 'The Architectural Voice',
            voice: 'Classic Third-Person · Past Tense',
            beginning: `The story opens in ${worldTitle}: ${world.setting}. The atmosphere is ${worldAtm}. We meet ${pN} — a person organized around a specific flaw: ${pFlaw}. The flaw is invisible to them because it has always looked like competence, or loyalty, or survival. The world cooperates with the flaw because the world, in the opening, is the flaw's natural habitat.\n\nThe inciting incident arrives with the economy of a good first sentence: it says one thing and means another. What it says is that ${pN}'s situation has changed. What it means is that ${pN} will have to change too, or lose the thing they've been protecting all along. ${pN} commits to the external goal: ${pGoal}. The first act closes with a door that cannot be re-opened.`,
            middle: `${pN} pursues their goal inside a world that resists them in precise, character-specific ways. ${aN} is the primary source of pressure — not because they are evil, but because they are the embodiment of the world's logic, the thing that the flaw produces if it goes unchecked. The conflict escalates in the structure of ${structTitle}: each complication is a direct consequence of the previous choice, and each choice reveals a little more of what ${pN} has been protecting.\n\n${sN} functions as an emotional witness — the character who sees what ${pN} cannot because they are inside it. The midpoint delivers a specific reversal: what ${pN} thought they were fighting for turns out to be the wrong thing, or the thing that was hiding the right thing. From here, the story's second half is: can ${pN} afford to want the right thing?`,
            end: `The climax is the story's final argument. ${pN} arrives at it having surrendered every resource their flaw provided them — including, specifically, the comfort of not knowing. The confrontation with ${aN} is also a confrontation with the version of ${pN} that might have become ${aN} with different choices or different luck.\n\nThe resolution honors both the external outcome and the internal one. The theme — that ${themeStmt} — is not spoken, but it is present in everything: in the final image, in what ${pN} chooses not to say, in the specific quality of the light in ${worldTitle} when the story ends. The distance between who ${pN} was and who they are is the measure of the story's meaning.`,
        },
        {
            title: 'The Impressionistic Voice',
            voice: 'Fragmented Third · Sensory-First',
            beginning: `${worldTitle}. ${worldAtm} — but specific, held. We enter through a detail: something seen, something smelled, something heard that belongs only to this world and no other. And in the middle of it: ${pN}.\n\n${pN} is doing something that looks ordinary. It is not ordinary. It is a performance — not for anyone watching, but for themselves. The performance is called ${pFlaw}, and it is so good that ${pN} has forgotten it is a performance. Then the inciting incident arrives: quiet, precise, and total. A thing has happened that means ${pN} must now do something. What they must do is ${pGoal}. Why they must do it — that is the story.`,
            middle: `Time moves inside ${worldTitle} with the specific quality of time under pressure: some moments expand; others are gone before they begin. ${pN} is in motion. ${aN} is in motion. They move toward each other with the logic of two weather systems. ${sN} is the still point.\n\nThe midpoint arrives as a shift in everything — not a revelation so much as a recontextualization. The thing ${pN} has been looking at resolves into a different shape. They are now in the story they were actually in all along. The complications that follow are not plot problems. They are the story's pressure on the question it has been asking since the first image: does ${themeStmt}? The answer is building. It will arrive in the form of a choice.`,
            end: `The ending approaches as a narrowing — not a ramp to a crescendo, but a room that has been getting smaller for the entire length of the film, until there is only the essential. ${pN} and what they have to decide.\n\nThe decision is made. The world of ${worldTitle} receives it in silence. The closing image is the opening image, seen differently — because we are different now, having traveled the distance between. What the theme said at the beginning — ${themeStmt} — lands now not as a proposition but as an experience. We have been inside it. We leave it inside us.`,
        },
    ];
}

// ── Discussion Engine ─────────────────────────────────────────
function getTreatmentDiscussion() {
    const prot = StoreBrain.characters.find(c => c.role === 'protagonist') || StoreBrain.characters[0];
    const pName = prot ? prot.name : 'the protagonist';
    const theme = StoreBrain.selectedTheme;
    const themeStmt = theme ? `"${theme.statement}"` : 'the theme';
    const world = StoreBrain.selectedWorld;
    const worldTitle = world ? world.title : 'the world';

    return {
        proposals: [
            { writer: 'architect', text: `A treatment is not a summary. It is the film written in a different register — present in all the ways the film will be present, compressed in the ways a script will expand. For ${pName} in ${worldTitle}, I want a treatment that gives each act its own voice quality. Act 1 is establishment — lean, clean, world-making. Act 2 is pressure — dense, twisting, costly. Act 3 is resolution — spare, precise, earned. The treatment should be readable in one sitting and feel like the film did.` },
            { writer: 'psychologist', text: `The emotional logic of a treatment must be as rigorous as its plot logic. Every sentence in the treatment should do dual work: advancing the external story and deepening the emotional portrait of ${pName}. I want the theme — ${themeStmt} — to be invisible in the treatment the way it should be invisible in the film: present in every scene, never stated. The reader should feel the theme accumulating before they can name it.` },
            { writer: 'visionary', text: `I think about the treatment as a tone document as much as a story document. It should create the experience of reading something that already knows what kind of film it is. The prose style should match the film's style — restrained where the film is restrained, dense where the film is dense. The treatment of ${pName}'s story in ${worldTitle} should feel like the opening act of the film itself, just in a different medium.` },
        ],
        critiques: [
            { writer: 'psychologist', text: `The structural approach risks producing a treatment that is informationally complete but emotionally inert. A treatment should make someone want to be in the room with these characters. That desire comes from voice, not from clarity.` },
            { writer: 'visionary', text: `The Psychologist is right about voice. My concern with the tone-first approach: it can produce something beautiful that isn't a film yet — it's more prose poem than treatment. The film needs to be traceable inside it. Both things must be true.` },
            { writer: 'architect', text: `The resolution: a treatment is a complete object that contains the film without being the film. The best treatments I've read are ones where every sentence is making a choice — about what to say, what to withhold, and how to say it so the reader is already watching.` },
        ],
    };
}

let _trRunning = false;
let _trTestedIndex = null;

async function startTreatmentDiscussion() {
    if (_trRunning) return;
    const prompt = document.getElementById('tr-prompt').value.trim();
    if (!prompt) return;

    _trRunning = true;
    document.getElementById('tr-send-btn').disabled = true;
    document.getElementById('tr-live-badge').style.display = 'inline';
    document.getElementById('tr-status-dot').classList.add('active');
    document.getElementById('tr-status-text').textContent = 'Writers are drafting the treatment…';

    const feed = document.getElementById('tr-discussion-feed');
    feed.innerHTML = '';
    const disc = getTreatmentDiscussion();

    await addDivider(feed, 'Phase 1 — Treatment Approaches');
    for (const p of disc.proposals) {
        const w = WRITERS[p.writer];
        await addThinking(feed, w); await wait(1300);
        removeThinking(feed);
        await addMessage(feed, w, p.text); await wait(900);
    }

    await wait(400);
    await addDivider(feed, 'Phase 2 — Critique & Synthesis');
    for (const c of disc.critiques) {
        const w = WRITERS[c.writer];
        await addThinking(feed, w); await wait(1100);
        removeThinking(feed);
        await addMessage(feed, w, c.text); await wait(800);
    }

    await wait(400);
    await addDivider(feed, 'Phase 3 — Three Treatment Drafts');
    const sys = { key: 'system', name: 'Room Summary', initials: '◈', role: 'Compiled Position', cls: 'writer-system' };
    await addThinking(feed, sys); await wait(2000);
    removeThinking(feed);
    await addMessage(feed, sys,
        `The room has produced three treatment drafts — each in a distinct narrative voice, each built from your locked structure, characters, theme, and world. Every treatment is divided into Beginning, Middle, and End as continuous narrative prose. Run the Narrative Test before committing.`
    );

    await wait(600);
    renderTreatmentOptions(buildTreatments());

    document.getElementById('tr-live-badge').style.display = 'none';
    document.getElementById('tr-input-area').style.display = 'none';
    document.getElementById('tr-status-dot').classList.remove('active');
    document.getElementById('tr-status-text').textContent = 'Test a treatment — or select to lock.';
    _trRunning = false;
}

// ── Render Treatment Options ──────────────────────────────────
function renderTreatmentOptions(treatments) {
    const list = document.getElementById('tr-options-list');
    list.innerHTML = '';
    window._trOptions = treatments;

    treatments.forEach((t, i) => {
        const card = document.createElement('div');
        card.className = 'tr-option-card';
        card.id = `tr-opt-${i}`;
        card.style.animationDelay = `${i * 0.15}s`;

        const fmtProse = txt => txt.replace(/\n\n/g, '</p><p>').replace(/^/, '<p>').replace(/$/, '</p>');

        card.innerHTML = `
      <div class="tr-card-header">
        <div class="tr-card-title">${t.title}</div>
        <div class="tr-card-voice">${t.voice}</div>
      </div>
      <div class="tr-narrative">
        <div class="tr-section">
          <div class="tr-section-label beginning">Beginning</div>
          <div class="tr-section-prose">${fmtProse(t.beginning)}</div>
        </div>
        <div class="tr-section">
          <div class="tr-section-label middle">Middle</div>
          <div class="tr-section-prose">${fmtProse(t.middle)}</div>
        </div>
        <div class="tr-section">
          <div class="tr-section-label end">End</div>
          <div class="tr-section-prose">${fmtProse(t.end)}</div>
        </div>
      </div>
      <div class="tr-card-actions">
        <button class="tr-test-btn" onclick="testTreatment(${i})">Run Narrative Test</button>
        <button class="tr-select-btn" onclick="selectTreatment(${i})">Select Treatment</button>
      </div>`;
        list.appendChild(card);
    });
}

// ── Treatment Testing Engine ──────────────────────────────────
function scoreTreatment(t) {
    const fullText = (t.beginning + ' ' + t.middle + ' ' + t.end).toLowerCase();
    const words = fullText.split(/\s+/).length;

    // Narrative Flow — does it read as a continuous story?
    const hasTransitions = /then|from here|the story|arrives|follows|moves/.test(fullText);
    const hasCharRef = StoreBrain.characters.some(c => fullText.includes(c.name.toLowerCase().split(' ')[0]));
    const flow = Math.min(10, 5 + (hasTransitions ? 2 : 0) + (hasCharRef ? 2 : 0) + (words > 300 ? 1 : 0));

    // Emotional Clarity — does it convey internal journey?
    const emotionWords = ['feels', 'knows', 'realizes', 'cannot', 'refuses', 'confronts', 'discovers', 'chooses', 'must'];
    const emotionHits = emotionWords.filter(w => fullText.includes(w)).length;
    const emotionalClarity = Math.min(10, 5 + Math.min(4, emotionHits) + (t.middle.length > 200 ? 1 : 0));

    // Pacing — are all three sections present and balanced?
    const begWords = t.beginning.split(/\s+/).length;
    const midWords = t.middle.split(/\s+/).length;
    const endWords = t.end.split(/\s+/).length;
    const midIsLongest = midWords >= begWords && midWords >= endWords;
    const allPresent = begWords > 30 && midWords > 50 && endWords > 30;
    const pacing = Math.min(10, 5 + (allPresent ? 2 : 0) + (midIsLongest ? 2 : 0) + (Math.abs(begWords - endWords) < 100 ? 1 : 0));

    // Coherence — does it reference theme and world?
    const themeRef = StoreBrain.hasTheme()
        ? StoreBrain.selectedTheme.statement.toLowerCase().split(' ').filter(w => w.length > 5).some(w => fullText.includes(w))
        : true;
    const worldRef = StoreBrain.hasWorld()
        ? fullText.includes(StoreBrain.selectedWorld.title.toLowerCase().split(' ')[0])
        : true;
    const coherence = Math.min(10, 6 + (themeRef ? 2 : 0) + (worldRef ? 2 : 0));

    const overall = Math.round((flow + emotionalClarity + pacing + coherence) / 4);
    return {
        overall,
        criteria: [
            { name: 'Narrative Flow', score: flow },
            { name: 'Emotional Clarity', score: emotionalClarity },
            { name: 'Pacing', score: pacing },
            { name: 'Coherence', score: coherence },
        ],
        strengths: trStrengths(flow, emotionalClarity, pacing, coherence),
        weaknesses: trWeaknesses(flow, emotionalClarity, pacing, coherence),
    };
}

function trStrengths(f, e, p, c) {
    const out = [];
    if (f >= 8) out.push('Narrative flows continuously — the reader moves through the story without friction.');
    if (e >= 8) out.push('Emotional journey is clear — the internal arc is as legible as the external plot.');
    if (p >= 8) out.push('Pacing is well-calibrated — Act 2 carries appropriate weight relative to Acts 1 and 3.');
    if (c >= 8) out.push('Treatment is coherent with locked theme and world — nothing contradicts established decisions.');
    if (!out.length) out.push('The treatment has a solid narrative foundation.');
    return out;
}

function trWeaknesses(f, e, p, c) {
    const out = [];
    if (f < 7) out.push('Narrative flow needs strengthening — use transitional language to carry the reader through sections.');
    if (e < 7) out.push('Internal character journey needs more presence — what is the protagonist feeling, not just doing?');
    if (p < 7) out.push('Pacing is imbalanced — the Middle section should be the longest and most pressured.');
    if (c < 7) out.push('Treatment should explicitly reference the locked theme and world more directly.');
    if (!out.length) out.push('Minor refinements could sharpen the narrative precision.');
    return out;
}

function testTreatment(index) {
    _trTestedIndex = index;
    const t = window._trOptions[index];
    document.querySelectorAll('.tr-option-card').forEach((c, i) => c.classList.toggle('being-tested', i === index));

    const score = scoreTreatment(t);
    document.getElementById('tr-testing-empty').style.display = 'none';
    document.getElementById('tr-testing-results').style.display = 'flex';
    document.getElementById('tr-test-name').textContent = t.title;
    document.getElementById('tr-test-meta').textContent = `${t.voice} · ${StoreBrain.genre}`;

    const circle = document.getElementById('tr-score-circle');
    const circ = 150.8;
    document.getElementById('tr-score-number').textContent = score.overall;
    let cls = 'poor', vt = 'Needs Work', vc = '#e05555';
    if (score.overall >= 8) { cls = 'excellent'; vt = 'Excellent'; vc = 'var(--gold)'; }
    else if (score.overall >= 6) { cls = 'good'; vt = 'Good — Refine'; vc = 'var(--visionary)'; }
    else if (score.overall >= 4) { cls = 'fair'; vt = 'Fair — Improve'; vc = '#e09955'; }
    circle.className = `score-fill ${cls}`;
    const ve = document.getElementById('tr-score-verdict');
    ve.textContent = vt; ve.style.color = vc;
    setTimeout(() => { circle.style.strokeDashoffset = circ - (score.overall / 10) * circ; }, 50);

    const cl = document.getElementById('tr-criteria-list');
    cl.innerHTML = '';
    score.criteria.forEach(c => {
        const bc = c.score >= 8 ? 'excellent' : c.score >= 6 ? 'good' : c.score >= 4 ? 'fair' : 'poor';
        const d = document.createElement('div');
        d.className = 'criteria-item';
        d.innerHTML = `<div class="criteria-header"><span class="criteria-name">${c.name}</span><span class="criteria-score">${c.score}/10</span></div><div class="criteria-bar"><div class="criteria-fill ${bc}" data-w="${c.score * 10}%"></div></div>`;
        cl.appendChild(d);
    });
    setTimeout(() => cl.querySelectorAll('.criteria-fill').forEach(b => { b.style.width = b.dataset.w; }), 100);

    const sw = document.getElementById('tr-sw-section');
    sw.innerHTML = '';
    const sb = document.createElement('div'); sb.className = 'sw-block';
    sb.innerHTML = `<div class="sw-label strength">Strengths</div>` + score.strengths.map(txt => `<div class="sw-item"><div class="sw-dot s"></div><span>${txt}</span></div>`).join('');
    const wb = document.createElement('div'); wb.className = 'sw-block';
    wb.innerHTML = `<div class="sw-label weakness">Weaknesses</div>` + score.weaknesses.map(txt => `<div class="sw-item"><div class="sw-dot w"></div><span>${txt}</span></div>`).join('');
    sw.appendChild(sb); sw.appendChild(wb);

    const imp = document.getElementById('tr-improvement-section');
    imp.style.display = score.overall < 7 ? 'flex' : 'none';
    if (score.overall < 7) {
        const impList = document.getElementById('tr-improvement-list');
        impList.innerHTML = '';
        const sugg = [
            `In the Middle section, add a sentence that names the emotional cost of each complication — not the plot cost.`,
            `Reference the theme (${StoreBrain.hasTheme() ? '"' + StoreBrain.selectedTheme.statement.substring(0, 40) + '…"' : 'the theme'}) implicitly in the closing paragraph of the End section.`,
            `Ensure the protagonist is named in every section and that their emotional state is visible alongside their actions.`,
        ];
        sugg.forEach((sg, i) => {
            const c2 = document.createElement('div');
            c2.className = 'improvement-card'; c2.style.animationDelay = `${i * 0.1}s`;
            c2.innerHTML = `<div class="improvement-text">${sg}</div>`;
            impList.appendChild(c2);
        });
    }

    document.getElementById('tr-testing-actions').style.display = 'flex';
    document.getElementById('tr-status-text').textContent = score.overall < 7
        ? 'Narrative Test complete — improvements suggested.'
        : 'Narrative Test complete — ready to lock treatment.';
}

function selectTreatment(index) {
    _trTestedIndex = index;
    document.querySelectorAll('.tr-option-card').forEach((c, i) => {
        c.classList.toggle('selected', i === index);
        c.classList.remove('being-tested');
    });
    if (document.getElementById('tr-testing-results').style.display === 'none') testTreatment(index);
    else document.getElementById('tr-testing-actions').style.display = 'flex';
    document.getElementById('tr-status-text').textContent = 'Treatment selected — lock to continue.';
}

function lockTreatmentAndContinue() {
    if (_trTestedIndex === null) return;
    const t = window._trOptions[_trTestedIndex];
    if (!t) return;
    StoreBrain.lockTreatment(t);
    renderStorySummary();
    syncBrainUI();
    document.getElementById('tr-status-text').textContent = `"${t.title}" locked in Story Brain.`;
    document.getElementById('tr-status-dot').classList.add('active');
    const actionsDiv = document.getElementById('tr-testing-actions');
    actionsDiv.innerHTML = `<button class="proceed-btn" onclick="goToNextStageFromTreatment()">Proceed to Step 7 →</button>`;
}

function goToNextStageFromTreatment() {
    const t = StoreBrain.selectedTreatment;
    if (!t) return;
    alert(`Story Brain Updated.\n\nTreatment: "${t.title}"\nVoice: ${t.voice}\n\nStep 7 (Scene Outline / Production Notes) coming soon!`);
}

// ── renderStorySummary: Treatment Extension ───────────────────
const _origRenderSummaryTr = renderStorySummary;
function renderStorySummary() {
    _origRenderSummaryTr();
    if (!StoreBrain.hasTreatment()) return;
    const filled = document.getElementById('summary-filled');
    if (!filled) return;
    let row = document.getElementById('summary-treatment-row');
    if (!row) {
        row = document.createElement('div');
        row.id = 'summary-treatment-row'; row.className = 'summary-row';
        row.innerHTML = `<div class="summary-label">TREATMENT</div><div class="summary-treatment-block"><div class="summary-treatment-label-sm" id="summary-treatment-title"></div><div class="summary-treatment-prose" id="summary-treatment-prose"></div></div>`;
        const dec = document.getElementById('summary-decisions');
        if (dec) filled.insertBefore(row, dec); else filled.appendChild(row);
    }
    const tr = StoreBrain.selectedTreatment;
    document.getElementById('summary-treatment-title').textContent = `${tr.title} · ${tr.voice}`;
    const snippet = tr.beginning.split(' ').slice(0, 20).join(' ') + '…';
    document.getElementById('summary-treatment-prose').textContent = snippet;
}

// Enter key wiring
document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('tr-prompt');
    if (el) el.addEventListener('keydown', e => { if (e.key === 'Enter') startTreatmentDiscussion(); });
});

// ═══════════════════════════════════════════════════════════════
// STEP 7 — SCENE CARDS ENGINE
// ═══════════════════════════════════════════════════════════════

// ── StoreBrain: Scene Extensions ─────────────────────────────
StoreBrain.scenes = [];

// [Wave 1 — sceneMap]
// Per-scene metadata used by pacingProfile and Stage 6.5/8.5.
// Structure: { [sceneIdx]: SceneMapEntry }
// SceneMapEntry: { anchor, isStructureAnchor, pacingWeight, tensionScore, restBeat }
StoreBrain.sceneMap = {};

// [Wave 1 / Phase E — pacingProfile]
// Skeleton extended in Phase E (Wave 3) with Stage 8.5 fields.
// tensionCurve is the primary output of Stage 8.5.
// Until Stage 8.5 is approved, tensionCurve is null and
// generateSceneScript() falls back to 'standard' promptModifier.
StoreBrain.pacingProfile = {
    // ─ Wave 1 fields (set by lockScenes / lockSceneBlueprint) ─
    rhythm:            'balanced',  // 'urgent' | 'balanced' | 'contemplative'

    // ─ Phase E fields (set by approvePacingCurve() in Phase I) ─
    tensionCurve:      null,        // null until Stage 8.5 approved.
                                    // Array of TensionCurveEntry per scene.
    variationScore:    0,           // 0.0–1.0 — std-deviation score (auto-computed).
    restBeats:         [],          // [sceneIdx] — scenes explicitly marked as rest beats.
    peakScenes:        [],          // [sceneIdx] — scenes at tensionScore ≥ 9.
    pacingApprovedAt:  null,        // timestamp — set on approval.

    // ─ Legacy Wave 1 fields (kept for backwards compat) ─
    pacingScore:       null,        // 0–100 — reserved for Wave 4 Scoring.
    dominantAct:       null,        // 1|2|3 — reserved for Wave 4 Scoring.
};

StoreBrain.lockScenes = function (scenes) {
    this.scenes = scenes.map(s => ({ ...s }));
    this.saveDecision('scenes_approved', { count: scenes.length });

    // [Wave 1] Build sceneMap from approved scenes
    this._buildSceneMap(scenes);

    return this;
};
StoreBrain.hasScenes = function () { return this.scenes.length > 0; };

// ═══════════════════════════════════════════════════════════════
// STEP 6.5 PHASE A — SCENE BLUEPRINT FOUNDATION
// (Wave 2, Phase A — no UI, no navigation, no regression)
// ═══════════════════════════════════════════════════════════════

// [Phase A] sceneBlueprint: set to null until user approves Stage 6.5.
// When null, buildScenes() falls through to legacy 10-scene behavior.
// When populated, buildScenes() uses it as the authoritative template.
StoreBrain.sceneBlueprint = null;

// [Phase A] Lock the approved scene map plan.
// Called by approveSceneMap() in Phase D.
StoreBrain.lockSceneBlueprint = function (blueprint) {
    this.sceneBlueprint = {
        totalScenes:     blueprint.totalScenes     || 10,
        actDistribution: blueprint.actDistribution || [3, 5, 2],
        anchorSlots:     blueprint.anchorSlots     || [],
        rhythm:          blueprint.rhythm          || 'balanced',
        approvedAt:      Date.now(),
    };
    // Sync rhythm into pacingProfile
    this.pacingProfile.rhythm = this.sceneBlueprint.rhythm;
    this.saveDecision('scene_blueprint_approved', {
        totalScenes: this.sceneBlueprint.totalScenes,
        rhythm:      this.sceneBlueprint.rhythm,
    });
    return this;
};
StoreBrain.hasSceneBlueprint = function () { return !!this.sceneBlueprint; };

// ═══════════════════════════════════════════════════════════════
// STEP 8.5 PHASE E — PACING ENGINE FOUNDATION
// (Wave 3, Phase E — no UI, no navigation, no generateSceneScript change)
// ═══════════════════════════════════════════════════════════════

// [Phase E] Lock an approved pacing curve into StoreBrain.
// Called by approvePacingCurve() in Phase I.
// curve: array of TensionCurveEntry (one per scene).
StoreBrain.lockPacingCurve = function (curve) {
    if (!Array.isArray(curve) || curve.length === 0) {
        console.warn('[Phase E] lockPacingCurve: invalid curve — not persisted.');
        return this;
    }

    this.pacingProfile.tensionCurve    = curve;
    this.pacingProfile.variationScore  = _computeVariationScore(curve);
    this.pacingProfile.restBeats       = curve.filter(e => e.isRestBeat).map(e => e.sceneIndex);
    this.pacingProfile.peakScenes      = curve.filter(e => e.tensionScore >= 9).map(e => e.sceneIndex);
    this.pacingProfile.pacingApprovedAt = Date.now();

    this.saveDecision('pacing_approved', {
        totalScenes:    curve.length,
        variationScore: this.pacingProfile.variationScore,
        rhythm:         this.pacingProfile.rhythm,
        peakCount:      this.pacingProfile.peakScenes.length,
        restCount:      this.pacingProfile.restBeats.length,
    });
    return this;
};

// [Phase E] Returns true when an approved pacing curve is committed.
// Used by generateSceneScript() guard in Phase I.
StoreBrain.hasPacingCurve = function () {
    return Array.isArray(this.pacingProfile.tensionCurve) &&
           this.pacingProfile.tensionCurve.length > 0;
};

// [Phase A] Derive a scene plan from the current sceneMap seed.
// Used by Stage 6.5 UI (Phase C) to pre-populate the timeline.
// Does NOT write to StoreBrain — returns a plan object for the UI.
StoreBrain.buildSceneMapPlan = function () {
    const bp = this.sceneBlueprint;
    const map = this.sceneMap;
    const totalScenes = bp ? bp.totalScenes : Object.keys(map).length || 10;

    // Determine act distribution
    let dist;
    if (bp && bp.actDistribution) {
        dist = bp.actDistribution;
    } else {
        // Default distribution based on totalScenes
        const distTable = { 8: [2,4,2], 10: [3,5,2], 12: [3,6,3], 14: [4,7,3] };
        dist = distTable[totalScenes] || [3, 5, 2];
    }

    const anchors = this.structureAnchors;
    const chars   = this.characters;
    const world   = this.selectedWorld || { title: '' };
    const genre   = this.genre || 'Drama';

    // Compute which slot carries which anchor using the design-doc algorithm
    const [act1Count, act2Count, act3Count] = dist;
    const incitingSlot  = act1Count;                          // last of act1
    const midpointSlot  = act1Count + Math.ceil(act2Count / 2); // middle of act2
    const darkNightSlot = act1Count + act2Count - 1;          // second-to-last of act2
    const climaxSlot    = act1Count + act2Count + 1;          // first of act3

    const anchorSlots = [0, incitingSlot-1, midpointSlot-1, darkNightSlot-1, climaxSlot-1, totalScenes-1];

    const slots = [];
    let globalIdx = 0;
    const acts = ['act1', 'act2', 'act3'];
    const actLabels = ['ACT 1', 'ACT 2', 'ACT 3'];
    const actCounts = dist;

    for (let a = 0; a < 3; a++) {
        for (let s = 0; s < actCounts[a]; s++) {
            const slotNum = globalIdx + 1;
            const mapEntry = map[globalIdx] || {};

            // Determine anchor for this slot
            let anchor = 'freebeat';
            let anchorLabel = '';
            let anchorNote  = '';
            if (slotNum === 1)               { anchor = 'opening';   anchorLabel = 'Opening';    anchorNote = anchors.incitingIncident ? anchors.incitingIncident.text : ''; }
            else if (slotNum === incitingSlot)  { anchor = 'inciting';  anchorLabel = 'Inciting Incident'; anchorNote = anchors.incitingIncident ? anchors.incitingIncident.text : ''; }
            else if (slotNum === midpointSlot)  { anchor = 'midpoint';  anchorLabel = 'Midpoint';   anchorNote = anchors.midpoint  ? anchors.midpoint.text  : ''; }
            else if (slotNum === darkNightSlot) { anchor = 'darkNight'; anchorLabel = 'Dark Night of the Soul'; anchorNote = anchors.darkNight ? anchors.darkNight.text : ''; }
            else if (slotNum === climaxSlot)    { anchor = 'climax';    anchorLabel = 'Climax';     anchorNote = anchors.climax   ? anchors.climax.text   : ''; }
            else if (slotNum === totalScenes)   { anchor = 'resolution';anchorLabel = 'Resolution'; anchorNote = ''; }

            const isStructureAnchor = anchor !== 'freebeat';

            // Suggested characters from existing mapEntry or act defaults
            const suggestedChars = mapEntry.suggestedChars ||
                (a === 0 ? [chars[0]?.name || 'Protagonist'] :
                 a === 2 ? [chars[0]?.name || 'Protagonist', chars[1]?.name || 'Antagonist'] :
                           [chars[0]?.name || 'Protagonist']);

            slots.push({
                slotIndex:         globalIdx,
                slotNumber:        slotNum,
                act:               acts[a],
                actLabel:          actLabels[a],
                anchor,
                anchorLabel,
                anchorNote,
                isStructureAnchor,
                pacingWeight:      mapEntry.pacingWeight || (isStructureAnchor ? 1.0 : 0.5),
                tensionScore:      mapEntry.tensionScore || 5,
                restBeat:          mapEntry.restBeat     || false,
                suggestedLocation: mapEntry.suggestedLocation || '',
                suggestedTime:     mapEntry.suggestedTime     || (slotNum % 2 === 0 ? 'Night' : 'Day'),
                suggestedChars,
                handoffIn:         mapEntry.handoffIn  || '',
                handoffOut:        mapEntry.handoffOut || '',
                userLocked:        mapEntry.userLocked || false,
            });

            globalIdx++;
        }
    }

    return {
        totalScenes,
        actDistribution: dist,
        anchorSlots: anchorSlots.filter(i => i >= 0 && i < totalScenes),
        slots,
        rhythm: this.pacingProfile.rhythm || 'balanced',
    };
};

// [Wave 1] Internal sceneMap builder
// Infers anchor type and pacing weight per scene from act position.
// tensionScore is seeded at 5 (neutral) until Wave 3 enriches it.
StoreBrain._buildSceneMap = function (scenes) {
    const anchors = this.structureAnchors;
    this.sceneMap = {};

    scenes.forEach((scene, idx) => {
        const total  = scenes.length;
        const pos    = idx / (total - 1 || 1);  // 0.0 → 1.0
        const act    = scene.act || 'act1';

        // Infer which structural anchor this scene is closest to
        let anchor = 'freebeat';
        let isStructureAnchor = false;
        if (idx === 0)                            { anchor = 'opening';          isStructureAnchor = true; }
        else if (idx === total - 1)               { anchor = 'resolution';       isStructureAnchor = true; }
        else if (act === 'act1' && pos > 0.2)     { anchor = 'inciting';         isStructureAnchor = !!anchors.incitingIncident; }
        else if (act === 'act2' && pos > 0.45 &&
                 pos < 0.55)                      { anchor = 'midpoint';         isStructureAnchor = !!anchors.midpoint; }
        else if (act === 'act2' && pos > 0.7)     { anchor = 'darkNight';        isStructureAnchor = !!anchors.darkNight; }
        else if (act === 'act3' && pos > 0.8)     { anchor = 'climax';           isStructureAnchor = !!anchors.climax; }

        // Pacing weight: anchor scenes carry more narrative weight
        const pacingWeight = isStructureAnchor ? 1.0 : (act === 'act2' ? 0.7 : 0.5);

        this.sceneMap[idx] = {
            anchor,
            isStructureAnchor,
            pacingWeight,
            tensionScore: 5,   // neutral seed — Wave 3 will calibrate
            restBeat:     false,
            act,
            position:     parseFloat(pos.toFixed(3)),
        };
    });

    // [Phase E] tensionCurve is no longer seeded as a flat array here.
    // It remains null in pacingProfile until Stage 8.5 approval via
    // approvePacingCurve(). buildTensionCurve() reads sceneMap[idx].tensionScore
    // (the neutral 5 seeds above) as its starting point.

};

// ── Navigation ────────────────────────────────────────────────
function goToScenesStage() {
    const idea = StoreBrain.selectedIdea;
    document.getElementById('sc-project-name').textContent = StoreBrain.projectTitle;
    document.getElementById('sc-badge').textContent =
        `${StoreBrain.projectType === 'short' ? 'Short Film' : 'Feature'} · ${StoreBrain.genre}`;
    document.getElementById('sc-brain-text').textContent = `Brain — "${idea ? idea.title : ''}"`;
    const tr = StoreBrain.selectedTreatment;
    document.getElementById('sc-treatment-text').textContent =
        tr ? `${tr.title} · ${tr.voice}` : '—';

    document.getElementById('sc-discussion-feed').innerHTML =
        `<div class="discussion-empty"><div class="empty-icon">▦</div><p>Treatment locked.<br/>Click below to build scene cards.</p></div>`;
    document.getElementById('sc-deck-list').innerHTML =
        `<div class="options-empty"><div class="empty-icon">▦</div><p>Scene cards will appear<br/>after the writers debate.</p></div>`;
    document.getElementById('sc-live-badge').style.display = 'none';
    document.getElementById('sc-input-area').style.display = 'flex';
    document.getElementById('sc-send-btn').disabled = false;
    document.getElementById('sc-prompt').value = '';
    document.getElementById('sc-testing-empty').style.display = 'flex';
    document.getElementById('sc-testing-results').style.display = 'none';
    document.getElementById('sc-count-pill').style.display = 'none';
    document.getElementById('sc-status-dot').classList.remove('active');
    document.getElementById('sc-status-text').textContent = 'Ready — build scene cards.';
    showScreen('screen-scenes');
    window._scRunning = false;
}

function goToTreatmentStageFromScenes() { showScreen('screen-treatment'); }
function goToNextStageFromTreatment() {
    if (!StoreBrain.hasTreatment()) {
        document.getElementById('tr-status-text').textContent = 'Lock a treatment first.';
        return;
    }
    // [Phase B] Route through Stage 6.5 — Scene Mapping — before Scenes
    goToSceneMappingStage();
}

// ── Stage 6.5 Navigation ─────────────────────────────────────────
function goToTreatmentStageFromSceneMapping() { showScreen('screen-treatment'); }

function goToScenesStageFromSceneMapping() { goToScenesStage(); }

function goToSceneMappingStage() {
    const idea = StoreBrain.selectedIdea;
    const struct = StoreBrain.selectedStructure;

    // Populate header
    document.getElementById('sm-project-name').textContent  = StoreBrain.projectTitle;
    document.getElementById('sm-badge').textContent =
        `${StoreBrain.projectType === 'short' ? 'Short Film' : 'Feature'} · ${StoreBrain.genre}`;
    document.getElementById('sm-brain-text').textContent = `Brain — "${idea ? idea.title : ''}"`;
    document.getElementById('sm-structure-text').textContent =
        struct ? `"${struct.title}"` : '—';

    // Build plan from current Brain state
    const plan = StoreBrain.buildSceneMapPlan();

    // Render summary in config column
    document.getElementById('sm-count-display').textContent = plan.totalScenes;
    const [a1, a2, a3] = plan.actDistribution;
    document.getElementById('sm-dist-display').textContent =
        `Act 1: ${a1} · Act 2: ${a2} · Act 3: ${a3}`;

    const rhythmMap = { balanced: 'Balanced', urgent: 'Urgent', contemplative: 'Contemplative' };
    document.getElementById('sm-rhythm-display').textContent =
        rhythmMap[plan.rhythm] || 'Balanced';

    // Render anchors in config column
    _renderSmAnchors(plan);

    // Render timeline in center column
    _renderSmTimeline(plan);

    // Update count pill
    const pill = document.getElementById('sm-count-pill');
    pill.textContent = `${plan.totalScenes} scenes`;
    pill.style.display = 'inline';

    document.getElementById('sm-status-text').textContent =
        'Scene map derived from your structure. Review below.';

    showScreen('screen-scene-mapping');
}

// Render the right-column anchor list
function _renderSmAnchors(plan) {
    const list = document.getElementById('sm-anchor-list');
    list.innerHTML = '';
    const anchors = StoreBrain.structureAnchors;
    const anchorDefs = [
        { key: 'opening',    label: 'Opening',      slot: 0 },
        { key: 'inciting',   label: 'Inciting',     slot: null },
        { key: 'midpoint',   label: 'Midpoint',     slot: null },
        { key: 'darkNight',  label: 'Dark Night',   slot: null },
        { key: 'climax',     label: 'Climax',       slot: null },
        { key: 'resolution', label: 'Resolution',   slot: plan.totalScenes - 1 },
    ];

    // Find actual slot numbers from plan
    plan.slots.forEach(s => {
        const def = anchorDefs.find(d => d.key === s.anchor);
        if (def && def.slot === null) def.slot = s.slotIndex;
    });

    anchorDefs.forEach(def => {
        if (def.slot === null) return;
        const item = document.createElement('div');
        item.className = 'sm-anchor-item';
        item.innerHTML =
            `<div class="sm-anchor-dot"></div>` +
            `<span class="sm-anchor-item-label">${def.label}</span>` +
            `<span class="sm-anchor-item-slot">Sc ${def.slot + 1}</span>`;
        list.appendChild(item);
    });
}

// Render the center column timeline
function _renderSmTimeline(plan) {
    const timeline = document.getElementById('sm-timeline-list');
    timeline.innerHTML = '';

    let currentAct = null;

    plan.slots.forEach((slot, i) => {
        // Insert act divider when act changes
        if (slot.act !== currentAct) {
            currentAct = slot.act;
            const div = document.createElement('div');
            div.className = 'sm-act-divider';
            div.innerHTML =
                `<div class="sm-act-divider-line"></div>` +
                `<div class="sm-act-divider-label">${slot.actLabel}</div>` +
                `<div class="sm-act-divider-line"></div>`;
            timeline.appendChild(div);
        }

        const card = document.createElement('div');
        card.className = 'sm-slot-card' +
            (slot.isStructureAnchor ? ' is-anchor' : '') +
            (slot.restBeat          ? ' rest-beat'  : '');
        card.id = `sm-slot-${slot.slotIndex}`;
        card.style.animationDelay = `${i * 0.04}s`;

        const anchorBadge = slot.isStructureAnchor
            ? `<span class="sm-anchor-badge">${slot.anchorLabel}</span>`
            : '';

        // [Phase C] Add Edit button per slot
        const editBtn = `<button class="sm-slot-edit-btn" onclick="_smOpenSlotEdit(${slot.slotIndex})">Edit</button>`;

        const charTags = (slot.suggestedChars || [])
            .map(c => `<span class="sm-slot-tag">${c}</span>`)
            .join('');

        const locTag  = slot.suggestedLocation
            ? `<span class="sm-slot-tag">${slot.suggestedLocation}</span>` : '';
        const timeTag = `<span class="sm-slot-tag">${slot.suggestedTime || 'Day'}</span>`;

        card.innerHTML =
            `<div class="sm-slot-num">${slot.slotNumber}</div>` +
            `<div class="sm-slot-body">` +
                `<div class="sm-slot-header">` +
                    `<span class="sm-act-badge ${slot.act}">${slot.actLabel}</span>` +
                    anchorBadge +
                    editBtn +
                `</div>` +
                `<div class="sm-slot-title">${slot.anchorLabel || 'Bridge Scene'}</div>` +
                (slot.anchorNote
                    ? `<div class="sm-slot-note">${slot.anchorNote}</div>`
                    : '') +
                `<div class="sm-slot-meta">${charTags}${locTag}${timeTag}</div>` +
            `</div>`;

        timeline.appendChild(card);
    });
}

// ═══════════════════════════════════════════════════════════════
// STEP 6.5 PHASE C — DRAFT STATE ENGINE
// All mutations go to window._smDraftPlan only.
// Nothing writes to StoreBrain until Phase D.
// ═══════════════════════════════════════════════════════════════

// ── Draft state init ─────────────────────────────────────────
// Called by goToSceneMappingStage() after generating the initial plan.
// Stores a deep-copy so edits don't mutate the StoreBrain-derived plan.
function _smInitDraft(plan) {
    window._smDraftPlan = JSON.parse(JSON.stringify(plan));
}

// ── Full UI refresh from draft ────────────────────────────────
// Rebuilds all 3 columns from the current draft state.
// Called after every edit operation.
function _smRefreshUI() {
    const plan = window._smDraftPlan;
    if (!plan) return;

    // Count display
    document.getElementById('sm-count-display').textContent = plan.totalScenes;

    // Distribution display
    const [a1, a2, a3] = plan.actDistribution;
    document.getElementById('sm-dist-display').textContent =
        `Act 1: ${a1} · Act 2: ${a2} · Act 3: ${a3}`;

    // Count pill
    const pill = document.getElementById('sm-count-pill');
    pill.textContent = `${plan.totalScenes} scenes`;

    // Stepper limits
    const isMin = plan.totalScenes <= (StoreBrain.projectType === 'short' ? 6 : 8);
    const isMax = plan.totalScenes >= (StoreBrain.projectType === 'short' ? 10 : 14);
    document.getElementById('sm-step-down').disabled = isMin;
    document.getElementById('sm-step-up').disabled   = isMax;

    // Distribution preset buttons — mark active preset
    _smRefreshDistPresets(plan);

    // Rhythm options
    _smRefreshRhythmUI(plan.rhythm);

    // Anchors panel
    _renderSmAnchors(plan);

    // Timeline
    _renderSmTimeline(plan);
}

// ── Scene count stepper ───────────────────────────────────────
// Adjusts totalScenes by delta (+1 or -1), rebuilds distribution and slots.
function _smAdjustCount(delta) {
    const plan  = window._smDraftPlan;
    if (!plan) return;

    const isShort     = StoreBrain.projectType === 'short';
    const minScenes   = isShort ? 6  : 8;
    const maxScenes   = isShort ? 10 : 14;
    const newCount    = Math.min(maxScenes, Math.max(minScenes, plan.totalScenes + delta));
    if (newCount === plan.totalScenes) return;

    plan.totalScenes = newCount;

    // Recalculate distribution using default table then remap slots
    const distTable = { 6:[2,2,2], 8:[2,4,2], 10:[3,5,2], 12:[3,6,3], 14:[4,7,3] };
    plan.actDistribution = distTable[newCount] || [3, 5, 2];

    _smRemapSlotsFromDistribution(plan);
    _smRefreshUI();
}

// ── Act distribution presets ──────────────────────────────────
const _smDistOptions = {
    6:  [{ label: '2/2/2', dist: [2,2,2] }],
    8:  [{ label: '2/4/2', dist: [2,4,2] }, { label: '3/3/2', dist: [3,3,2] }],
    10: [{ label: '3/5/2', dist: [3,5,2] }, { label: '3/4/3', dist: [3,4,3] }, { label: '4/4/2', dist: [4,4,2] }],
    12: [{ label: '3/6/3', dist: [3,6,3] }, { label: '4/5/3', dist: [4,5,3] }, { label: '4/6/2', dist: [4,6,2] }],
    14: [{ label: '4/7/3', dist: [4,7,3] }, { label: '4/6/4', dist: [4,6,4] }, { label: '5/6/3', dist: [5,6,3] }],
};

function _smRefreshDistPresets(plan) {
    const container = document.getElementById('sm-dist-presets');
    if (!container) return;
    container.innerHTML = '';

    const options = _smDistOptions[plan.totalScenes] || [];
    const currentKey = plan.actDistribution.join('/');

    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'sm-dist-btn' + (opt.dist.join('/') === currentKey ? ' active' : '');
        btn.textContent = opt.label;
        btn.onclick = () => _smSetDistribution(opt.dist);
        container.appendChild(btn);
    });
}

function _smSetDistribution(dist) {
    const plan = window._smDraftPlan;
    if (!plan) return;

    // Validate: sum must equal totalScenes
    const sum = dist.reduce((a,b) => a+b, 0);
    if (sum !== plan.totalScenes) return;

    plan.actDistribution = [...dist];
    _smRemapSlotsFromDistribution(plan);
    _smRefreshUI();
}

// ── Remap slot array when count or distribution changes ───────
// Preserves userLocked slot data where possible; rebuilds anchor positions.
function _smRemapSlotsFromDistribution(plan) {
    const [act1Count, act2Count, act3Count] = plan.actDistribution;
    const total  = plan.totalScenes;
    const anchors = StoreBrain.structureAnchors;
    const chars   = StoreBrain.characters;

    // Named anchor positions
    const incitingSlot  = act1Count;
    const midpointSlot  = act1Count + Math.ceil(act2Count / 2);
    const darkNightSlot = act1Count + act2Count - 1;
    const climaxSlot    = act1Count + act2Count + 1;

    const acts      = ['act1', 'act2', 'act3'];
    const actLabels = ['ACT 1', 'ACT 2', 'ACT 3'];
    const actCounts = plan.actDistribution;

    const prevSlots = {};
    (plan.slots || []).forEach(s => { prevSlots[s.slotIndex] = s; });

    const newSlots = [];
    let globalIdx  = 0;

    for (let a = 0; a < 3; a++) {
        for (let s = 0; s < actCounts[a]; s++) {
            const slotNum = globalIdx + 1;

            // Anchor classification
            let anchor = 'freebeat', anchorLabel = '', anchorNote = '';
            if (slotNum === 1)               { anchor = 'opening';   anchorLabel = 'Opening'; }
            else if (slotNum === incitingSlot)  { anchor = 'inciting';  anchorLabel = 'Inciting Incident'; anchorNote = anchors.incitingIncident?.text || ''; }
            else if (slotNum === midpointSlot)  { anchor = 'midpoint';  anchorLabel = 'Midpoint';          anchorNote = anchors.midpoint?.text  || ''; }
            else if (slotNum === darkNightSlot) { anchor = 'darkNight'; anchorLabel = 'Dark Night of the Soul'; anchorNote = anchors.darkNight?.text || ''; }
            else if (slotNum === climaxSlot)    { anchor = 'climax';    anchorLabel = 'Climax';             anchorNote = anchors.climax?.text    || ''; }
            else if (slotNum === total)         { anchor = 'resolution';anchorLabel = 'Resolution'; }

            const isStructureAnchor = anchor !== 'freebeat';
            const prev = prevSlots[globalIdx] || {};

            newSlots.push({
                slotIndex:         globalIdx,
                slotNumber:        slotNum,
                act:               acts[a],
                actLabel:          actLabels[a],
                anchor:            prev.userLocked ? (prev.anchor || anchor) : anchor,
                anchorLabel:       prev.userLocked ? (prev.anchorLabel || anchorLabel) : anchorLabel,
                anchorNote:        prev.userLocked ? (prev.anchorNote  || anchorNote)  : anchorNote,
                isStructureAnchor: isStructureAnchor,
                pacingWeight:      isStructureAnchor ? 1.0 : (a === 1 ? 0.7 : 0.5),
                tensionScore:      prev.tensionScore  || 5,
                restBeat:          prev.restBeat      || false,
                suggestedLocation: prev.suggestedLocation || '',
                suggestedTime:     prev.suggestedTime     || (slotNum % 2 === 0 ? 'Night' : 'Day'),
                suggestedChars:    prev.suggestedChars    || [chars[0]?.name || 'Protagonist'],
                handoffIn:         prev.handoffIn  || '',
                handoffOut:        prev.handoffOut || '',
                userLocked:        prev.userLocked || false,
            });

            globalIdx++;
        }
    }

    plan.slots     = newSlots;
    plan.anchorSlots = newSlots.filter(s => s.isStructureAnchor).map(s => s.slotIndex);
}

// ── Rhythm selector ───────────────────────────────────────────
function _smSetRhythm(rhythm) {
    const plan = window._smDraftPlan;
    if (!plan) return;
    plan.rhythm = rhythm;
    _smRefreshRhythmUI(rhythm);
}

function _smRefreshRhythmUI(rhythm) {
    document.querySelectorAll('#sm-rhythm-options .sm-rhythm-opt').forEach(opt => {
        const label = opt.querySelector('.sm-rhythm-opt-label')?.textContent?.toLowerCase();
        opt.classList.toggle('selected', label === rhythm);
    });
}

// ── Inline slot editor ────────────────────────────────────────
let _smEditingSlotIdx = null;

function _smOpenSlotEdit(idx) {
    const plan = window._smDraftPlan;
    if (!plan) return;

    // Close any currently-open editor first
    if (_smEditingSlotIdx !== null && _smEditingSlotIdx !== idx) {
        _smCloseSlotEdit(_smEditingSlotIdx);
    }
    _smEditingSlotIdx = idx;

    const slot = plan.slots[idx];
    if (!slot) return;

    const card = document.getElementById(`sm-slot-${idx}`);
    if (!card) return;
    card.classList.add('editing');

    // Build anchor options
    const anchorOptions = [
        'freebeat', 'opening', 'inciting', 'midpoint',
        'darkNight', 'climax', 'resolution'
    ].map(a => `<option value="${a}" ${slot.anchor === a ? 'selected' : ''}>${_smAnchorLabel(a)}</option>`).join('');

    // Build character options (comma separated tags)
    const chars = StoreBrain.characters.map(c => c.name).join(', ');

    // Build time options
    const timeOpts = ['Day', 'Night', 'Dawn', 'Dusk', 'Interior', 'Exterior']
        .map(t => `<option value="${t}" ${slot.suggestedTime === t ? 'selected' : ''}>${t}</option>`).join('');

    const form = document.createElement('div');
    form.className = 'sm-slot-edit-form';
    form.id = `sm-edit-form-${idx}`;
    form.innerHTML =
        `<div class="sm-edit-row">` +
            `<div class="sm-edit-label">Anchor Role</div>` +
            `<select class="sm-edit-select" id="sm-edit-anchor-${idx}">${anchorOptions}</select>` +
        `</div>` +
        `<div class="sm-edit-row">` +
            `<div class="sm-edit-label">Location</div>` +
            `<input class="sm-edit-input" id="sm-edit-loc-${idx}" type="text" ` +
                `value="${slot.suggestedLocation || ''}" placeholder="e.g. Interior — Office"/>` +
        `</div>` +
        `<div class="sm-edit-row">` +
            `<div class="sm-edit-label">Time of Day</div>` +
            `<select class="sm-edit-select" id="sm-edit-time-${idx}">${timeOpts}</select>` +
        `</div>` +
        `<div class="sm-edit-row">` +
            `<div class="sm-edit-label">Characters (comma-separated)</div>` +
            `<input class="sm-edit-input" id="sm-edit-chars-${idx}" type="text" ` +
                `value="${(slot.suggestedChars || []).join(', ')}" placeholder="${chars}"/>` +
        `</div>` +
        `<div class="sm-edit-row">` +
            `<div class="sm-edit-label">Handoff Note (optional)</div>` +
            `<input class="sm-edit-input" id="sm-edit-handoff-${idx}" type="text" ` +
                `value="${slot.handoffOut || ''}" placeholder="What does this scene set up?"/>` +
        `</div>` +
        `<div class="sm-edit-row" style="flex-direction:row;align-items:center;gap:8px;">` +
            `<input type="checkbox" id="sm-edit-rest-${idx}" ${slot.restBeat ? 'checked' : ''}/>` +
            `<label for="sm-edit-rest-${idx}" class="sm-edit-label" style="margin:0;cursor:pointer;">Rest Beat (low-tension scene)</label>` +
        `</div>` +
        `<div class="sm-edit-actions">` +
            `<button class="sm-edit-cancel" onclick="_smCloseSlotEdit(${idx})">Cancel</button>` +
            `<button class="sm-edit-save" onclick="_smSaveSlotEdit(${idx})">Save Draft</button>` +
        `</div>`;

    // Append form to the card's slot-body
    const body = card.querySelector('.sm-slot-body');
    if (body) body.appendChild(form);
}

function _smCloseSlotEdit(idx) {
    const card = document.getElementById(`sm-slot-${idx}`);
    if (card) card.classList.remove('editing');
    const form = document.getElementById(`sm-edit-form-${idx}`);
    if (form) form.remove();
    if (_smEditingSlotIdx === idx) _smEditingSlotIdx = null;
}

function _smSaveSlotEdit(idx) {
    const plan = window._smDraftPlan;
    if (!plan) return;
    const slot = plan.slots[idx];
    if (!slot) return;

    const anchorVal  = document.getElementById(`sm-edit-anchor-${idx}`)?.value || slot.anchor;
    const locVal     = document.getElementById(`sm-edit-loc-${idx}`)?.value.trim()   || '';
    const timeVal    = document.getElementById(`sm-edit-time-${idx}`)?.value          || slot.suggestedTime;
    const charsRaw   = document.getElementById(`sm-edit-chars-${idx}`)?.value.trim()  || '';
    const handoffVal = document.getElementById(`sm-edit-handoff-${idx}`)?.value.trim()|| '';
    const restVal    = document.getElementById(`sm-edit-rest-${idx}`)?.checked        || false;

    // Parse characters (split by comma, clean up whitespace)
    const charsArr = charsRaw
        ? charsRaw.split(',').map(c => c.trim()).filter(Boolean)
        : slot.suggestedChars;

    // Update draft slot
    slot.anchor            = anchorVal;
    slot.anchorLabel       = _smAnchorLabel(anchorVal);
    slot.isStructureAnchor = anchorVal !== 'freebeat';
    slot.suggestedLocation = locVal;
    slot.suggestedTime     = timeVal;
    slot.suggestedChars    = charsArr;
    slot.handoffOut        = handoffVal;
    slot.restBeat          = restVal;
    slot.userLocked        = true;    // Mark as user-edited — preserved on count change

    // Close form and refresh UI from draft
    _smCloseSlotEdit(idx);
    _smRefreshUI();
}

// Helper: display label for an anchor key
function _smAnchorLabel(anchor) {
    const map = {
        freebeat:   'Bridge Scene',
        opening:    'Opening',
        inciting:   'Inciting Incident',
        midpoint:   'Midpoint',
        darkNight:  'Dark Night of the Soul',
        climax:     'Climax',
        resolution: 'Resolution',
    };
    return map[anchor] || anchor;
}

// ── Hook Phase C init into goToSceneMappingStage ─────────────
// Patch the original function to init draft state after building plan.
const _origGoToSceneMappingStage = goToSceneMappingStage;
function goToSceneMappingStage() {
    _origGoToSceneMappingStage();
    // After the base function renders the static plan, init draft
    const plan = StoreBrain.buildSceneMapPlan();
    _smInitDraft(plan);
    _smRefreshDistPresets(window._smDraftPlan);
    _smRefreshRhythmUI(window._smDraftPlan.rhythm);
}

// ═══════════════════════════════════════════════════════════════
// STEP 6.5 PHASE D — APPROVAL + HANDOFF
// approveSceneMap() is the single commit point.
// Source of truth: window._smDraftPlan (the user-edited draft).
// Writes to: StoreBrain.sceneBlueprint, StoreBrain.sceneMap,
//            StoreBrain.pacingProfile.rhythm.
// Does NOT touch buildScenes() or generateSceneScript().
// ═══════════════════════════════════════════════════════════════

function approveSceneMap() {
    const draft = window._smDraftPlan;
    if (!draft) {
        document.getElementById('sm-status-text').textContent =
            'No scene map draft found. Return to Treatment and re-enter Stage 6.5.';
        return;
    }

    // ── 1. Commit sceneBlueprint to StoreBrain ─────────────────
    StoreBrain.lockSceneBlueprint({
        totalScenes:     draft.totalScenes,
        actDistribution: draft.actDistribution,
        anchorSlots:     draft.anchorSlots,
        rhythm:          draft.rhythm,
    });

    // ── 2. Persist enriched slot data into StoreBrain.sceneMap ─
    // Merges draft edits on top of the Wave 1 positional seed.
    // Every slot the user touched (userLocked: true) is preserved exactly.
    draft.slots.forEach((slot) => {
        const i = slot.slotIndex;
        StoreBrain.sceneMap[i] = {
            // Keep any Wave 1 fields not overridden
            ...(StoreBrain.sceneMap[i] || {}),
            // Override with user-approved draft values
            anchor:            slot.anchor,
            anchorLabel:       slot.anchorLabel,
            anchorNote:        slot.anchorNote        || '',
            isStructureAnchor: slot.isStructureAnchor,
            pacingWeight:      slot.pacingWeight,
            tensionScore:      slot.tensionScore,
            restBeat:          slot.restBeat,
            act:               slot.act,
            actLabel:          slot.actLabel,
            position:          i / Math.max(draft.totalScenes - 1, 1),
            slotIndex:         i,
            slotNumber:        slot.slotNumber,
            sceneCount:        draft.totalScenes,
            suggestedLocation: slot.suggestedLocation || '',
            suggestedTime:     slot.suggestedTime     || 'Day',
            suggestedChars:    slot.suggestedChars    || [],
            handoffIn:         slot.handoffIn         || '',
            handoffOut:        slot.handoffOut        || '',
            userLocked:        slot.userLocked        || false,
        };
    });

    // ── 3. Visual confirmation ─────────────────────────────────
    const btn = document.getElementById('sm-approve-btn');
    if (btn) {
        btn.classList.add('approved');
        const spans = btn.querySelectorAll('span');
        if (spans[0]) spans[0].textContent = '✓ Map Approved';
        if (spans[1]) spans[1].textContent = '';
        btn.disabled = true;
    }
    const dot  = document.getElementById('sm-status-dot');
    const text = document.getElementById('sm-status-text');
    if (dot)  dot.className = 'status-dot-approved';
    if (text) text.textContent =
        `Scene map approved — ${draft.totalScenes} scenes · ${draft.rhythm} rhythm`;

    // ── 4. Handoff to Stage 7 (Scenes) ────────────────────────
    // Brief pause so the user sees the approval confirmation.
    setTimeout(() => { goToScenesStage(); }, 700);
}

// ── renderStorySummary: sceneBlueprint row extension ─────────
// Appends a Scene Map row to the Story Summary panel after approval.
const _origRenderSummaryBP = renderStorySummary;
function renderStorySummary() {
    _origRenderSummaryBP();
    if (!StoreBrain.hasSceneBlueprint()) return;
    const filled = document.getElementById('summary-filled');
    if (!filled) return;

    let row = document.getElementById('summary-scenemap-row');
    if (!row) {
        row = document.createElement('div');
        row.id = 'summary-scenemap-row';
        row.className = 'summary-row';
        filled.appendChild(row);
    }
    const bp = StoreBrain.sceneBlueprint;
    const [a1, a2, a3] = bp.actDistribution;
    row.innerHTML =
        `<span class="summary-row-label">Scene Map</span>` +
        `<span class="summary-row-value">` +
            `${bp.totalScenes} scenes · ${a1}/${a2}/${a3} · ${bp.rhythm}` +
        `</span>`;
}

// ═══════════════════════════════════════════════════════════════
// STEP 8.5 PHASE E — PURE FUNCTIONS
// buildTensionCurve() and _computeVariationScore() are stateless.
// They read StoreBrain fields but never write to them.
// The UI (Phase G) will call these and pass the result to lockPacingCurve().
// ═══════════════════════════════════════════════════════════════

// Genre tension bias applied during initial score generation.
const _GENRE_BIAS = {
    Thriller: 1, Horror: 1, Action: 1,
    Romance: -1, Documentary: -1,
};

// Anchor base scores — the structural weight of each narrative role.
const _ANCHOR_BASE_SCORE = {
    opening:    3,
    inciting:   6,
    freebeat:   5,   // bridge default; modulated by act position
    midpoint:   7,
    darkNight:  8,
    climax:     10,
    resolution: 2,
};

// Act multipliers — act position modulates the base score.
const _ACT_MULT = { act1: 0.85, act2: 1.0, act3: 1.1 };

// Rhythm preset curves: normalized 0–1 values for N scenes.
// Used to blend the auto-generated score toward the chosen rhythm.
// Evaluated at position (idx / (total - 1)) through a piecewise function.
function _rhythmTarget(rhythm, position) {
    // position: 0.0 (first scene) → 1.0 (last scene)
    switch (rhythm) {
        case 'urgent':
            // Fast rise, compressed rest, earlier peak at 0.75
            if (position < 0.15)  return 0.35 + position * 1.5;
            if (position < 0.55)  return 0.55 + (position - 0.15) * 0.8;
            if (position < 0.75)  return 0.85 + (position - 0.55) * 0.75;
            if (position < 0.85)  return 1.0  - (position - 0.75) * 0.5;
            return 0.25 + (1.0 - position) * 0.5;

        case 'contemplative':
            // Slow build, extended low zones, measured peak at 0.88
            if (position < 0.30)  return 0.20 + position * 0.5;
            if (position < 0.60)  return 0.35 + (position - 0.30) * 0.6;
            if (position < 0.85)  return 0.52 + (position - 0.60) * 1.5;
            if (position < 0.92)  return 0.90 + (position - 0.85) * 1.0;
            return 0.25 + (1.0 - position) * 1.5;

        default: // 'balanced'
            // Smooth escalation with rest before act 3
            if (position < 0.10)  return 0.30;
            if (position < 0.30)  return 0.30 + (position - 0.10) * 1.5;
            if (position < 0.48)  return 0.60 + (position - 0.30) * 0.8;
            if (position < 0.55)  return 0.75 - (position - 0.48) * 1.5;  // mid-dip
            if (position < 0.78)  return 0.65 + (position - 0.55) * 1.2;
            if (position < 0.88)  return 0.93 + (position - 0.78) * 0.5;
            return 0.30 + (1.0 - position) * 1.5;
    }
}

/**
 * buildTensionCurve(scenes, sceneMap, blueprint)
 *
 * Pure function — does NOT write to StoreBrain.
 * Reads:  scenes[]      — generated scene cards (Stage 8 output)
 *         sceneMap{}    — slot metadata (anchor, restBeat, pacingWeight)
 *         blueprint{}   — totalScenes, actDistribution, rhythm
 *         script_scenes — optional, ignored in Phase E
 *
 * Returns: Array of TensionCurveEntry, one per scene.
 *
 * TensionCurveEntry {
 *   sceneIndex:     number
 *   tensionScore:   number (1–10)
 *   weight:         'light' | 'medium' | 'heavy' | 'peak'
 *   isRestBeat:     boolean
 *   slope:          'rising' | 'falling' | 'flat' | 'peak'
 *   promptModifier: string
 *   userOverride:   boolean   (always false on initial build)
 * }
 */
function buildTensionCurve(scenes, sceneMap, blueprint) {
    if (!scenes || scenes.length === 0) return [];

    const total   = blueprint ? blueprint.totalScenes : scenes.length;
    const rhythm  = blueprint ? (blueprint.rhythm || 'balanced') : 'balanced';
    const genre   = StoreBrain.genre || 'Drama';
    const bias    = _GENRE_BIAS[genre] || 0;

    const curve = [];

    for (let idx = 0; idx < total; idx++) {
        const scene   = scenes[idx]  || {};
        const slot    = sceneMap[idx] || {};
        const anchor  = slot.anchor   || scene.anchor || 'freebeat';
        const act     = slot.act      || scene.act    || 'act1';
        const restBeat = slot.restBeat || false;

        // ── 1. Base score from anchor role ───────────────────────
        let base = _ANCHOR_BASE_SCORE[anchor] ?? 5;

        // ── 2. Act position multiplier ───────────────────────────
        const actMult = _ACT_MULT[act] || 1.0;
        base = base * actMult;

        // ── 3. Genre bias ─────────────────────────────────────────
        base = base + bias;

        // ── 4. Rest beat override ─────────────────────────────────
        if (restBeat) {
            base = Math.min(base, 3);
        }

        // ── 5. Rhythm blend ───────────────────────────────────────
        // Blend auto score toward rhythm target (50/50 blend).
        const position = total > 1 ? idx / (total - 1) : 0;
        const target   = _rhythmTarget(rhythm, position) * 10;   // 0–10
        const blended  = (base * 0.5) + (target * 0.5);

        // ── 6. Clamp to 1–10 ─────────────────────────────────────
        const score = Math.max(1, Math.min(10, Math.round(blended)));

        // ── 7. Derive weight class ───────────────────────────────
        const weight =
            score <= 3 ? 'light'  :
            score <= 6 ? 'medium' :
            score <= 8 ? 'heavy'  : 'peak';

        // ── 8. Derive prompt modifier ────────────────────────────
        const promptModifier =
            score <= 3 ? 'quiet'        :
            score <= 5 ? 'building'     :
            score <= 7 ? 'high-stakes'  :
            score <= 8 ? 'escalating'   : 'peak-intensity';

        // ── 9. Derive slope (relative to previous entry) ─────────
        let slope = 'flat';
        if (idx > 0 && curve[idx - 1]) {
            const prev = curve[idx - 1].tensionScore;
            if      (score > prev + 1) slope = 'rising';
            else if (score < prev - 1) slope = 'falling';
            else if (score >= 9)       slope = 'peak';
        } else {
            slope = 'rising';  // first scene is always 'rising' start
        }

        curve.push({
            sceneIndex:     idx,
            tensionScore:   score,
            weight,
            isRestBeat:     restBeat || score <= 2,
            slope,
            promptModifier,
            userOverride:   false,
        });
    }

    return curve;
}

/**
 * _computeVariationScore(curve)
 *
 * Pure function. Returns a 0.0–1.0 coefficient of variation
 * for the tension curve. Higher = more varied.
 *
 * Interpretation:
 *   < 0.40  → flat curve (warning zone)
 *   0.40–0.65 → moderate variation
 *   0.65–0.85 → healthy variation (target)
 *   > 0.85  → volatile curve (warning zone)
 */
function _computeVariationScore(curve) {
    if (!curve || curve.length < 2) return 0;

    const scores = curve.map(e => e.tensionScore);
    const mean   = scores.reduce((a, b) => a + b, 0) / scores.length;
    const variance = scores.reduce((sum, s) => sum + Math.pow(s - mean, 2), 0) / scores.length;
    const stdDev = Math.sqrt(variance);

    // Normalize: stdDev of a fully uniform curve is 0; max useful stdDev ~3.0
    const normalized = Math.min(1.0, stdDev / 3.0);
    return parseFloat(normalized.toFixed(3));
}

// ── Dynamic Scene Generator ───────────────────────────────────
// [Phase A guard] If a sceneBlueprint has been approved via Stage 6.5,
// delegate to _buildScenesFromBlueprint(). Otherwise use legacy behavior.
// This guard is the ONLY change to buildScenes() in Phase A.
function buildScenes() {
    if (StoreBrain.hasSceneBlueprint()) {
        return StoreBrain._buildScenesFromBlueprint();
    }
    return _buildScenesLegacy();
}

// [Phase D] Blueprint-aware scene builder.
// Reads from StoreBrain.sceneMap (committed by approveSceneMap) to build
// scenes whose act, location, characters and anchor role match the approved plan.
// Falls back to legacy drama content for fields not filled by the user.
StoreBrain._buildScenesFromBlueprint = function () {
    const bp      = this.sceneBlueprint;          // committed blueprint
    const map     = this.sceneMap;                // committed slot data
    const chars   = this.characters;
    const prot    = chars.find(c => c.role === 'protagonist') || chars[0] || { name: 'Protagonist', flaw: 'their flaw', externalGoal: 'their goal', internalConflict: 'their conflict', arc: 'their arc' };
    const ant     = chars.find(c => c.role === 'antagonist')  || { name: 'Antagonist' };
    const sup     = chars.find(c => c.role === 'supporting')  || { name: 'Ally' };
    const theme   = this.selectedTheme || { statement: 'the theme' };
    const genre   = this.genre || 'Drama';

    const pN = prot.name, aN = ant.name, sN = sup.name;
    const pGoal     = (prot.externalGoal    || '').substring(0, 55);
    const pFlaw     = (prot.flaw            || '').substring(0, 50);
    const pConflict = (prot.internalConflict|| '').substring(0, 55);
    const themeStmt = (theme.statement      || '').substring(0, 60);

    // Genre location vocabulary (same as legacy)
    const locs = {
        Drama:          ['Home — living room','Workplace','A street corner','A hospital corridor','Kitchen','A car','A park bench','A restaurant','A childhood home'],
        Thriller:       ['Corporate office — floor 24','Underground car park','A hotel lobby','Server room','Safe house','Street at night','Government building','Moving vehicle','A rooftop'],
        'Sci-Fi':       ['Research facility','Control room','Personal quarters','Extraction chamber','Transit hub','Abandoned sector','Archive vault','External corridor','Command deck'],
        Horror:         ['Front door — entrance','The attic','Kitchen at night','A back hallway','The basement','A locked room','The garden at night',"A neighbor's house",'The threshold'],
        Comedy:         ["The house — main floor","A neighbor's kitchen",'Town square','A law office waiting room','Estate driveway','A local diner','A courtroom hallway','The attic','Front porch'],
        Action:         ['Safe house','A moving train','Industrial dock','Urban rooftop','Extraction point','Underground passage','A hotel corridor','A vehicle in motion','Perimeter fence'],
        Romance:        ['A train station',"The subject's cottage",'A local café','Walking path','Archive room','A shared meal','A beach at sunset','An empty venue','The departure gate'],
        Mystery:        ['Family house — study','A police records office',"A witness's home",'Local archive','Cemetery','A locked storage unit','Restaurant booth','Empty parking lot','A courtroom'],
        Documentary:    ['The workshop',"Subject's home",'An outdoor location','An archive building','Interview room — day','Interview room — night','A public space','In transit','The final location'],
        Fantasy:        ['The edge of the mapped territory','A cartography vault','A forest clearing','The capital gates','Underground passage','A settlement outside the walls','The council chamber','An unmapped ridge','Inside the hidden city'],
        Crime:          ['Law firm — conference room','A courthouse corridor','A parking structure','The crime scene','A bar after hours','A police interview room','A city street at night',"A witness's apartment",'Final confrontation space'],
        'Coming-of-Age':['Family home — kitchen','Her bedroom','A swimming hole',"Father's car",'A local fair','The old neighborhood','A bus stop','The house — late at night','A departure point'],
    };
    const L = locs[genre] || locs.Drama;

    // Anchor-role → dramatic content template
    const anchorContent = (anchor, slotIdx) => {
        const slot     = map[slotIdx] || {};
        const slotChars = (slot.suggestedChars || [pN]).filter(Boolean);
        const location  = slot.suggestedLocation || L[slotIdx % L.length];
        const time      = slot.suggestedTime     || (slotIdx % 2 === 0 ? 'Day' : 'Night');
        const act       = slot.act               || 'act1';
        const actLabel  = slot.actLabel          || 'ACT 1';

        const base = { num: slotIdx + 1, act, actLabel, location, time, characters: slotChars };

        switch (anchor) {
            case 'opening':
                return { ...base,
                    goal:     `Establish ${pN} in their world — show the flaw as a virtue. Precision over drama.`,
                    conflict: `Internal only: ${pFlaw}. The audience senses it before naming it.`,
                    outcome:  `We understand who ${pN} is, what they want, and what they protect.` };
            case 'inciting':
                return { ...base,
                    goal:     `Inciting incident. The event that makes retreat impossible.`,
                    conflict: `External pressure arrives: the situation demands ${pGoal}. No good option.`,
                    outcome:  `${pN} commits. The first act threshold is crossed.` };
            case 'midpoint':
                return { ...base,
                    goal:     `Midpoint. The question changes — what ${pN} fought for is wrong.`,
                    conflict: `A discovery reframes the entire first half. Internal and external converge.`,
                    outcome:  `${pN} understands the real fight. "${themeStmt}" — now the actual question.` };
            case 'darkNight':
                return { ...base,
                    goal:     `All is lost. ${pN} at their lowest. ${sN} is the last connection.`,
                    conflict: `${pN} must face ${pConflict} — not abstract; it has cost real things.`,
                    outcome:  `${pN} chooses: not tactical, but human. Act 3 begins.` };
            case 'climax':
                return { ...base,
                    goal:     `Final confrontation. ${pN} arrives having dismantled the flaw.`,
                    conflict: `${pN} and ${aN}: what does "${themeStmt}" demand? They answer differently.`,
                    outcome:  `External conflict resolves. Its cost is the moral weight of the film.` };
            case 'resolution':
                return { ...base,
                    goal:     `Closing image. The world after the story. Who is ${pN} now?`,
                    conflict: `No external conflict — only the distance between who ${pN} was and who they are.`,
                    outcome:  `The closing image answers the opening. The theme has been argued and lived.` };
            default: // freebeat — bridge scene
                return { ...base,
                    goal:     `Bridge scene — escalate pressure or develop the relationship between ${slotChars.join(' and ')}.`,
                    conflict: `Tension maintained: one step forward structurally, one complication added.`,
                    outcome:  `Story moves. Nothing is resolved. The next anchor is closer.` };
        }
    };

    // Generate one scene per approved slot
    const totalScenes = bp.totalScenes;
    const scenes = [];
    for (let i = 0; i < totalScenes; i++) {
        const slot   = map[i] || {};
        const anchor = slot.anchor || 'freebeat';
        scenes.push(anchorContent(anchor, i));
    }
    return scenes;
};

// [Phase A — Internal] Original buildScenes() logic extracted verbatim.
// Accepts optional overrides for sceneCount and actDistribution so that
// the blueprint-aware path can control scene count without code duplication.
// No behavior change when called with no arguments (legacy path).
function _buildScenesLegacy(sceneCount, actDist) {
    const chars = StoreBrain.characters;
    const prot = chars.find(c => c.role === 'protagonist') || chars[0] || { name: 'Protagonist', flaw: 'their flaw', externalGoal: 'their goal', internalConflict: 'their conflict', arc: 'their arc' };
    const ant = chars.find(c => c.role === 'antagonist') || { name: 'Antagonist' };
    const sup = chars.find(c => c.role === 'supporting') || { name: 'Ally' };
    const world = StoreBrain.selectedWorld || { title: 'The World', setting: 'A contemporary location' };
    const theme = StoreBrain.selectedTheme || { statement: 'the theme' };
    const struct = StoreBrain.selectedStructure;
    const genre = StoreBrain.genre || 'Drama';

    const pN = prot.name, aN = ant.name, sN = sup.name;
    const pGoal = (prot.externalGoal || '').substring(0, 55);
    const pFlaw = (prot.flaw || '').substring(0, 50);
    const pConflict = (prot.internalConflict || '').substring(0, 55);
    const themeStmt = (theme.statement || '').substring(0, 60);
    const worldTitle = world.title;
    const worldSetting = (world.setting || '').substring(0, 60);

    // Genre-specific location vocabulary
    const locs = {
        Drama: ['Home — living room', 'Workplace', 'A street corner', 'A hospital corridor', 'Kitchen', 'A car', 'A park bench', 'A restaurant', 'A childhood home'],
        Thriller: ['Corporate office — floor 24', 'Underground car park', 'A hotel lobby', 'Server room', 'Safe house', 'Street at night', 'Government building', 'Moving vehicle', 'A rooftop'],
        'Sci-Fi': ['Research facility', 'Control room', 'Personal quarters', 'Extraction chamber', 'Transit hub', 'Abandoned sector', 'Archive vault', 'External corridor', 'Command deck'],
        Horror: ['Front door — entrance', 'The attic', 'Kitchen at night', 'A back hallway', 'The basement', 'A locked room', 'The garden at night', 'A neighbor\'s house', 'The threshold'],
        Comedy: ['The house — main floor', 'A neighbor\'s kitchen', 'Town square', 'A law office waiting room', 'Estate driveway', 'A local diner', 'A courtroom hallway', 'The attic', 'Front porch'],
        Action: ['Safe house', 'A moving train', 'Industrial dock', 'Urban rooftop', 'Extraction point', 'Underground passage', 'A hotel corridor', 'A vehicle in motion', 'Perimeter fence'],
        Romance: ['A train station', 'The subject\'s cottage', 'A local café', 'Walking path', 'Archive room', 'A shared meal', 'A beach at sunset', 'An empty venue', 'The departure gate'],
        Mystery: ['Family house — study', 'A police records office', 'A witness\'s home', 'Local archive', 'Cemetery', 'A locked storage unit', 'Restaurant booth', 'Empty parking lot', 'A courtroom'],
        Documentary: ['The workshop', 'Subject\'s home', 'An outdoor location', 'An archive building', 'Interview room — day', 'Interview room — night', 'A public space', 'In transit', 'The final location'],
        Fantasy: ['The edge of the mapped territory', 'A cartography vault', 'A forest clearing', 'The capital gates', 'Underground passage', 'A settlement outside the walls', 'The council chamber', 'An unmapped ridge', 'Inside the hidden city'],
        Crime: ['Law firm — conference room', 'A courthouse corridor', 'A parking structure', 'The crime scene', 'A bar after hours', 'A police interview room', 'A city street at night', 'A witness\'s apartment', 'Final confrontation space'],
        'Coming-of-Age': ['Family home — kitchen', 'Her bedroom', 'A swimming hole', 'Father\'s car', 'A local fair', 'The old neighborhood', 'A bus stop', 'The house — late at night', 'A departure point'],
    };
    const L = locs[genre] || locs.Drama;

    return [
        // ACT 1
        {
            num: 1, act: 'act1', actLabel: 'ACT 1',
            location: L[0], time: 'Day',
            characters: [pN],
            goal: `Establish ${pN} in their world — show the flaw operating as a virtue. No drama yet, only precision.`,
            conflict: `Internal only: ${pFlaw}. The audience should sense it before they can name it.`,
            outcome: `We understand who ${pN} is, what they want, and what they're protecting. Opening image is complete.`,
        },
        {
            num: 2, act: 'act1', actLabel: 'ACT 1',
            location: L[1], time: 'Day',
            characters: [pN, sN],
            goal: `Introduce ${sN} and establish the primary relationship that will function as the story's emotional anchor.`,
            conflict: `${sN} sees something in ${pN} that ${pN} is not showing — creates low-level friction in an otherwise warm scene.`,
            outcome: `The relationship is established. Its importance is clear. Its cost will become clear later.`,
        },
        {
            num: 3, act: 'act1', actLabel: 'ACT 1',
            location: L[2], time: 'Day',
            characters: [pN],
            goal: `Inciting incident. The event that makes retreat impossible and launches the central conflict.`,
            conflict: `External pressure arrives: the situation demands ${pGoal}. ${pN} has no good option, only a necessary one.`,
            outcome: `${pN} commits. The first act threshold is crossed. The story has officially begun.`,
        },
        // ACT 2A
        {
            num: 4, act: 'act2', actLabel: 'ACT 2',
            location: L[3], time: 'Day',
            characters: [pN, aN],
            goal: `First contact between ${pN} and ${aN}. The antagonist force becomes specific and credible.`,
            conflict: `${aN}'s logic is coherent — they believe what they believe. ${pN} underestimates this.`,
            outcome: `${pN} gains ground superficially. The real danger has not been identified yet.`,
        },
        {
            num: 5, act: 'act2', actLabel: 'ACT 2',
            location: L[4], time: 'Night',
            characters: [pN, sN],
            goal: `${sN} confronts ${pN} about something they see that ${pN} is avoiding. The emotional truth surfaces.`,
            conflict: `${pN}'s flaw (${pFlaw}) is named indirectly. ${pN} deflects. The relationship absorbs the cost.`,
            outcome: `${sN} stays, but something has shifted. The audience knows ${pN} was wrong before ${pN} does.`,
        },
        {
            num: 6, act: 'act2', actLabel: 'ACT 2',
            location: L[5], time: 'Day',
            characters: [pN],
            goal: `Midpoint. The question changes. What ${pN} thought they were fighting for is revealed to be the wrong thing.`,
            conflict: `A discovery, reversal, or revelation that reframes the entire first half of the story. Internal and external converge.`,
            outcome: `${pN} now understands the real fight. The theme — "${themeStmt}" — becomes the actual question. Act 2B begins.`,
        },
        // ACT 2B
        {
            num: 7, act: 'act2', actLabel: 'ACT 2',
            location: L[6], time: 'Night',
            characters: [pN, aN],
            goal: `The stakes escalate past what ${pN} planned for. ${aN} moves against ${pN} directly.`,
            conflict: `${pN}'s flaw is fully weaponized by ${aN} — the very thing ${pN} relies on becomes the point of attack.`,
            outcome: `${pN} takes a significant loss. The path they were on is no longer viable. Recalibration required.`,
        },
        {
            num: 8, act: 'act2', actLabel: 'ACT 2',
            location: L[7], time: 'Night',
            characters: [pN, sN],
            goal: `All is lost. ${pN} is at their lowest point. ${sN} is the only person left.`,
            conflict: `${pN} must confront their internal conflict (${pConflict}) — not as abstract, but as something that has cost real things.`,
            outcome: `${pN} makes a decision: not the tactical one, but the human one. Act 3 begins.`,
        },
        // ACT 3
        {
            num: 9, act: 'act3', actLabel: 'ACT 3',
            location: L[8], time: 'Day',
            characters: [pN, aN],
            goal: `The final confrontation. ${pN} arrives having dismantled the architecture of their flaw.`,
            conflict: `${pN} and ${aN} face the same question: what does "${themeStmt}" demand of them? They answer differently.`,
            outcome: `The external conflict resolves. What that resolution costs is the moral weight of the film.`,
        },
        {
            num: 10, act: 'act3', actLabel: 'ACT 3',
            location: L[0], time: 'Day',
            characters: [pN],
            goal: `Resolution and closing image. The world after the story is over. Who is ${pN} now?`,
            conflict: `No external conflict. The scene's tension is entirely internal: the distance between who ${pN} was and who they are.`,
            outcome: `The closing image answers the opening image. The theme has been argued and lived. The story is complete.`,
        },
    ];
}

// ── Writers Room Discussion ───────────────────────────────────
function getSceneDiscussion() {
    const prot = StoreBrain.characters.find(c => c.role === 'protagonist') || StoreBrain.characters[0];
    const pName = prot ? prot.name : 'the protagonist';
    const world = StoreBrain.selectedWorld;
    const worldTitle = world ? world.title : 'the world';

    return {
        proposals: [
            { writer: 'architect', text: `Scene breakdown is discipline before it's creativity. Every scene must be there for a reason — and the reason is not atmosphere, it's function. I'm looking for scenes that do two things simultaneously: advance the external plot AND deepen the character portrait. If a scene does only one, it's a luxury. If it does neither, it's a cut. For ${pName}, I want 10 precisely placed scenes that have no fat and no filler.` },
            { writer: 'psychologist', text: `The scene I care most about is not the climax — it's the moment just before the climax when the character is alone with their choice. Every scene that precedes it should deposit something that gets spent in that moment. I want to trace the emotional accounting: what does ${pName} give up in each scene, and what do they accumulate that they'll need at the end?` },
            { writer: 'visionary', text: `Scene breakdown is also a visual argument. The location of a scene is not set dressing — it's a thematic choice. The world of ${worldTitle} has a visual logic; every scene should emerge from that logic. The opening image and closing image should be the same location, differently understood. Every scene in between should feel like it belongs to the same visual grammar.` },
        ],
        critiques: [
            { writer: 'psychologist', text: `The structural scene-function approach risks building scenes that are excellent containers but contain nothing alive. The scene template is the skeleton — we need to make sure the scenes have a pulse.` },
            { writer: 'visionary', text: `Right. The location-as-argument approach keeps the visual coherence, but two risks: repetitive settings, and scenes that look like arguments rather than lived moments. The visual logic must serve the story, not compete with it.` },
            { writer: 'architect', text: `Synthesis: every scene needs a mechanical function, an emotional function, and a visual identity. The Scene Test at the end will check all three. No scene survives that fails all three.` },
        ],
    };
}

let _scRunning = false;

async function startSceneDiscussion() {
    if (_scRunning) return;
    const prompt = document.getElementById('sc-prompt').value.trim();
    if (!prompt) return;

    _scRunning = true;
    document.getElementById('sc-send-btn').disabled = true;
    document.getElementById('sc-live-badge').style.display = 'inline';
    document.getElementById('sc-status-dot').classList.add('active');
    document.getElementById('sc-status-text').textContent = 'Writers are breaking down scenes…';

    const feed = document.getElementById('sc-discussion-feed');
    feed.innerHTML = '';
    const disc = getSceneDiscussion();

    await addDivider(feed, 'Phase 1 — Scene Philosophy');
    for (const p of disc.proposals) {
        const w = WRITERS[p.writer];
        await addThinking(feed, w); await wait(1200);
        removeThinking(feed);
        await addMessage(feed, w, p.text); await wait(800);
    }

    await wait(300);
    await addDivider(feed, 'Phase 2 — Critique & Standards');
    for (const c of disc.critiques) {
        const w = WRITERS[c.writer];
        await addThinking(feed, w); await wait(1000);
        removeThinking(feed);
        await addMessage(feed, w, c.text); await wait(700);
    }

    await wait(300);
    await addDivider(feed, 'Phase 3 — Scene Deck Generated');
    const sys = { key: 'system', name: 'Room Summary', initials: '◈', role: 'Compiled Position', cls: 'writer-system' };
    await addThinking(feed, sys); await wait(1800);
    removeThinking(feed);
    await addMessage(feed, sys,
        `The room has produced a 10-scene deck built from your treatment, structure, characters, theme, and world. Each scene specifies Location, Time, Characters Present, Scene Goal, Conflict, and Outcome. Run Scene Analysis to flag weak scenes before approving the deck.`
    );

    await wait(500);
    const scenes = buildScenes();
    renderSceneCards(scenes);

    document.getElementById('sc-live-badge').style.display = 'none';
    document.getElementById('sc-input-area').style.display = 'none';
    document.getElementById('sc-status-dot').classList.remove('active');
    document.getElementById('sc-status-text').textContent = 'Scenes generated — run Scene Analysis to test.';
    _scRunning = false;
}

// ── Render Scene Cards ────────────────────────────────────────
function renderSceneCards(scenes) {
    const list = document.getElementById('sc-deck-list');
    list.innerHTML = '';
    window._scScenes = scenes;

    const countPill = document.getElementById('sc-count-pill');
    countPill.textContent = `${scenes.length} scenes`;
    countPill.style.display = 'inline';

    scenes.forEach((s, i) => {
        const card = document.createElement('div');
        card.className = 'sc-scene-card';
        card.id = `sc-card-${i}`;
        card.style.animationDelay = `${i * 0.06}s`;

        const charsHtml = s.characters.map(c => `<span class="sc-char-tag">${c}</span>`).join('');

        card.innerHTML = `
      <div class="sc-card-header">
        <div class="sc-num">${s.num}</div>
        <div class="sc-act-tag ${s.act}">${s.actLabel}</div>
        <div class="sc-location-time">${s.location}</div>
        <div class="sc-time-badge">${s.time}</div>
        <div class="sc-flag-dot" id="sc-dot-${i}"></div>
      </div>
      <div class="sc-fields">
        <div class="sc-field"><div class="sc-field-label">Characters</div><div class="sc-field-value sc-chars-list">${charsHtml}</div></div>
        <div class="sc-field"><div class="sc-field-label">Scene Goal</div><div class="sc-field-value">${s.goal}</div></div>
        <div class="sc-field"><div class="sc-field-label">Conflict</div><div class="sc-field-value">${s.conflict}</div></div>
        <div class="sc-field"><div class="sc-field-label">Outcome</div><div class="sc-field-value">${s.outcome}</div></div>
      </div>`;
        list.appendChild(card);
    });

    // Auto-run analysis
    setTimeout(() => analyzeScenes(), 800);
}

// ── Scene Analysis Engine ─────────────────────────────────────
function scoreScene(s) {
    const allText = (s.goal + ' ' + s.conflict + ' ' + s.outcome).toLowerCase();

    // Necessity — does this scene do something only it can?
    const hasFunction = /establish|introduce|reveal|force|confront|discover|escalate|resolve|commit|converge/.test(allText);
    const necessary = hasFunction ? 8 : 5;

    // Story Movement — does the outcome change something?
    const hasChange = /now|shifts|begins|ends|loses|gains|understands|decides|crosses|leaves|arrives/.test(s.outcome.toLowerCase());
    const moves = hasChange ? 9 : 6;

    // Conflict — is there friction?
    const hasConflict = s.conflict.length > 30 && !/none|no conflict/.test(s.conflict.toLowerCase());
    const conflictScore = hasConflict ? 8 : 4;

    const overall = Math.round((necessary + moves + conflictScore) / 3);
    return { overall, necessary, moves, conflictScore };
}

function analyzeScenes() {
    const scenes = window._scScenes;
    if (!scenes) return;

    const sceneScores = scenes.map(s => ({ ...s, scores: scoreScene(s) }));
    const avgScore = Math.round(sceneScores.reduce((a, s) => a + s.scores.overall, 0) / sceneScores.length);
    const weakScenes = sceneScores.filter(s => s.scores.overall < 7);
    const warnScenes = sceneScores.filter(s => s.scores.overall >= 7 && s.scores.overall < 8);

    // Color code dots on cards
    sceneScores.forEach((s, i) => {
        const dot = document.getElementById(`sc-dot-${i}`);
        const card = document.getElementById(`sc-card-${i}`);
        if (!dot || !card) return;
        if (s.scores.overall < 7) { dot.className = 'sc-flag-dot weak'; card.classList.add('weak'); }
        else if (s.scores.overall < 8) { dot.className = 'sc-flag-dot warn'; card.classList.add('strong'); }
        else { dot.className = 'sc-flag-dot ok'; card.classList.add('strong'); }
    });

    // Show results
    document.getElementById('sc-testing-empty').style.display = 'none';
    document.getElementById('sc-testing-results').style.display = 'flex';
    document.getElementById('sc-test-meta').textContent = `${scenes.length} scenes · ${weakScenes.length} flagged`;

    const circle = document.getElementById('sc-score-circle');
    const circ = 150.8;
    document.getElementById('sc-score-number').textContent = avgScore;
    let cls = 'poor', vt = 'Deck Needs Work', vc = '#e05555';
    if (avgScore >= 8) { cls = 'excellent'; vt = 'Strong Deck'; vc = 'var(--gold)'; }
    else if (avgScore >= 6) { cls = 'good'; vt = 'Good — Review Flags'; vc = 'var(--visionary)'; }
    else if (avgScore >= 4) { cls = 'fair'; vt = 'Fair — Improve'; vc = '#e09955'; }
    circle.className = `score-fill ${cls}`;
    const ve = document.getElementById('sc-score-verdict');
    ve.textContent = vt; ve.style.color = vc;
    setTimeout(() => { circle.style.strokeDashoffset = circ - (avgScore / 10) * circ; }, 50);

    // Flag list
    const flagList = document.getElementById('sc-flag-list');
    flagList.innerHTML = '';
    if (weakScenes.length === 0 && warnScenes.length === 0) {
        flagList.innerHTML = '<div class="sw-item"><div class="sw-dot s"></div><span>All scenes pass the necessity, movement, and conflict checks.</span></div>';
    }
    [...weakScenes, ...warnScenes].forEach(s => {
        const item = document.createElement('div');
        const cls2 = s.scores.overall < 7 ? 'weak-flag' : 'warn-flag';
        item.className = `sc-flag-item ${cls2}`;
        let reasons = [];
        if (s.scores.necessary < 7) reasons.push('purpose unclear');
        if (s.scores.moves < 7) reasons.push('outcome doesn\'t change anything');
        if (s.scores.conflictScore < 7) reasons.push('conflict underdeveloped');
        item.innerHTML = `<div class="sc-flag-scene-num">Sc.${s.num}</div><div class="sc-flag-text">${s.location} — ${reasons.join(', ')}</div>`;
        flagList.appendChild(item);
    });

    // SW Section
    const sw = document.getElementById('sc-sw-section');
    sw.innerHTML = '';
    const strengths = [];
    const weaknesses = [];
    if (weakScenes.length === 0) strengths.push('All 10 scenes pass the Scene Test — none are gratuitous.');
    if (avgScore >= 8) strengths.push('Conflict is consistent across the deck — every scene has friction.');
    if (weakScenes.length > 0) weaknesses.push(`${weakScenes.length} scene(s) flagged as weak — review the flagged cards (red dots).`);
    if (warnScenes.length > 0) weaknesses.push(`${warnScenes.length} scene(s) could be sharper — review amber-flagged cards.`);
    if (strengths.length === 0) strengths.push('The deck has a coherent structure covering all three acts.');
    if (weaknesses.length === 0) weaknesses.push('No significant weaknesses detected in the scene deck.');

    const sb = document.createElement('div'); sb.className = 'sw-block';
    sb.innerHTML = `<div class="sw-label strength">Strengths</div>` + strengths.map(t => `<div class="sw-item"><div class="sw-dot s"></div><span>${t}</span></div>`).join('');
    const wb = document.createElement('div'); wb.className = 'sw-block';
    wb.innerHTML = `<div class="sw-label weakness">Weaknesses</div>` + weaknesses.map(t => `<div class="sw-item"><div class="sw-dot w"></div><span>${t}</span></div>`).join('');
    sw.appendChild(sb); sw.appendChild(wb);

    // Improvement Loop
    const imp = document.getElementById('sc-improvement-section');
    imp.style.display = weakScenes.length > 0 ? 'flex' : 'none';
    if (weakScenes.length > 0) {
        const impList = document.getElementById('sc-improvement-list');
        impList.innerHTML = '';
        weakScenes.slice(0, 3).forEach((s, i) => {
            let fix = '';
            if (s.scores.necessary < 7) fix = `Scene ${s.num} (${s.location}): clarify its unique function — what happens here that cannot happen in any other scene?`;
            else if (s.scores.moves < 7) fix = `Scene ${s.num} (${s.location}): rewrite the Outcome field so something is definitively different by the end of the scene.`;
            else fix = `Scene ${s.num} (${s.location}): strengthen the Conflict field — add a specific point of friction between what the character wants and what the scene provides.`;
            const c = document.createElement('div');
            c.className = 'improvement-card'; c.style.animationDelay = `${i * 0.1}s`;
            c.innerHTML = `<div class="improvement-text">${fix}</div>`;
            impList.appendChild(c);
        });
    }

    document.getElementById('sc-testing-actions').style.display = 'flex';
    document.getElementById('sc-status-text').textContent = weakScenes.length > 0
        ? `${weakScenes.length} scene(s) flagged — review before approving.`
        : 'Scene deck passed analysis — ready to approve.';
}

function approveScenesAndContinue() {
    const scenes = window._scScenes;
    if (!scenes) return;
    StoreBrain.lockScenes(scenes);
    renderStorySummary();
    syncBrainUI();
    document.getElementById('sc-status-text').textContent = `${scenes.length} scenes approved and locked in Story Brain.`;
    document.getElementById('sc-status-dot').classList.add('active');
    const actionsDiv = document.getElementById('sc-testing-actions');
    actionsDiv.innerHTML = `<button class="proceed-btn" onclick="goToNextStageFromScenes()">Proceed to Step 8 →</button>`;
}

// [Phase F] goToNextStageFromScenes is defined below in Stage 8.5 Phase F section.
// The definition below overrides this placeholder.

// ── renderStorySummary: Scenes Extension ──────────────────────
const _origRenderSummarySc = renderStorySummary;
function renderStorySummary() {
    _origRenderSummarySc();
    if (!StoreBrain.hasScenes()) return;
    const filled = document.getElementById('summary-filled');
    if (!filled) return;
    let row = document.getElementById('summary-scenes-row');
    if (!row) {
        row = document.createElement('div');
        row.id = 'summary-scenes-row'; row.className = 'summary-row';
        row.innerHTML = `<div class="summary-label">SCENES</div><div class="summary-scenes-compact" id="summary-scenes-list"></div>`;
        const dec = document.getElementById('summary-decisions');
        if (dec) filled.insertBefore(row, dec); else filled.appendChild(row);
    }
    const scList = document.getElementById('summary-scenes-list');
    scList.innerHTML = '';
    StoreBrain.scenes.forEach(s => {
        const pill = document.createElement('div');
        pill.className = 'summary-scene-pill';
        pill.innerHTML = `<span>${s.num}</span>${s.location.split(' ')[0]}`;
        scList.appendChild(pill);
    });
}

// Enter key wiring
document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('sc-prompt');
    if (el) el.addEventListener('keydown', e => { if (e.key === 'Enter') startSceneDiscussion(); });
});

// ═══════════════════════════════════════════════════════════════
// STEP 8 — SCRIPT WRITING ENGINE
// ═══════════════════════════════════════════════════════════════

// ── StoreBrain: Script Extensions ────────────────────────────
StoreBrain.scriptScenes = {};
StoreBrain.lockScript = function (idx, script) {
    this.scriptScenes[idx] = { ...script, approved: true };
    this.saveDecision('scene_script_approved', { scene: idx + 1 });
    return this;
};
StoreBrain.allScenesScripted = function () {
    return this.scenes.length > 0 && Object.keys(this.scriptScenes).length >= this.scenes.length;
};

// [Phase J] Scorecard defaults injected into each script entry on generation.
// scorecard is null until scoreScene(idx) runs after generateSceneScript().
// Fields: dramatic, character, dialogue, pacing, thematic, craft, composite, flags, scoredAt
// projectScore lives here, updated by scoreProject() after each scene is scored.
StoreBrain.projectScore = {
    composite:   null,
    dimensions:  { dramatic: null, character: null, dialogue: null,
                   pacing: null, thematic: null, craft: null },
    weakest:     null,
    strongest:   null,
    scoredAt:    null,
};

// ── Navigation ────────────────────────────────────────────────
let _swCurrentScene = null;

function goToScriptStage() {
    const idea = StoreBrain.selectedIdea;
    document.getElementById('sw-project-name').textContent = StoreBrain.projectTitle;
    document.getElementById('sw-badge').textContent =
        `${StoreBrain.projectType === 'short' ? 'Short Film' : 'Feature'} \u00b7 ${StoreBrain.genre}`;
    document.getElementById('sw-brain-text').textContent = `Brain \u2014 "${idea ? idea.title : ''}"`;
    updateScriptProgress();
    renderSceneNavigator();
    document.getElementById('sw-screenplay').innerHTML =
        `<div class="options-empty"><div class="empty-icon">\u270e</div><p>Select a scene from the navigator<br/>to generate its screenplay.</p></div>`;
    document.getElementById('sw-discussion-feed').innerHTML = '';
    document.getElementById('sw-testing-empty').style.display = 'flex';
    document.getElementById('sw-testing-results').style.display = 'none';
    document.getElementById('sw-status-dot').classList.remove('active');

    // [S8] Show pacing approval status when curve exists
    const pacingDone = StoreBrain.hasPacingCurve();
    document.getElementById('sw-status-text').textContent = pacingDone
        ? 'Pacing approved \u00b7 select a scene to write.'
        : 'Ready \u2014 select a scene to write.';

    document.getElementById('sw-live-badge').style.display = 'none';
    showScreen('screen-script');
    _swCurrentScene = null;

    // [S1] Restore export button if all scenes already scripted
    _maybeShowExportBtn();
}

function goToScenesStageFromPacing() { showScreen('screen-scenes'); }
function goToScenesStageFromScript() { showScreen('screen-scenes'); }


function goToNextStageFromScenes() {
    if (!StoreBrain.hasScenes()) {
        document.getElementById('sc-status-text').textContent = 'Approve scenes first.';
        return;
    }
    // [Phase F] Route through Stage 8.5 — Pacing — before Script
    goToPacingStage();
}

// ═══════════════════════════════════════════════════════════════
// STEP 8.5 PHASE F — NAVIGATION + READ-ONLY RENDER
// ═══════════════════════════════════════════════════════════════

function goToPacingStage() {
    // ── Guard: scenes must exist ──────────────────────────────
    if (!StoreBrain.hasScenes()) {
        console.warn('[Phase F] goToPacingStage: no scenes — aborting.');
        return;
    }

    const idea     = StoreBrain.selectedIdea;
    const bp       = StoreBrain.sceneBlueprint;
    const scenes   = StoreBrain.scenes;
    const sceneMap = StoreBrain.sceneMap;

    // ── Populate header ───────────────────────────────────────
    document.getElementById('pc-project-name').textContent = StoreBrain.projectTitle;
    document.getElementById('pc-badge').textContent =
        `${StoreBrain.projectType === 'short' ? 'Short Film' : 'Feature'} · ${StoreBrain.genre}`;
    document.getElementById('pc-brain-text').textContent =
        `Brain — "${idea ? idea.title : ''}"`;

    // ── Context bar ───────────────────────────────────────────
    const rhythm = StoreBrain.pacingProfile.rhythm || 'balanced';
    const totalSc = bp ? bp.totalScenes : scenes.length;
    document.getElementById('pc-context-text').textContent =
        `${totalSc} scenes · ${rhythm} rhythm${bp ? ` · ${(bp.actDistribution||[]).join('/')}` : ''}`;

    // ── Build curve from current Brain state ─────────────────
    // If already approved use stored curve; otherwise auto-generate a draft.
    let curve;
    if (StoreBrain.hasPacingCurve()) {
        curve = StoreBrain.pacingProfile.tensionCurve;
    } else {
        curve = buildTensionCurve(scenes, sceneMap, bp);
    }

    // ── Right panel summary ───────────────────────────────────
    _pcRenderSummaryPanel(curve, rhythm);

    // ── Center: SVG graph ─────────────────────────────────────
    _pcRenderGraph(curve, bp);

    // ── Center: slot rows ─────────────────────────────────────
    _pcRenderSlotRows(curve, scenes, sceneMap);

    // ── Count pill ────────────────────────────────────────────
    const pill = document.getElementById('pc-count-pill');
    pill.textContent = `${curve.length} scenes`;
    pill.style.display = 'inline';

    document.getElementById('pc-status-text').textContent =
        StoreBrain.hasPacingCurve()
            ? `Approved curve loaded — ${curve.length} scenes.`
            : `Auto-generated curve — ${curve.length} scenes. Review below.`;

    showScreen('screen-pacing');
}

// ── Right-panel summary ───────────────────────────────────────
function _pcRenderSummaryPanel(curve, rhythm) {
    if (!curve || !curve.length) return;

    const varScore = _computeVariationScore(curve);
    const restIdxs = curve.filter(e => e.isRestBeat).map(e => e.sceneIndex + 1);
    const peakIdxs = curve.filter(e => e.tensionScore >= 9).map(e => e.sceneIndex + 1);

    // Variation score
    document.getElementById('pc-var-score').textContent = varScore.toFixed(2);

    const badge     = document.getElementById('pc-var-badge');
    const badgeCls  = varScore >= 0.65 && varScore <= 0.85 ? 'green'
                    : varScore >= 0.40 ? 'yellow' : 'red';
    const badgeLbl  = varScore >= 0.65 && varScore <= 0.85 ? '✓ Healthy'
                    : varScore < 0.40  ? '⚠ Flat'
                    : '⚠ Volatile';
    badge.className = `pc-var-score-badge ${badgeCls}`;
    badge.textContent = badgeLbl;

    // Rhythm
    const rhythmMap = { balanced: 'Balanced', urgent: 'Urgent', contemplative: 'Contemplative' };
    document.getElementById('pc-rhythm-display').textContent = rhythmMap[rhythm] || rhythm;

    // Rest beats
    document.getElementById('pc-rest-display').textContent =
        restIdxs.length ? `Sc ${restIdxs.join(', ')}` : 'None';

    // Peak scenes
    document.getElementById('pc-peak-display').textContent =
        peakIdxs.length ? `Sc ${peakIdxs.join(', ')}` : 'None';
}

// ── SVG Tension Graph ─────────────────────────────────────────
function _pcRenderGraph(curve, bp) {
    const svg = document.getElementById('pc-tension-svg');
    if (!svg || !curve || !curve.length) return;

    const W = 600, H = 160;
    const PAD_X = 20, PAD_Y = 14;
    const innerW = W - PAD_X * 2;
    const innerH = H - PAD_Y * 2;
    const n = curve.length;

    const xPos = i => PAD_X + (n > 1 ? i / (n - 1) : 0.5) * innerW;
    const yPos = score => PAD_Y + (1 - (score - 1) / 9) * innerH;

    // Act boundaries
    const actDividers = [];
    if (bp && bp.actDistribution) {
        const [a1, a2] = bp.actDistribution;
        if (a1 > 0 && a1 < n) actDividers.push({ idx: a1, label: 'ACT 2' });
        if (a1 + a2 > 0 && a1 + a2 < n) actDividers.push({ idx: a1 + a2, label: 'ACT 3' });
    }

    // Build SVG path (smooth bezier)
    let path = '';
    curve.forEach((entry, i) => {
        const x = xPos(i);
        const y = yPos(entry.tensionScore);
        if (i === 0) {
            path += `M ${x} ${y}`;
        } else {
            const prev = curve[i - 1];
            const cx1 = xPos(i - 0.5);
            const cy1 = yPos(prev.tensionScore);
            const cx2 = xPos(i - 0.5);
            const cy2 = y;
            path += ` C ${cx1} ${cy1}, ${cx2} ${cy2}, ${x} ${y}`;
        }
    });

    const weightColor = { light: '#4a7cff', medium: '#4caf50', heavy: '#ff9800', peak: '#f44336' };

    let html = `
        <defs>
            <linearGradient id="pcGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%"   stop-color="#4a7cff"/>
                <stop offset="40%"  stop-color="#4caf50"/>
                <stop offset="75%"  stop-color="#ff9800"/>
                <stop offset="100%" stop-color="#f44336"/>
            </linearGradient>
        </defs>`;

    // Y-axis grid lines (scores 2, 4, 6, 8, 10)
    [2, 4, 6, 8, 10].forEach(score => {
        const y = yPos(score);
        html += `<line x1="${PAD_X}" y1="${y}" x2="${W - PAD_X}" y2="${y}"
                       stroke="rgba(255,255,255,0.05)" stroke-width="1"/>`;
        html += `<text x="${PAD_X - 3}" y="${y + 3}" text-anchor="end"
                       font-size="7" fill="rgba(255,255,255,0.2)">${score}</text>`;
    });

    // Act dividers
    actDividers.forEach(d => {
        const x = xPos(d.idx - 0.5);
        html += `<line x1="${x}" y1="${PAD_Y}" x2="${x}" y2="${H - PAD_Y}"
                       class="pc-act-line"/>`;
        html += `<text x="${x}" y="${H - 2}" class="pc-act-label-svg">${d.label}</text>`;
    });

    // Curve path
    html += `<path d="${path}" class="pc-curve-line"/>`;

    // Data points
    curve.forEach((entry, i) => {
        const x = xPos(i).toFixed(1);
        const y = yPos(entry.tensionScore).toFixed(1);
        const col = weightColor[entry.weight] || '#888';

        if (entry.isRestBeat) {
            html += `<circle cx="${x}" cy="${y}" r="5"
                              class="pc-dot-rest" stroke="${col}"/>`;
        } else {
            html += `<circle cx="${x}" cy="${y}" r="5"
                              fill="${col}" class="pc-dot ${entry.weight}"
                              opacity="0.9"/>`;
        }
        // Score label on high-weight points
        if (entry.weight === 'heavy' || entry.weight === 'peak') {
            html += `<text x="${x}" y="${parseFloat(y) - 8}" text-anchor="middle"
                           font-size="8" fill="${col}" font-weight="700">
                           ${entry.tensionScore}</text>`;
        }
    });

    svg.innerHTML = html;
}

// ── Slot rows ─────────────────────────────────────────────────
function _pcRenderSlotRows(curve, scenes, sceneMap) {
    const list = document.getElementById('pc-slot-list');
    if (!list || !curve || !curve.length) return;
    list.innerHTML = '';

    let lastAct = null;
    const actLabels = { act1: 'ACT 1', act2: 'ACT 2', act3: 'ACT 3' };
    const slopeTxt  = { rising: '↑', falling: '↓', peak: '▲', flat: '→' };
    const weightColor = { light: '#4a7cff', medium: '#4caf50', heavy: '#ff9800', peak: '#f44336' };

    curve.forEach((entry, i) => {
        const slot  = sceneMap[i] || {};
        const scene = scenes[i]   || {};
        const act   = slot.act    || scene.act || 'act1';

        // Act divider
        if (act !== lastAct) {
            lastAct = act;
            const div = document.createElement('div');
            div.className = 'pc-act-divider';
            div.innerHTML =
                `<div class="pc-act-divider-line"></div>` +
                `<div class="pc-act-divider-label">${actLabels[act] || act.toUpperCase()}</div>` +
                `<div class="pc-act-divider-line"></div>`;
            list.appendChild(div);
        }

        const label      = slot.anchorLabel || scene.goal || `Scene ${i + 1}`;
        const chars      = (slot.suggestedChars || []).slice(0, 2).join(', ');
        const loc        = slot.suggestedLocation || scene.location || '';
        const isAnchor   = slot.isStructureAnchor || false;
        const anchorKey  = slot.anchor || 'freebeat';
        const anchorName = {
            opening:'Opening', inciting:'Inciting', midpoint:'Midpoint',
            darkNight:'Dark Night', climax:'Climax', resolution:'Resolution',
        }[anchorKey] || '';
        const score      = entry.tensionScore;
        const col        = weightColor[entry.weight] || '#888';

        // [Phase G] Anchor badge — always visible, even during slider edit
        const anchorBadgeHtml = isAnchor && anchorName
            ? `<span class="pc-slot-anchor-badge">${anchorName}</span>`
            : '';

        const restTag = entry.isRestBeat
            ? `<span class="pc-rest-tag">Rest</span>` : '';

        // [Phase G] Determine if anchor scene — rest toggle disabled for pure anchors
        const disableRest = ['midpoint','climax','darkNight','inciting'].includes(anchorKey);

        const row = document.createElement('div');
        row.className = `pc-slot-row ${entry.weight}`;
        row.id = `pc-row-${i}`;
        row.style.animationDelay = `${i * 0.03}s`;
        row.style.flexDirection = 'column';
        row.style.alignItems    = 'stretch';

        row.innerHTML =
            // Top line: num + score + info + slope
            `<div style="display:flex;align-items:center;gap:8px;">` +
                `<div class="pc-slot-num">${i + 1}</div>` +
                `<div class="pc-slot-score live" id="pcs-${i}" style="color:${col}">${score}</div>` +
                `<div class="pc-slot-info">` +
                    `<div class="pc-slot-label">${label}</div>` +
                    `<div class="pc-slot-meta-row">` +
                        (loc   ? `<span class="pc-slot-tag">${loc}</span>`   : '') +
                        (chars ? `<span class="pc-slot-tag">${chars}</span>` : '') +
                        anchorBadgeHtml +
                        restTag +
                    `</div>` +
                `</div>` +
                `<div class="pc-slope-badge ${entry.slope}" id="pcsl-${i}">${slopeTxt[entry.slope] || '→'}</div>` +
            `</div>` +
            // [Phase G] Slider row
            `<div class="pc-edit-row">` +
                `<input type="range" min="1" max="10" value="${score}"` +
                    ` class="pc-slider" id="pcslider-${i}"` +
                    ` oninput="_pcSetSliderScore(${i}, +this.value)"` +
                `/>` +
                `<div class="pc-slider-val" id="pcsv-${i}">${score}</div>` +
            `</div>` +
            // [Phase G] Rest beat toggle
            `<div class="pc-rest-row">` +
                `<input type="checkbox" class="pc-rest-cb" id="pcrest-${i}"` +
                    ` ${entry.isRestBeat ? 'checked' : ''}` +
                    ` ${disableRest ? 'disabled' : ''}` +
                    ` onchange="_pcSetRestBeat(${i}, this.checked)"` +
                `/>` +
                `<label for="pcrest-${i}" class="pc-rest-label">` +
                    `<span class="pc-rest-indicator"></span>` +
                    `${disableRest ? 'Rest beat (locked — anchor scene)' : 'Mark as rest beat'}` +
                `</label>` +
            `</div>`;

        list.appendChild(row);
    });
}

// ═══════════════════════════════════════════════════════════════
// STEP 8.5 PHASE G — DRAFT EDITING ENGINE
// All mutations go to window._pcDraftCurve only.
// Nothing writes to StoreBrain.pacingProfile.tensionCurve until Phase I.
// ═══════════════════════════════════════════════════════════════

// ── Draft init ───────────────────────────────────────────────
// Deep-copies the auto-generated (or approved) curve into the local draft.
// Called by goToPacingStage() after building/loading the curve.
function _pcInitDraft(curve) {
    window._pcDraftCurve   = JSON.parse(JSON.stringify(curve));
    window._pcDraftRhythm  = StoreBrain.pacingProfile.rhythm || 'balanced';
}

// ── Refresh all — called after every edit ────────────────────
function _pcRefreshAll() {
    const draft = window._pcDraftCurve;
    const bp    = StoreBrain.sceneBlueprint;
    if (!draft) return;

    _pcRenderGraph(draft, bp);
    _pcRenderSummaryPanel(draft, window._pcDraftRhythm);
    _pcRefreshRhythmButtons(window._pcDraftRhythm);

    // [Phase H] flags + health
    const flags = _pcDetectPacingProblems(draft);
    _pcRenderFlags(flags);

    const varScore = _computeVariationScore(draft);
    const health   = varScore >= 0.65 && varScore <= 0.85 ? '✅ Healthy'
                   : varScore < 0.40  ? '⚠️ Flat curve'
                                      : '⚠️ High volatility';
    document.getElementById('pc-status-text').textContent =
        `${health} · ${draft.length} scenes · var ${varScore.toFixed(2)}`;
}

// ── Per-scene tension slider ──────────────────────────────────
function _pcSetSliderScore(idx, score) {
    const draft = window._pcDraftCurve;
    if (!draft || !draft[idx]) return;

    const clamped  = Math.max(1, Math.min(10, score));
    const entry    = draft[idx];
    entry.tensionScore   = clamped;
    entry.weight         = _pcWeightFromScore(clamped);
    entry.promptModifier = _pcPromptFromScore(clamped);
    entry.userOverride   = true;

    // Rest beat auto-update: if score drops to ≤ 2 → mark rest
    if (clamped <= 2) entry.isRestBeat = true;

    // Recompute slope relative to neighbours
    entry.slope = _pcRecomputeSlope(draft, idx);
    if (idx + 1 < draft.length) draft[idx + 1].slope = _pcRecomputeSlope(draft, idx + 1);

    // Live DOM updates (no full re-render — avoids losing slider focus)
    const weightColor = { light: '#4a7cff', medium: '#4caf50', heavy: '#ff9800', peak: '#f44336' };
    const col = weightColor[entry.weight] || '#888';

    const scoreEl = document.getElementById(`pcs-${idx}`);
    if (scoreEl) { scoreEl.textContent = clamped; scoreEl.style.color = col; }

    const valEl = document.getElementById(`pcsv-${idx}`);
    if (valEl) valEl.textContent = clamped;

    // Update slope badge
    const slopeTxt = { rising: '↑', falling: '↓', peak: '▲', flat: '→' };
    const slopeEl  = document.getElementById(`pcsl-${idx}`);
    if (slopeEl) {
        slopeEl.textContent = slopeTxt[entry.slope] || '→';
        slopeEl.className   = `pc-slope-badge ${entry.slope}`;
    }
    if (idx + 1 < draft.length) {
        const nextSlopeEl = document.getElementById(`pcsl-${idx + 1}`);
        const nextSlope   = draft[idx + 1].slope;
        if (nextSlopeEl) {
            nextSlopeEl.textContent = slopeTxt[nextSlope] || '→';
            nextSlopeEl.className   = `pc-slope-badge ${nextSlope}`;
        }
    }

    // Row weight class
    const rowEl = document.getElementById(`pc-row-${idx}`);
    if (rowEl) rowEl.className = `pc-slot-row ${entry.weight}`;

    // Full graph + summary refresh (light operation)
    _pcRefreshAll();
}

// ── Rest beat toggle ──────────────────────────────────────────
function _pcSetRestBeat(idx, checked) {
    const draft = window._pcDraftCurve;
    if (!draft || !draft[idx]) return;

    const entry       = draft[idx];
    entry.isRestBeat  = checked;
    entry.userOverride = true;

    if (checked) {
        // Enforce score cap for rest beats
        const cappedScore    = Math.min(entry.tensionScore, 3);
        entry.tensionScore   = cappedScore;
        entry.weight         = _pcWeightFromScore(cappedScore);
        entry.promptModifier = _pcPromptFromScore(cappedScore);
        entry.slope          = _pcRecomputeSlope(draft, idx);

        // Sync slider to capped value
        const sliderEl = document.getElementById(`pcslider-${idx}`);
        if (sliderEl) sliderEl.value = cappedScore;
        const valEl = document.getElementById(`pcsv-${idx}`);
        if (valEl) valEl.textContent = cappedScore;
        const scoreEl = document.getElementById(`pcs-${idx}`);
        if (scoreEl) {
            scoreEl.textContent = cappedScore;
            scoreEl.style.color = '#4a7cff';
        }
        const rowEl = document.getElementById(`pc-row-${idx}`);
        if (rowEl) rowEl.className = `pc-slot-row light`;
    }

    _pcRefreshAll();
}

// ── Local rhythm override ─────────────────────────────────────
// Rebuilds the draft curve from scratch using the new rhythm,
// preserving userOverride entries.
function _pcSetRhythmOverride(rhythm) {
    const scenes   = StoreBrain.scenes;
    const sceneMap = StoreBrain.sceneMap;
    const bp       = StoreBrain.sceneBlueprint
        ? { ...StoreBrain.sceneBlueprint, rhythm }
        : { totalScenes: scenes.length, actDistribution: [3,5,2], rhythm };

    // Build a fresh auto curve with new rhythm
    const freshCurve = buildTensionCurve(scenes, sceneMap, bp);

    // Preserve userOverride slots
    const prev = window._pcDraftCurve || [];
    freshCurve.forEach((entry, i) => {
        if (prev[i] && prev[i].userOverride) {
            entry.tensionScore   = prev[i].tensionScore;
            entry.weight         = prev[i].weight;
            entry.promptModifier = prev[i].promptModifier;
            entry.isRestBeat     = prev[i].isRestBeat;
            entry.userOverride   = true;
        }
        entry.slope = _pcRecomputeSlope(freshCurve, i);
    });

    window._pcDraftCurve  = freshCurve;
    window._pcDraftRhythm = rhythm;

    // Re-render slot rows with new data
    _pcRenderSlotRows(freshCurve, scenes, sceneMap);
    _pcRefreshAll();
}

function _pcRefreshRhythmButtons(rhythm) {
    ['balanced','urgent','contemplative'].forEach(r => {
        const btn = document.getElementById(`pcr-${r}`);
        if (btn) btn.classList.toggle('active', r === rhythm);
    });
    const disp = document.getElementById('pc-rhythm-display');
    if (disp) disp.textContent = { balanced:'Balanced', urgent:'Urgent', contemplative:'Contemplative' }[rhythm] || rhythm;
}

// ── Helpers ───────────────────────────────────────────────────
function _pcWeightFromScore(score) {
    return score <= 3 ? 'light' : score <= 6 ? 'medium' : score <= 8 ? 'heavy' : 'peak';
}

function _pcPromptFromScore(score) {
    return score <= 3 ? 'quiet'
         : score <= 5 ? 'building'
         : score <= 7 ? 'high-stakes'
         : score <= 8 ? 'escalating'
         : 'peak-intensity';
}

function _pcRecomputeSlope(curve, idx) {
    if (idx === 0) return 'rising';
    const curr = curve[idx]?.tensionScore;
    const prev = curve[idx - 1]?.tensionScore;
    if (curr === undefined || prev === undefined) return 'flat';
    if (curr >= 9)         return 'peak';
    if (curr > prev + 1)   return 'rising';
    if (curr < prev - 1)   return 'falling';
    return 'flat';
}

// ═══════════════════════════════════════════════════════════════
// STEP 8.5 PHASE H — PACING ANALYSIS + AUTO-BALANCE
// All operations on window._pcDraftCurve only.
// Nothing writes to StoreBrain until Phase I.
// ═══════════════════════════════════════════════════════════════

/**
 * _pcDetectPacingProblems(curve)
 * Pure analysis — does NOT mutate the curve.
 * Returns an array of PacingFlag objects:
 *   { type, severity ('warn'|'info'), message, sceneRefs: [idx,...] }
 */
function _pcDetectPacingProblems(curve) {
    if (!curve || curve.length < 2) return [];
    const flags = [];

    // ─ 1. Flat zone: 3+ consecutive scenes within ±1 ────────────────
    let flatRun = [0];
    for (let i = 1; i < curve.length; i++) {
        if (Math.abs(curve[i].tensionScore - curve[i-1].tensionScore) <= 1) {
            flatRun.push(i);
        } else {
            if (flatRun.length >= 3) {
                flags.push({
                    type: 'flat-zone', severity: 'warn',
                    message: `Flat zone: Sc ${flatRun[0]+1}–${flatRun[flatRun.length-1]+1} — scores plateau for ${flatRun.length} scenes.`,
                    sceneRefs: [...flatRun],
                });
            }
            flatRun = [i];
        }
    }
    if (flatRun.length >= 3) {
        flags.push({
            type: 'flat-zone', severity: 'warn',
            message: `Flat zone: Sc ${flatRun[0]+1}–${flatRun[flatRun.length-1]+1} — scores plateau for ${flatRun.length} scenes.`,
            sceneRefs: [...flatRun],
        });
    }

    // ─ 2. Double peak: 2 consecutive scenes at score ≥ 9 ───────────
    for (let i = 0; i < curve.length - 1; i++) {
        if (curve[i].tensionScore >= 9 && curve[i+1].tensionScore >= 9) {
            flags.push({
                type: 'double-peak', severity: 'warn',
                message: `Double peak: Sc ${i+1} and ${i+2} both at ≥ 9 — consider lowering one.`,
                sceneRefs: [i, i+1],
            });
        }
    }

    // ─ 3. Early peak: climax-level tension in Act 1 ─────────────
    const act1Scenes = curve.filter((_, i) => {
        const slot = StoreBrain.sceneMap[i] || {};
        return (slot.act || 'act1') === 'act1';
    });
    act1Scenes.forEach(entry => {
        if (entry.tensionScore >= 9) {
            flags.push({
                type: 'early-peak', severity: 'warn',
                message: `Early peak: Sc ${entry.sceneIndex+1} at ${entry.tensionScore} in Act 1 — may deflate later climax.`,
                sceneRefs: [entry.sceneIndex],
            });
        }
    });

    // ─ 4. Missing rest before Act 3 ─────────────────────────
    const act3Start = curve.findIndex((_, i) => (StoreBrain.sceneMap[i]?.act || '') === 'act3');
    if (act3Start > 1) {
        const preAct3Window = curve.slice(Math.max(0, act3Start - 3), act3Start);
        const hasRest = preAct3Window.some(e => e.isRestBeat || e.tensionScore <= 3);
        if (!hasRest) {
            flags.push({
                type: 'missing-rest', severity: 'warn',
                message: `Missing rest before Act 3 (Sc ${act3Start-2}–${act3Start}) — add a rest beat before the climax.`,
                sceneRefs: [act3Start - 1],
            });
        }
    }

    // ─ 5. No escalation: Act 2 avg ≤ Act 1 avg ─────────────────
    const getActScores = act => curve
        .filter((_, i) => (StoreBrain.sceneMap[i]?.act || 'act1') === act)
        .map(e => e.tensionScore);
    const avg = arr => arr.length ? arr.reduce((a,b) => a+b,0) / arr.length : 0;

    const act1Avg = avg(getActScores('act1'));
    const act2Avg = avg(getActScores('act2'));
    if (act1Avg > 0 && act2Avg > 0 && act2Avg <= act1Avg) {
        flags.push({
            type: 'no-escalation', severity: 'warn',
            message: `No escalation: Act 2 avg (${act2Avg.toFixed(1)}) ≤ Act 1 avg (${act1Avg.toFixed(1)}) — story may feel flat.`,
            sceneRefs: [],
        });
    }

    // ─ 6. Variation score health ─────────────────────────────
    const varScore = _computeVariationScore(curve);
    if (varScore < 0.40) {
        flags.push({
            type: 'low-variation', severity: 'info',
            message: `Variation score ${varScore.toFixed(2)} is below 0.40 — curve is very flat. Consider raising midpoint or climax.`,
            sceneRefs: [],
        });
    } else if (varScore > 0.85) {
        flags.push({
            type: 'high-variation', severity: 'info',
            message: `Variation score ${varScore.toFixed(2)} is above 0.85 — curve is volatile. Auto-Balance can smooth it.`,
            sceneRefs: [],
        });
    }

    return flags;
}

/**
 * _pcRenderFlags(flags)
 * Renders analysis flags into #pc-flags-list.
 * Advisory only — does not block approval.
 */
function _pcRenderFlags(flags) {
    const el = document.getElementById('pc-flags-list');
    if (!el) return;

    if (!flags || flags.length === 0) {
        el.innerHTML =
            `<div class="pc-flag pc-flag-ok">
                <span class="pc-flag-icon">✅</span>
                <span class="pc-flag-msg">No pacing issues detected.</span>
            </div>`;
        return;
    }

    el.innerHTML = flags.map(f => {
        const iconMap = {
            'flat-zone':      '──',
            'double-peak':    '▲▲',
            'early-peak':     '⚡',
            'missing-rest':   '⏸',
            'no-escalation':  '↘',
            'low-variation':  '□',
            'high-variation': '■',
        };
        const icon = iconMap[f.type] || '⚠';
        const cls  = f.severity === 'warn' ? 'pc-flag-warn' : 'pc-flag-info';
        return  `<div class="pc-flag ${cls}">
                    <span class="pc-flag-icon">${icon}</span>
                    <span class="pc-flag-msg">${f.message}</span>
                </div>`;
    }).join('');
}

/**
 * _pcAutoBalance()
 * One-click smoothing pass on _pcDraftCurve.
 * Stores pre-balance snapshot in window._pcPreBalanceCurve for undo.
 * Operations (in order):
 *   1. Reduce consecutive peaks: lower the first of two adjacent ≥ 9 scores by 1
 *   2. Raise bridge scenes in flat zones: +1 if surrounded by higher scenes
 *   3. Insert rest beat before Act 3 if missing
 * Does NOT write to StoreBrain.
 */
function _pcAutoBalance() {
    const draft = window._pcDraftCurve;
    if (!draft || draft.length < 2) return;

    // Save undo snapshot
    window._pcPreBalanceCurve = JSON.parse(JSON.stringify(draft));

    const map = StoreBrain.sceneMap;

    // Pass 1: reduce double peaks
    for (let i = 0; i < draft.length - 1; i++) {
        if (draft[i].tensionScore >= 9 && draft[i+1].tensionScore >= 9) {
            draft[i].tensionScore = 8;
            draft[i].weight       = _pcWeightFromScore(8);
        }
    }

    // Pass 2: lift flat zones
    for (let i = 1; i < draft.length - 1; i++) {
        const prev = draft[i-1].tensionScore;
        const curr = draft[i].tensionScore;
        const next = draft[i+1].tensionScore;
        // Flat zone: curr is lowest of three, not a rest beat, not user-locked
        if (!draft[i].isRestBeat && !draft[i].userOverride &&
            curr < prev - 1 && curr < next - 1) {
            draft[i].tensionScore = Math.min(Math.round((prev + next) / 2), 10);
            draft[i].weight       = _pcWeightFromScore(draft[i].tensionScore);
        }
    }

    // Pass 3: insert rest beat before Act 3 if missing
    const act3Start = draft.findIndex((_, i) => (map[i]?.act || '') === 'act3');
    if (act3Start > 1) {
        const windowStart = Math.max(0, act3Start - 3);
        const preWindow   = draft.slice(windowStart, act3Start);
        const hasRest     = preWindow.some(e => e.isRestBeat || e.tensionScore <= 3);
        if (!hasRest) {
            // Find lowest-scoring non-anchor in window and mark as rest
            const candidates = draft
                .slice(windowStart, act3Start)
                .filter(e => !['climax','midpoint','darkNight'].includes(map[e.sceneIndex]?.anchor || ''))
                .sort((a,b) => a.tensionScore - b.tensionScore);
            if (candidates.length) {
                const restIdx = target.sceneIndex;
                draft[restIdx].isRestBeat     = true;
                draft[restIdx].tensionScore   = Math.min(draft[restIdx].tensionScore, 3);
                draft[restIdx].weight         = 'light';
                draft[restIdx].promptModifier = 'quiet';
            }
        }
    }

    // Recompute all slopes after modifications
    draft.forEach((_, i) => { draft[i].slope = _pcRecomputeSlope(draft, i); });
    draft.forEach(e => {
        if (!e.userOverride) e.promptModifier = _pcPromptFromScore(e.tensionScore);
    });

    const undoBtnR = document.getElementById('pc-undo-btn');
    if (undoBtnR) undoBtnR.style.display = '';
    const statusElR = document.getElementById('pc-status-text');
    if (statusElR) statusElR.textContent = 'Auto-Balance applied \u2014 review changes below.';

    _pcRenderSlotRows(draft, StoreBrain.scenes, StoreBrain.sceneMap);
    _pcRefreshAll();
}

function _pcUndoAutoBalance() {
    const snap = window._pcPreBalanceCurve;
    if (!snap) return;
    window._pcDraftCurve      = JSON.parse(JSON.stringify(snap));
    window._pcPreBalanceCurve = null;
    const undoBtnU = document.getElementById('pc-undo-btn');
    if (undoBtnU) undoBtnU.style.display = 'none';
    _pcRenderSlotRows(window._pcDraftCurve, StoreBrain.scenes, StoreBrain.sceneMap);
    _pcRefreshAll();
    const statusElU = document.getElementById('pc-status-text');
    if (statusElU) statusElU.textContent = 'Auto-Balance undone \u2014 previous draft restored.';
}

const _origGoToPacingStage = goToPacingStage;
function goToPacingStage() {
    _origGoToPacingStage();
    const curve = StoreBrain.hasPacingCurve()
        ? StoreBrain.pacingProfile.tensionCurve
        : buildTensionCurve(StoreBrain.scenes, StoreBrain.sceneMap, StoreBrain.sceneBlueprint);
    _pcInitDraft(curve);
    _pcRefreshRhythmButtons(window._pcDraftRhythm);
}

// ── Pacing Approval + Fix 3: explicit Continue button ────────
function approvePacingCurve() {
    const draft = window._pcDraftCurve;
    if (!draft || draft.length === 0) {
        const el = document.getElementById('pc-status-text');
        if (el) el.textContent = 'No draft curve found. Re-enter Stage 8.5.';
        return;
    }
    StoreBrain.lockPacingCurve(draft);
    StoreBrain.pacingProfile.rhythm = window._pcDraftRhythm || StoreBrain.pacingProfile.rhythm;

    const approveBtn = document.getElementById('pc-approve-btn');
    if (approveBtn) {
        approveBtn.classList.add('approved');
        const spans = approveBtn.querySelectorAll('span');
        if (spans[0]) spans[0].textContent = '\u2713 Pacing Approved';
        if (spans[1]) spans[1].textContent = '';
        approveBtn.disabled = true;
    }
    const dotA  = document.getElementById('pc-status-dot');
    const textA = document.getElementById('pc-status-text');
    if (dotA)  dotA.className = 'status-dot-approved';
    if (textA) {
        const pp = StoreBrain.pacingProfile;
        textA.textContent = `Pacing approved \u2014 ${draft.length} scenes \u00b7 ` +
            `variation ${pp.variationScore.toFixed(2)} \u00b7 ` +
            `${pp.peakScenes.length} peak${pp.peakScenes.length !== 1 ? 's' : ''}`;
    }
    // [Fix 3] Explicit continue — no auto-navigate
    const approveRow = document.getElementById('pc-approve-row');
    if (approveRow && !document.getElementById('pc-continue-btn')) {
        const continueBtn = document.createElement('button');
        continueBtn.className = 'pc-continue-btn';
        continueBtn.id = 'pc-continue-btn';
        continueBtn.innerHTML = '<span>Continue to Script</span><span>\u2192</span>';
        continueBtn.onclick = function() { goToScriptStage(); };
        approveRow.appendChild(continueBtn);
    }
    showToast('Pacing approved \u00b7 Continue when ready', 'success');
}

const _origRenderSummaryPC = renderStorySummary;
function renderStorySummary() {
    _origRenderSummaryPC();
    if (!StoreBrain.hasPacingCurve()) return;
    const filled = document.getElementById('summary-filled');
    if (!filled) return;
    let row = document.getElementById('summary-pacing-row');
    if (!row) {
        row = document.createElement('div');
        row.id = 'summary-pacing-row';
        row.className = 'summary-row';
        filled.appendChild(row);
    }
    const pp = StoreBrain.pacingProfile;
    row.innerHTML = `<span class="summary-row-label">Pacing</span>` +
        `<span class="summary-row-value">${pp.rhythm} \u00b7 variation ${pp.variationScore.toFixed(2)} \u00b7 peaks ${pp.peakScenes.length}</span>`;
}

function renderSceneNavigator() {
    const list = document.getElementById('sw-scene-list');
    list.innerHTML = '';
    StoreBrain.scenes.forEach((s, i) => {
        const isApproved = StoreBrain.scriptScenes[i] && StoreBrain.scriptScenes[i].approved;
        const item = document.createElement('div');
        item.className = `sw-scene-item${_swCurrentScene === i ? ' active' : ''}${isApproved ? ' approved' : ''}`;
        item.onclick = () => selectSceneForScript(i);
        item.innerHTML = `<div class="sw-scene-num">${s.num}</div>` +
            `<div class="sw-scene-loc">${s.location}</div>` +
            `<div class="sw-scene-status ${isApproved ? 'done' : 'pending'}">${isApproved ? '\u2713 done' : 'pending'}</div>`;
        list.appendChild(item);
    });
}

function selectSceneForScript(idx) {
    _swCurrentScene = idx;
    renderSceneNavigator();
    const s = StoreBrain.scenes[idx];

    const tag = document.getElementById('sw-scene-tag');
    tag.textContent = `Scene ${s.num}`; tag.style.display = 'inline';

    // [S2] Reset ALL rewrite state on scene change
    window._swActiveTab = 'original';
    const rwTabs     = document.getElementById('sw-rw-tabs');
    const rwTrigger  = document.getElementById('sw-rewrite-trigger');
    const rwDir      = document.getElementById('sw-rewrite-directive');
    const rwSc       = document.getElementById('sw-rewrite-scorecard');
    const rwBtn      = document.getElementById('sw-rewrite-btn');
    const tabOrig    = document.getElementById('sw-tab-original');
    const tabRw      = document.getElementById('sw-tab-rewrite');
    const approveRwB = document.getElementById('sw-approve-rw-btn');
    if (rwTabs)    rwTabs.style.display    = 'none';
    if (rwTrigger) rwTrigger.style.display = 'none';
    if (rwDir)     rwDir.style.display     = 'none';
    if (rwSc)      rwSc.style.display      = 'none';
    if (rwBtn && rwBtn.querySelector('span'))
        rwBtn.querySelector('span').textContent = '\u27f3 Suggest Rewrite'; // [S9]
    if (tabOrig)   tabOrig.className = 'sw-rw-tab active';
    if (tabRw)     tabRw.className   = 'sw-rw-tab';
    if (approveRwB) approveRwB.disabled = true;

    // [S4] Restore single Approve Scene button on scene change
    const actionsDiv = document.getElementById('sw-testing-actions');
    if (actionsDiv && !actionsDiv.querySelector('#sw-approve-btn')) {
        actionsDiv.innerHTML =
            `<button class="proceed-btn" id="sw-approve-btn" onclick="approveCurrentScene()">Approve Scene \u2192</button>`;
    }

    // ── Reset testing panel state ──────────────────────────────
    document.getElementById('sw-testing-empty').style.display = 'flex';
    document.getElementById('sw-testing-results').style.display = 'none';

    // ── Approved scene: restore screenplay + scorecard ─────────
    if (StoreBrain.scriptScenes[idx] && StoreBrain.scriptScenes[idx].approved) {
        renderScreenplay(StoreBrain.scriptScenes[idx]);

        // [S3] Show testing results + scorecard for already-approved scenes
        document.getElementById('sw-testing-empty').style.display    = 'none';
        document.getElementById('sw-testing-results').style.display  = 'flex';
        if (actionsDiv) actionsDiv.style.display = '';

        // Restore current script reference so Approve / Rewrite work correctly
        window._swCurrentScript = StoreBrain.scriptScenes[idx];

        // Re-run the legacy craft score display
        testSceneScript(StoreBrain.scriptScenes[idx]);

        // Render structural health scorecard (Phase K)
        renderScorecard(idx);

        document.getElementById('sw-status-text').textContent = `Scene ${s.num} \u2014 approved.`;
    } else {
        // Not yet scripted — show generate prompt
        document.getElementById('sw-screenplay').innerHTML = `
      <div class="sw-generate-area">
        <div class="sw-generate-info">
          <strong>Scene ${s.num}</strong> \u00b7 ${s.location} \u00b7 ${s.time}<br/>
          <span style="color:var(--text-dim)">${(s.goal || '').substring(0, 80)}\u2026</span>
        </div>
        <button class="sw-generate-btn" onclick="generateSceneScript(${idx})">Generate Screenplay \u2192</button>
      </div>`;

        // Hide scorecard + rewrite trigger (no script yet)
        const scEl = document.getElementById('sw-scorecard');
        if (scEl) scEl.style.display = 'none';

        document.getElementById('sw-status-text').textContent =
            `Scene ${s.num} selected \u2014 click Generate.`;
    }
}



// ═══════════════════════════════════════════════════════════════
// CI-2c — DIRECTOR VOICE LAYER
// _buildDirectorNote    : 33 notes (11 types × 3 variants) covering
//                         space, body, subtext, rhythm per scene.
// toggleDirectorVoice() : toggle state + immediate re-render
// window._swDirectorMode: global state flag, default = false
// ═══════════════════════════════════════════════════════════════

/** Default OFF — do not change this initial value. */
window._swDirectorMode = false;

/**
 * toggleDirectorVoice()
 * Flips _swDirectorMode. Immediately re-renders the current scene
 * if one is loaded, so the note appears/disappears without
 * requiring a re-generate.
 */
function toggleDirectorVoice() {
    window._swDirectorMode = !window._swDirectorMode;
    var btn = document.getElementById('sw-director-toggle');
    if (btn) {
        btn.classList.toggle('active', window._swDirectorMode);
        btn.title = window._swDirectorMode
            ? 'Director Voice — ON (click to turn off)'
            : 'Director Voice — OFF (click to turn on)';
    }
    // Immediate re-render from cached scriptObj if available
    if (window._swCurrentScript) {
        renderScreenplay(window._swCurrentScript);
    }
    if (typeof showToast === 'function') {
        showToast(window._swDirectorMode ? '🎬 Director Voice · ON' : '🎬 Director Voice · OFF', 'success');
    }
}

/**
 * _buildDirectorNote(type, variant, context, scene, ch)
 * Returns { type: 'director', text: '...' } for the given
 * (sceneType × variant) combination.
 * Notes cover: space/camera, body, subtext, rhythm.
 * Returns null if type/variant not found.
 */
function _buildDirectorNote(type, variant, context, scene, ch) {
    // [CI-2d / CI-2c guard] safe fallback when supporting char absent
    var _sSupName = (ch.hasS && ch.sLow) ? ch.sLow : 'the supporting character';
    // 11 types × 3 variants = 33 notes
    var _notes = {
        opening: {
            a: 'Space declares itself. Choose two or three objects that carry maximum information about the life in this room. Camera waits. When ' + ch.pLow + ' enters, we read them through behavior, not expression — the ordinary act they perform is the scene’s first statement.',
            b: 'We find ' + ch.pLow + ' already in motion. The space is reconstructed from behavior, not environment. Something is wrong before they show it — find it in the body, not the face. No establishing static. Let movement define the room.',
            c: 'Hold on the empty room. The space makes its argument before anyone arrives. When ' + ch.pLow + ' enters, watch for the fit — or the lack of it. Dissonance between person and place is the scene’s first statement.'
        },
        inciting: {
            a: 'The disruption has a physical address. It arrives at a specific moment in a specific place — not as abstraction but as a thing in the room. ' + ch.pLow + '’s body receives the information before their face processes it. Wait for that beat.',
            b: 'The event is interior. Nothing arrives from outside. Stay close — face, hands, the space between breath and decision. Silence is the event. Do not score it. Let the room hold it.',
            c: 'Three things in sequence. The edit should feel accumulative, not dramatic — each beat slightly heavier than the last. The third one lands when ' + ch.pLow + ' is already carrying the weight of the first two.'
        },
        alliance: {
            a: 'Two people sharing a space. Watch the distance between them — it tells you where the scene actually is. The conversation lives in what they don’t say. Let pauses run longer than comfortable.',
            b: 'One character has already acted. The other arrives to find it done. Track the receiving, not the giving — what happens in the moment when someone cannot fully accept care is the whole scene.',
            c: 'Side by side, not face to face. Find a real physical task and let the scene live inside it. The alliance forms through proximity and shared rhythm. The words are incidental.'
        },
        confrontation: {
            a: 'Two positions that cannot coexist. Geography matters — who controls the center controls the scene. Watch for the actor who goes still: stillness means a decision has been made.',
            b: 'They are not talking about what they are talking about. Cut to physical details — a hand, an object, the space between them — when the dialogue is most surface-level. The subtext lives in those cuts.',
            c: 'The room makes avoidance impossible. Find the geography that traps both characters — a narrow hallway, a counter they both need, a door only one can use. Let the space do the confronting.'
        },
        anchor: {
            a: _sSupName + ' should be physically calm — not performing calm, but actually settled. Their stillness creates the container. The protagonist can fall apart within it without consequence. Hold on ' + ch.pLow + '’s face when the honest question arrives.',
            b: 'The camera should be on ' + ch.pLow + ' as ' + _sSupName + ' speaks. We are watching the effect, not the cause. Something goes still in ' + ch.pLow + ' when they recognize what they are hearing. That recognition is the scene.',
            c: _sSupName + ' arrives with something — an object, food, a gesture. It cannot be refused cleanly and cannot be fully received. The gap between offering and acceptance is the scene.'
        },
        midpoint: {
            a: 'Register ' + ch.pLow + '’s face one beat after the reversal — not the first reaction, but the delayed impact. The audience needs to see the processing, not the reflex. Hold longer than seems necessary.',
            b: 'Interior. Camera close. Let the realization arrive without help — no music cue, no external event. ' + ch.pLow + '’s face is the scene. One take if possible.',
            c: 'Something happens in the world. No dialogue. We watch ' + ch.pLow + ' receive external information and turn in a new direction. Camera at a slight remove — make the audience strain to read the body.'
        },
        pressure: {
            a: 'Pressure makes behavior visible. Watch where ' + ch.pLow + '’s attention goes under overload — that is where the flaw lives. The physical space should feel slightly too small for the energy in it.',
            b: 'Track what ' + ch.pLow + ' gives versus what was needed. The camera can see the gap between those two things even if the characters cannot name it. Stay on the receiver’s face.',
            c: 'The audience sees the trap closing. ' + ch.pLow + ' cannot. The edit should be one beat ahead of the protagonist — we know what is coming slightly before they do.'
        },
        reflection: {
            a: 'Quiet. One person, one decision. Find the physical object or space element that carries the weight of the scene — ' + ch.pLow + '’s relationship to it tells us where they are. Less is more. Trust the image.',
            b: 'The interruption is the scene. We watch ' + ch.pLow + ' approach something and get pulled away. Linger on what is left behind — the decision deferred.',
            c: 'No dialogue. Find the action. One deliberate physical act that communicates the decision without words. Camera simple and still. Let the body speak.'
        },
        dark_night: {
            a: 'One person in a space that no longer feels safe. Find the quality of light that communicates duration — ' + ch.pLow + ' has been here a long time. Camera does not need to move. Let the stillness accumulate.',
            b: 'We watch ' + ch.pLow + ' try to hold themselves together. The performance of competence is the scene. Stay at a slight remove, as if witnessing rather than intruding. Watch for the moments the performance slips.',
            c: ch.pLow + ' in the grip of their flaw making the only choice they can see. Camera slightly too close — inside their perception, not outside it. The audience is trapped with them.'
        },
        climax: {
            a: 'Every element earned. No waste. Echo the visual language of the opening confrontation if one exists. The final image of this scene should be the one that stays.',
            b: 'The external action is small. Stay on the face — not to register emotion, but to register the specific quality of someone making a permanent choice. One take if possible. Do not cut away.',
            c: 'The smallest possible version of the largest possible event. Find the single gesture that carries the whole arc. Everything before was preparation. Camera still.'
        },
        resolution: {
            a: 'The closing image rhymes with the opening. The audience should recognize the echo before the character does — establish that recognition in the edit timing. Hold on the final image longer than seems necessary.',
            b: 'What is not there is the scene. Let the camera rest on the empty space. ' + ch.pLow + ' moves through it. Their relationship to the absence is the film’s final statement.',
            c: 'The world did not change. ' + ch.pLow + ' did. Hold on the character in the unchanged space. The tension between those two things is the film. No resolution, no release. Just presence.'
        }
    };
    var typeNotes = _notes[type];
    if (!typeNotes) return null;
    var text = typeNotes[variant] || typeNotes['a'] || null;
    if (!text) return null;
    return { type: 'director', text: text };
}

// ═══════════════════════════════════════════════════════════════
// CI-2a — NARRATIVE CONTEXT READER + SCENE VARIANT ENGINE
// _readNarrativeContext : reads prior generated scenes → context obj
// _selectSceneVariant   : picks A/B/C based on context + history
// _buildVariantElements : returns elements[] for (type × variant)
// ═══════════════════════════════════════════════════════════════

/**
 * _readNarrativeContext(idx)
 * Reads StoreBrain.scriptScenes[0..idx-1] for all previously generated
 * scenes and builds a context object that subsequent functions use to
 * calibrate variant selection and (in CI-2b) rewrite directives.
 */
function _readNarrativeContext(idx) {
    var generated = StoreBrain.scriptScenes || {};
    var pacing    = StoreBrain.pacingProfile || {};
    var curve     = pacing.tensionCurve || [];
    var totalSc   = StoreBrain.scenes ? StoreBrain.scenes.length : 10;

    // Collect prior generated scene metadata
    var priorTypes      = [];
    var tensionTrend    = [];
    var dialogueHeavy   = 0;
    var activeInitiation = 0; // scenes where protagonist initiated dialogue
    var antagonistMet   = false;

    for (var i = 0; i < idx; i++) {
        var entry = generated[i];
        if (!entry || !entry.detectedSceneType) continue;
        priorTypes.push(entry.detectedSceneType);
        // tension
        var te = curve[i];
        if (te) tensionTrend.push(te.tensionScore || 5);
        // antagonist met?
        var sc = StoreBrain.scenes ? StoreBrain.scenes[i] : null;
        var ant = StoreBrain.characters ? StoreBrain.characters.find(function(c){ return c.role === 'antagonist'; }) : null;
        if (sc && ant && Array.isArray(sc.characters) &&
            sc.characters.some(function(n){ return n.toLowerCase() === ant.name.toLowerCase(); })) antagonistMet = true;
    }

    // Trajectory from last 3 tension values
    var trajectory = 'plateau';
    var last3t = tensionTrend.slice(-3);
    if (last3t.length >= 2) {
        var delta = last3t[last3t.length - 1] - last3t[0];
        if (delta >= 2)       trajectory = 'rising';
        else if (delta <= -2) trajectory = 'falling';
        else if (last3t.some(function(v,i,a){ return i > 0 && Math.abs(v - a[i-1]) >= 3; })) trajectory = 'volatile';
    }

    // Protagonist role: did they initiate (dialogue first, confrontation/pressure scenes) or react?
    var activeTypes   = ['confrontation','pressure','inciting','dark_night'];
    var reactiveTypes = ['reflection','anchor','alliance'];
    var actCount  = priorTypes.filter(function(t){ return activeTypes.indexOf(t) >= 0; }).length;
    var reactCount = priorTypes.filter(function(t){ return reactiveTypes.indexOf(t) >= 0; }).length;
    var protagonistRole = actCount > reactCount ? 'active' : (reactCount > actCount ? 'reactive' : 'mixed');

    // Act position within current act
    var actSc = StoreBrain.scenes ? StoreBrain.scenes[idx] : null;
    var actName = actSc ? actSc.act : 'act2';
    var scenesInAct = [];
    if (StoreBrain.scenes) {
        StoreBrain.scenes.forEach(function(s, i){ if (s.act === actName) scenesInAct.push(i); });
    }
    var posInAct = scenesInAct.indexOf(idx);
    var actPosition = posInAct < 0 ? 'mid'
        : (posInAct <= Math.floor(scenesInAct.length * 0.33) ? 'early'
        : (posInAct >= Math.floor(scenesInAct.length * 0.67) ? 'late' : 'mid'));

    // [CI-3c] Prior emotional state — read from last approved scene with a coda
    var priorEmotionalState = null;
    for (var _pe = idx - 1; _pe >= 0; _pe--) {
        var _peEntry = generated[_pe];
        if (_peEntry && _peEntry.emotionalCoda) {
            priorEmotionalState = _peEntry.emotionalCoda;
            break;
        }
    }

    // [CI-4a] Prior narrative state — read from last approved scene with a narrativeCoda
    var priorNarrativeState = null;
    for (var _pn = idx - 1; _pn >= 0; _pn--) {
        var _pnEntry = generated[_pn];
        if (_pnEntry && _pnEntry.narrativeCoda) {
            priorNarrativeState = _pnEntry.narrativeCoda;
            break;
        }
    }

    // [CI-4a] Narrative arc — last 3 approved scenes' powerDelta values (oldest first)
    // Provides a trajectory view: who has been winning the dramatic exchanges?
    var narrativeArc = [];
    for (var _na = idx - 1; _na >= 0 && narrativeArc.length < 3; _na--) {
        var _naEntry = generated[_na];
        if (_naEntry && _naEntry.narrativeCoda) {
            narrativeArc.unshift(_naEntry.narrativeCoda.powerDelta);
        }
    }

    return {
        priorTypes:          priorTypes,
        trajectory:          trajectory,
        tensionTrend:        tensionTrend,
        protagonistRole:     protagonistRole,
        antagonistMet:       antagonistMet,
        totalGenerated:      priorTypes.length,
        actPosition:         actPosition,
        idx:                 idx,  // [CI-2a.patch] passed through for seed distribution
        priorEmotionalState: priorEmotionalState,  // [CI-3c] emotional carry-over
        priorNarrativeState: priorNarrativeState,  // [CI-4a] narrative fact from last approved scene
        narrativeArc:        narrativeArc,          // [CI-4a] last 3 powerDelta values (oldest first)
    };
}

/**
 * _selectSceneVariant(type, context)
 * Picks variant 'a', 'b', or 'c' for the given scene type.
 * Uses a per-type history to avoid repeating the same variant consecutively.
 * Trajectory and actPosition influence the pick.
 */
function _selectSceneVariant(type, context) {
    window._swVariantHistory = window._swVariantHistory || {};
    var hist = window._swVariantHistory[type] || [];

    // All 3 variants equally weighted to start; avoid last-used
    var pool  = ['a', 'b', 'c'];
    var lastV = hist.length > 0 ? hist[hist.length - 1] : null;
    var pool2 = pool.filter(function(v){ return v !== lastV; });
    if (pool2.length === 0) pool2 = pool;

    // Context biases —————————————————————————————————
    // rising trajectory → prefer 'a' (direct, high-stakes templates)
    // falling/plateau   → prefer 'b' or 'c' (oblique, quiet)
    // reactive prot     → prefer 'b' (supporting-led or external-led)
    // active prot       → prefer 'a' (protagonist-initiated)
    // actPosition late  → prefer 'c' (stripped-back variants)
    var preferred = null;
    if (context.trajectory === 'rising' && context.protagonistRole === 'active') preferred = 'a';
    else if (context.actPosition === 'late')    preferred = 'c';
    else if (context.protagonistRole === 'reactive') preferred = 'b';
    else if (context.trajectory === 'falling') preferred = 'b';

    // [CI-2a.patch] Seed distribution: on first-ever use of this type (no history,
    // no context bias), derive variant from scene index mod 3 to distribute
    // a/b/c fairly across the film rather than defaulting to alphabetical 'a'.
    if (!preferred && hist.length === 0) {
        var _seedVariants = ['a', 'b', 'c'];
        var _seeded = _seedVariants[(context.idx || 0) % 3];
        if (pool2.indexOf(_seeded) >= 0) preferred = _seeded;
    }

    // [CI-3c] Emotional continuity bias — secondary signal, only fires when nothing else set preferred.
    // devastated (dark_night exit) → 'c' (stripped-back, minimal).
    // charged / unresolved → 'a' (high-stakes, direct carry-over).
    // fractured (midpoint exit) → 'b' (in-flux, neither direct nor minimal).
    // resolved / connected / suspended → no bias (let rotation decide).
    if (!preferred && context.priorEmotionalState) {
        var _es = context.priorEmotionalState.state;
        if (_es === 'devastated')                             preferred = 'c';
        else if (_es === 'charged' || _es === 'unresolved')  preferred = 'a';
        else if (_es === 'fractured')                        preferred = 'b';
    }

    // [CI-4b] Narrative continuity bias — Tier 4, lowest priority signal.
    // Fires only when tiers 1-3 leave preferred unset. Maps the prior scene's
    // dramatic outcome to the register of the current scene's variant.
    // protagonist_lost  → 'b' (reactive, opponent-framed — protagonist enters at a deficit)
    // protagonist_gained → 'a' (protagonist-initiated — enters from a position of strength)
    // contested          → 'c' (oblique, unresolved — neither side holds the frame)
    // neutral            → no bias (opening, reflection, anchor — let rotation decide)
    if (!preferred && context.priorNarrativeState) {
        var _nd = context.priorNarrativeState.powerDelta;
        if      (_nd === 'protagonist_lost')   preferred = 'b';
        else if (_nd === 'protagonist_gained') preferred = 'a';
        else if (_nd === 'contested')          preferred = 'c';
    }

    var variant;
    if (preferred && pool2.indexOf(preferred) >= 0) {
        variant = preferred;
    } else {
        // Pick least-recently-used from available pool (repeated-type rotation)
        var countA = hist.filter(function(v){ return v === 'a'; }).length;
        var countB = hist.filter(function(v){ return v === 'b'; }).length;
        var countC = hist.filter(function(v){ return v === 'c'; }).length;
        var counts = {'a': countA, 'b': countB, 'c': countC};
        var sorted = pool2.slice().sort(function(x,y){ return counts[x] - counts[y]; });
        variant = sorted[0];
    }

    // Record
    hist.push(variant);
    if (hist.length > 8) hist.shift();
    window._swVariantHistory[type] = hist;
    return variant;
}

/**
 * _buildVariantElements(type, variant, context, scene, ch)
 * Returns script.elements[] for (type × variant).
 * ch = { pN, pLow, aN, aLow, sN, sLow, pFlaw, hasP, hasA, hasS }
 * context = _readNarrativeContext() result
 */
function _buildVariantElements(type, variant, context, scene, ch) {
    var pN   = ch.pN,   pLow = ch.pLow;
    var aN   = ch.aN,   aLow = ch.aLow;
    var sN   = ch.sN,   sLow = ch.sLow;
    var pFlaw = ch.pFlaw;
    var hasA  = ch.hasA, hasS = ch.hasS;
    var loc   = scene.location.toLowerCase();
    var rPrior   = context.protagonistRole;
    var firstMeet = !context.antagonistMet;

    switch (type) {

    // ─── OPENING ────────────────────────────────────────────────
    case 'opening': switch (variant) {
        case 'b': return [
            { type:'action', text:`We find ${pLow} mid-movement — already inside something that concerns them. The ordinary world is reconstructed not from what we see but from how they behave inside it: the economy of a person who has learned to make themselves small.` },
            { type:'action', text:`Something is already wrong. Not dramatically — the way things are quietly wrong before the word "wrong" becomes available. A small displacement. The kind of thing only they would notice.` },
            { type:'action', text:`${pLow} notices. Absorbs it. Decides to perform normalcy. The performance is too good. The audience knows this.` },
        ];
        case 'c': return [
            { type:'action', text:`${loc}. Before anyone arrives, the space makes its argument. Objects in their assigned positions. A life organized toward something — or away from something. The room knows things its occupant does not.` },
            { type:'action', text:`Then: ${pLow}. Arriving into a space that has held its shape without them. The fit is not quite right. Something has shifted, or they have. The distinction doesn't matter yet.` },
            { type:'action', text:`They settle. Establish. Begin the ritual of the ordinary. It's the ritual that's wrong — not the person, not the space. Something in the doing of it.` },
        ];
        default: return [ // a
            { type:'action', text:`The world arrives before the character. We take in ${loc} and everything it tells us about who lives here. Objects chosen, or chosen to be kept. The sum of a life so far.` },
            { type:'action', text:`${pLow} enters. Not dramatically. They are doing something ordinary, and the way they do it contains everything: the precision, the habit, the flaw that looks like competence.` },
            { type:'action', text:`Something almost imperceptible shifts — a phone that goes unanswered, a door that stays closed, a detail that doesn't fit. The audience doesn't know what it means yet. They will.` },
        ];
    }

    // ─── INCITING ───────────────────────────────────────────────
    case 'inciting': switch (variant) {
        case 'b': return [
            { type:'action', text:`Nothing arrives from outside. The disruption is entirely interior. ${pLow} in ${loc} doing the ordinary thing — and stops. Not because something changed. Because something that was always true has become impossible to not see.` },
            { type:'action', text:`The realization assembles itself from pieces that were already present. It has no single moment of arrival. It has a moment of acknowledgement.` },
            { type:'dialogue', char:pN, parenthetical:'very quietly', line:`Oh. That's what that was.` },
            { type:'action', text:`The threshold is interior but the commitment is total. ${pLow} steps into a version of themselves that cannot pretend not to know what they now know.` },
            { type:'transition', text:'CUT TO:' },
        ];
        case 'c': return [
            { type:'action', text:`Three things arrive in the same hour. Any one of them would be manageable. Together, in this particular order, they constitute a point of no return.` },
            { type:'action', text:`${pLow} handles the first. Absorbs the second. The third lands and the calculation breaks. Not the situation — the tolerance for the situation.` },
            { type:'dialogue', char:pN, parenthetical:'to themselves, assessing', line:`All right. This is what it is now.` },
            { type:'action', text:`The threshold is crossed not with drama but with exhausted specificity. ${pLow} knows exactly what has to happen next. The knowing is the inciting incident.` },
            { type:'transition', text:'CUT TO:' },
        ];
        default: return [ // a
            { type:'action', text:`The disruption arrives without warning and with complete specificity. Not a general crisis — a particular thing, reaching into ${pLow}'s particular life, making the ordinary arrangement suddenly untenable.` },
            { type:'action', text:`${pLow} processes it in real time: the resistance, the calculation, the moment when not acting becomes itself an action with consequences.` },
            { type:'dialogue', char:pN, parenthetical:'to themselves', line:`No. Not like this.` },
            { type:'action', text:`The decision forms. Not the right one — the necessary one. ${pLow} steps forward. The threshold is crossed.` },
            { type:'transition', text:'CUT TO:' },
        ];
    }

    // ─── ALLIANCE ───────────────────────────────────────────────
    case 'alliance': switch (variant) {
        case 'b': return [
            { type:'action', text:`${sLow} has already done something. Not made an offer — done a thing, quietly, without being asked. The kind of act that cannot be undone and was never meant to be returned.` },
            { type:'action', text:`${pLow} arrives to find it. Sees it. The distance between what was done for them and what they can receive is the whole scene.` },
            { type:'dialogue', char:pN, parenthetical:'off balance', line:`You didn't have to do that.` },
            { type:'dialogue', char:sN, parenthetical:'simple', line:`I know. That's why I did it.` },
            { type:'action', text:`${pLow} wants to refuse it properly. Can't find the mechanism. The gift lands, imperfectly received, which means it lands at all. Something between them has changed.` },
        ];
        case 'c': return [
            { type:'action', text:`${pLow} and ${sLow} working. Side by side, on a task — something practical, physical, shared. The alliance is not discussed. It is performed.` },
            { type:'action', text:`In the middle of the task: a moment where one of them could stop and the other would have to continue alone. Neither stops.` },
            { type:'dialogue', char:sN, parenthetical:'not looking up from the work', line:`You should know — I'm not going anywhere. Whatever this is.` },
            { type:'action', text:`${pLow} hears it. Keeps working. Their hands are steady now in a way they weren't when they started.` },
        ];
        default: return [ // a
            { type:'action', text:`${pLow} and ${sLow} share the space in the way people do when they've known each other long enough to be comfortable and not long enough to be honest.` },
            { type:'dialogue', char:sN, parenthetical:'carefully', line:`You seem different lately. Not bad — just different. Like you're carrying something.` },
            { type:'dialogue', char:pN, line:`I'm fine. Same as always.` },
            { type:'dialogue', char:sN, parenthetical:'a beat, then letting it go', line:`Right. Same as always.` },
            { type:'action', text:`${sLow} watches ${pLow} a moment longer than the conversation requires. They see something. They decide not to press — yet.` },
        ];
    }

    // ─── CONFRONTATION ──────────────────────────────────────────
    case 'confrontation': switch (variant) {
        case 'b': return [
            { type:'action', text:`${pLow} and ${aLow} discussing something that is not the subject. The surface topic is functional, administrative, almost banal. Underneath it: everything.` },
            { type:'dialogue', char:aN, line:`The third option is to leave it as it is.` },
            { type:'dialogue', char:pN, line:`That's not an option.` },
            { type:'dialogue', char:aN, parenthetical:'a pause', line:`I thought you'd say that.` },
            { type:'action', text:`What they are actually negotiating is not visible in the words. It is visible in what neither of them says. The scene ends with the surface topic unresolved — and the real one clarified.` },
        ];
        case 'c': return [
            { type:'action', text:`They are in ${loc}. The space does not permit distance. Every movement toward a wall or a door is a choice, and both of them know it. They are trapped in proximity by geography and by the necessity of having this out.` },
            { type:'action', text:`${firstMeet ? pLow + ' has not been in the same room as ' + aLow + ' before. The reality of them — physical, immediate — is different from the idea of them.' : pLow + ' and ' + aLow + ' in the same space with no audience and nowhere to go.'}` },
            { type:'dialogue', char:pN, parenthetical:'controlled', line:`I don't have a lot of time.` },
            { type:'dialogue', char:aN, parenthetical:'not moving', line:`Then say the thing you actually came to say.` },
            { type:'action', text:`A beat. The thing is said. Or the thing is approached and then deflected, which is its own form of saying it. The scene ends with the distance between them precisely measured and unavoidable.` },
        ];
        default: return [ // a
            { type:'action', text:`${pLow} and ${aLow} in the same space. The tension is not violent — it's architectural. Two worldviews that cannot coexist, each needing something the other refuses to give.` },
            { type:'dialogue', char:aN, line:`You think you're different from me. That's the most predictable thing about you.` },
            { type:'dialogue', char:pN, parenthetical:'controlled', line:`I don't need to be different from you. I just need to be right.` },
            { type:'dialogue', char:aN, parenthetical:'a slight smile', line:`One of us is wrong. Let's find out which.` },
            { type:'action', text:`The scene ends without a winner. It ends with two people who now understand exactly what they're fighting about — and that makes it worse.` },
        ];
    }

    // ─── ANCHOR ─────────────────────────────────────────────────
    case 'anchor': switch (variant) {
        case 'b': return [
            { type:'action', text:`${sLow} does not ask about ${pLow}. ${sLow} talks about themselves — something specific and true, about a time they were in a version of this same place.` },
            { type:'dialogue', char:sN, parenthetical:'not asking for anything', line:`I spent six months convinced I would figure it out alone. I didn't. Not because I couldn't — because figuring it out alone was the problem I was having.` },
            { type:'action', text:`${pLow} is very still. This is recognizable. ${sLow} does not press it.` },
            { type:'dialogue', char:pN, parenthetical:'after a long moment', line:`Yeah.` },
            { type:'action', text:`One syllable. The scene could end here. The one syllable is the scene.` },
        ];
        case 'c': return [
            { type:'action', text:`${sLow} brings something. Not a conversation — a thing. Food, or a coat, or a fixed object, or the simple presence of another body in a space that was too quiet.` },
            { type:'action', text:`${pLow} cannot receive it cleanly. Can't refuse it either. The scene is the stuck space between those two things.` },
            { type:'dialogue', char:pN, parenthetical:'strained', line:`I told you I was fine.` },
            { type:'dialogue', char:sN, parenthetical:'steady', line:`I know. I came anyway.` },
            { type:'action', text:`Something passes between them that is not said and does not need to be. ${sLow} stays. ${pLow} lets them. That's the whole thing.` },
        ];
        default: return [ // a
            { type:'action', text:`Late. Quiet. ${pLow} has been running — not physically, but in every way that matters. ${sLow} finds them. Or has been waiting.` },
            { type:'dialogue', char:sN, line:`I'm not going to ask if you're okay. That's not a real question anymore.` },
            { type:'dialogue', char:pN, parenthetical:'exhausted', line:`Then what are you going to ask?` },
            { type:'dialogue', char:sN, parenthetical:'steady, honest', line:`What are you actually afraid of? Not the situation. You — specifically. What are you afraid to find out about yourself?` },
            { type:'action', text:`${pLow} doesn't answer immediately. The silence isn't evasion — it's the sound of an honest answer arriving. Too large for words yet. It will have words by the end.` },
        ];
    }

    // ─── MIDPOINT ───────────────────────────────────────────────
    case 'midpoint': switch (variant) {
        case 'b': return [
            { type:'action', text:`${pLow} alone in ${loc}. No one delivers this. ${pLow} arrives at it themselves — a thought that completes itself against their will.` },
            { type:'action', text:`The thing they've been pursuing was never the real objective. They can see that now. The real objective was always the one that required something they weren't sure they had. Still aren't.` },
            { type:'dialogue', char:pN, parenthetical:'quiet, to themselves', line:`That's not — I got it wrong. The whole thing.` },
            { type:'action', text:`A beat. Then the reorientation. Not the solved problem — the correctly identified one. It's harder. It's the actual story.` },
            { type:'transition', text:'SMASH CUT TO:' },
        ];
        case 'c': return [
            { type:'action', text:`An event. External, specific, not anticipated. It reconfigures everything without anyone saying so.` },
            { type:'action', text:`${pLow} stands in the middle of it. What they were trying to do is no longer the thing they need to do. The story the audience thought they were watching has been quietly replaced by the real one — without dialogue, without explanation.` },
            { type:'action', text:`${pLow} turns. Faces a different direction. The camera holds on what they're leaving behind.` },
            { type:'transition', text:'SMASH CUT TO:' },
        ];
        default: return [ // a
            { type:'action', text:`Everything has been moving toward this moment. ${pLow} arrives at a position that looks like progress — and in a single beat, the ground reverses.` },
            { type:'action', text:`The revelation is not a twist. It's a recontextualization. What ${pLow} has been pursuing was never the real objective. It was the one that allowed them to avoid the real one.` },
            { type:'dialogue', char:aN, parenthetical:'measured, certain', line:`You've been solving the wrong problem. The one you can handle instead of the one you can't. I understand. I've done it too.` },
            { type:'dialogue', char:pN, parenthetical:'the ground shifting', line:`That's not — that's not what this is.` },
            { type:'action', text:`But it is. And ${pLow} knows it. The story the audience thought they were watching has been quietly replaced by the real one.` },
            { type:'transition', text:'SMASH CUT TO:' },
        ];
    }

    // ─── PRESSURE ───────────────────────────────────────────────
    case 'pressure': switch (variant) {
        case 'b': return [
            { type:'action', text:`Someone needs something from ${pLow} that is beyond what ${pLow} can currently give. Not an extraordinary ask — a reasonable one, at the wrong time, from someone who has earned the right to ask it.` },
            { type:'action', text:`${pLow} gives the wrong version of the right thing. Efficient where warmth was needed. Present where honesty was needed. The flaw — ${pFlaw ? pFlaw : 'the retreat into what works instead of what is needed'} — operates perfectly.` },
            { type:'dialogue', char:pN, parenthetical:'managing', line:`I'm here. What do you need?` },
            { type:'action', text:`The other person tells them. ${pLow} provides the thing they can provide. It doesn't land. They don't notice that it doesn't land — which is the pressure.` },
        ];
        case 'c': return [
            { type:'action', text:`${pLow} in ${loc}. Trying to avert a thing they set in motion. The irony is precise: the action they're taking to prevent the problem is the action that will confirm it.` },
            { type:'action', text:`${pFlaw ? 'The flaw — ' + pFlaw + ' — is doing what it always does: solving the symptom while protecting the condition.' : 'The pattern repeats, dressed as a solution.'}` },
            { type:'dialogue', char:pN, parenthetical:'convinced this is working', line:`I can fix this. It's fine. I've got it.` },
            { type:'action', text:`They don't have it. The thing that would tell them so is the exact thing the flaw prevents them from receiving. The scene ends with the problem accelerating.` },
        ];
        default: return [ // a
            { type:'action', text:`${pLow} in ${loc}. The external pressure is active — not metaphorical, but present: a deadline, a consequence, a person who needs more than they can give.` },
            { type:'action', text:`${pLow} operates under it. We watch the flaw surface — ${pFlaw ? pFlaw + '.' : 'the familiar retreat into what feels safe.'} It costs them something visible.` },
            { type:'dialogue', char:pN, parenthetical:'controlled, barely', line:`I've got it. Give me a minute.` },
            { type:'action', text:`The minute passes. The thing they said they had is not something they have. But they're past the point where admitting that is an option.` },
        ];
    }

    // ─── REFLECTION ─────────────────────────────────────────────
    case 'reflection': switch (variant) {
        case 'b': return [
            { type:'action', text:`${pLow} almost there. The shape of a decision, visible in their posture, in the stillness that follows too much movement.` },
            { type:'action', text:`Then: interruption. A sound, a call, a person at the door, a task that cannot be declined. The clarity is deferred — not destroyed. Deferred in a way that costs something.` },
            { type:'action', text:`${pLow} re-enters the demand of the world. Carries the incomplete clarity with them. The scene ends not with a decision but with the knowledge that one is necessary and not yet possible.` },
        ];
        case 'c': return [
            { type:'action', text:`${pLow} alone in ${loc}. No dialogue in this scene. None.` },
            { type:'action', text:`We watch a body that knows something the character has not yet put into words. The decision exists in ${pLow}'s hands, or their shoulders, or the direction of their gaze.` },
            { type:'action', text:`A single action. Deliberate. Small. Irreversible in its specificity. The scene ends here.` },
        ];
        default: return [ // a
            { type:'action', text:`${pLow} alone in ${loc}. The space feels different now — same walls, same objects, different person inside them.` },
            { type:'action', text:`${pLow} makes a decision. We see it in their body before we could put words on it: a posture shifts, a direction chosen, a door opens or closes.` },
            { type:'dialogue', char:pN, parenthetical:'quiet, internal', line:`All right.` },
            { type:'action', text:`Not a declaration. An acceptance. It changes everything that follows.` },
        ];
    }

    // ─── DARK NIGHT ─────────────────────────────────────────────
    case 'dark_night': switch (variant) {
        case 'b': return [
            { type:'action', text:`${pLow} alone. Attempting to perform competence. Going through the steps of a person who has things under control.` },
            { type:'action', text:`The performance works for thirty seconds. Then sixty. Then it doesn't.` },
            { type:'action', text:`${pFlaw ? 'The flaw — ' + pFlaw + ' — was the engine of the performance. Without a situation to manage, there is no flaw to hide behind. There is only what the flaw was protecting against.' : 'What the habit was protecting against is now visible.'}` },
            { type:'dialogue', char:pN, parenthetical:'stopping mid-motion', line:`I can't — I don't actually know how to do this.` },
            { type:'action', text:`The admission isn't addressed to anyone. It is, for the first time, not addressed to themselves either. It is simply true.` },
        ];
        case 'c': return [
            { type:'action', text:`${pLow} at the lowest point makes a decision. Not the right one — the one the flaw has been building toward all film: the decision that protects the flaw at the cost of everything else.` },
            { type:'action', text:`${pFlaw ? 'The logic is internally coherent: ' + pFlaw + '. Applied fully, this leads to the choice being made right now.' : 'The logic of the avoidance, applied fully, leads here.'}` },
            { type:'action', text:`${pLow} commits to it. The audience sees what ${pLow} cannot: that this choice will force the climax — not in the direction ${pLow} intends, but in the direction the story requires.` },
            { type:'dialogue', char:pN, parenthetical:'to themselves, resolved', line:`Fine. If that's how it has to be.` },
        ];
        default: return [ // a
            { type:'action', text:`The lowest point. ${pLow} alone in ${loc} — not by choice, but by elimination. Every version of themselves that felt safe or competent or in control has been stripped away.` },
            { type:'action', text:`This is not a moment of action. It is a moment of reckoning. The thing ${pLow} has been running from — ${pFlaw ? pFlaw : 'the fear they buried under motion'} — is no longer pursuer. It is occupant. It has moved in.` },
            { type:'action', text:`${pLow} sits with it. Or paces. Or stares. The body knows what the mind is not yet ready to say. The flaw looked so much like survival once. Here, now, it looks like what it always was: a way of not having to be fully alive.` },
            { type:'dialogue', char:pN, parenthetical:'to no one, barely audible', line:`I don't know how to do this differently.` },
            { type:'action', text:`The admission is the first honest thing. It will take until the climax to act on it. But something has broken open in this scene that cannot be re-sealed.` },
        ];
    }

    // ─── CLIMAX ─────────────────────────────────────────────────
    case 'climax': switch (variant) {
        case 'b': return [
            { type:'action', text:`The climax is interior. ${hasA ? aLow + ' is present — but the real confrontation is ' + pLow + ' against the version of themselves that would retreat.' : pLow + ' alone with the choice.'}` },
            { type:'action', text:`The external action is small. The internal action is total. ${pLow} has arrived at the thing the story has been asking them to choose — and they are choosing it without a witness.` },
            { type:'dialogue', char:pN, parenthetical:'the internal shift made visible', line:`I know what this is. I'm not pretending anymore.` },
            { type:'action', text:`${hasA ? aLow + ' may not understand what just changed. The audience does. The cost will be visible in the next scene.' : 'Whatever comes next, ' + pLow + ' has made themselves unavailable to the old version.'} The choice is irrevocable.` },
            { type:'transition', text:'CUT TO:' },
        ];
        case 'c': return [
            { type:'action', text:`The climax is quiet. No raised voices. No dramatic confrontation. The shift happens in a single small act that both characters understand in full.` },
            { type:'action', text:`${pLow} does the thing. The simplest possible version of the thing. The whole arc — all of it — compressed into a gesture, an object handed over, a door held open or left to close.` },
            { type:'action', text:`${hasA ? aLow + ' watches. Understands what it means. Cannot stop it.' : 'The world receives it.'}` },
            { type:'action', text:`The external conflict is resolved by the act, not the argument. The cost is real. The clarity is absolute. The scene gives the audience exactly enough and nothing more.` },
            { type:'transition', text:'CUT TO:' },
        ];
        default: return [ // a
            { type:'action', text:`The final confrontation. ${pLow} arrives having been stripped of every defense their flaw once provided. What remains is who they actually are — visible for the first time.` },
            hasA ? { type:'dialogue', char:aN, line:`You came. I wasn't sure you actually would.` } : null,
            { type:'dialogue', char:pN, line:`Neither was I.` },
            { type:'action', text:`The confrontation unfolds with the inevitability of something building since scene one: two positions that cannot coexist, and a protagonist who has finally stopped pretending they can.` },
            { type:'dialogue', char:pN, parenthetical:'the choice is made', line:`I know what this costs. I'm choosing it anyway.` },
            { type:'action', text:`The external conflict resolves — not cleanly, but honestly. ${pLow} has made the choice the story has been asking them to make. The cost is real. So is the clarity.` },
            { type:'transition', text:'CUT TO:' },
        ].filter(Boolean);
    }

    // ─── RESOLUTION ─────────────────────────────────────────────
    case 'resolution': switch (variant) {
        case 'b': return [
            { type:'action', text:`${loc}. What's missing is the point. A chair empty. An object gone. A sound absent. The ordinary world has changed not in what is present but in what is now allowed to be absent.` },
            { type:'action', text:`${pLow} moves through the space. Notices the absence. The noticing is not grief — or not only grief. It is also the first clean breath of a person who has stopped carrying something.` },
            { type:'action', text:`The final image is the space without the thing. Hold.` },
            { type:'transition', text:'FADE TO BLACK.' },
        ];
        case 'c': return [
            { type:'action', text:`${loc}. The same kind of space we began in. The same kind of light. The world has not changed.` },
            { type:'action', text:`${pLow} is in it. Changed. The tension of that — changed person, unchanged world — is the whole film's final statement. Not resolved. Held.` },
            { type:'action', text:`${pLow} does not find peace. They find capacity. The ability to be in the world differently, even if the world provides no different welcome.` },
            { type:'action', text:`The camera holds on them in the unchanged space. That is the film.` },
            { type:'transition', text:'FADE TO BLACK.' },
        ];
        default: return [ // a
            { type:'action', text:`${loc}. The same kind of space we began in — or one that rhymes with it. The audience recognizes the echo before the character does.` },
            { type:'action', text:`${pLow} is here. The crisis is over. What remains is the specific quality of surviving it: what it cost, what it taught, and what it has made possible now.` },
            { type:'action', text:`The closing image. ${pLow} does something small — the same kind of action as the opening, but the person performing it is different. The distance between them is the film.` },
            { type:'action', text:`Hold. Everything is there. Nothing needs to be said.` },
            { type:'transition', text:'FADE TO BLACK.' },
        ];
    }

    // ─── FALLBACK ────────────────────────────────────────────────
    default: return [
        { type:'action', text:`${pLow} in ${loc}. The scene advances the story's central tension with specificity and economy.` },
    ];
    } // end outer switch
}


// ═══════════════════════════════════════════════════════════════
// CI-3a — PROSE PERSONALIZATION ENGINE
// _personalizeElements : light-touch post-processing of variant elements.
// Injects at most one story-specific phrase per eligible element.
// Runs after _buildVariantElements, before pacing prefix/coda injection.
// ═══════════════════════════════════════════════════════════════

/**
 * _deriveGoalPhrase(goal, pLow)
 * Maps scene goal keywords to a single prose sentence.
 * Returns null if no keyword matches — injection is silently skipped.
 */
function _deriveGoalPhrase(goal, pLow) {
    if (!goal) return null;
    var g = goal.toLowerCase();
    if (/closing image|after the story|who is/.test(g))  return 'The world has not changed. The person in it has.';        // [CI-3a.p1] resolution before establish|world
    if (/establish|world|introduc/.test(g))              return 'What this moment establishes cannot be unestablished.';
    if (/retreat impossible|inciting|threshold/.test(g)) return 'The threshold being crossed here is not symbolic — it is structural.';
    if (/question changes|midpoint|wrong/.test(g))       return 'The question this scene answers is not the question the story appeared to be asking.';
    if (/all is lost|lowest|last connection/.test(g))    return 'What is lost in this scene is real. It cannot be recovered by the next scene.';
    if (/final confrontation|dismantl|arriv/.test(g))    return 'The confrontation has been building since before the first scene. It is here now.';
    if (/bridge|escalat|pressure/.test(g))               return 'The pressure in this scene is accumulative — each beat slightly less recoverable than the last.'; // [CI-3a.p2] removed 'develop'
    if (/reveal|uncover|discover|surface/.test(g))       return 'What surfaces here will not go back under.';
    if (/confront|confrontation|face/.test(g))           return 'The confrontation has arrived.';
    if (/choos|choice|decide|decision/.test(g))          return 'Everything in this scene converges on a single demand: choose.';
    if (/connect|bond|trust|allia/.test(g))              return 'The connection forming here is tentative and already necessary.';
    if (/break|broken|collaps/.test(g))                  return 'Something is breaking. The question is what it takes with it.';
    if (/change|transform|becom/.test(g))                return pLow + ' is different at the end of this moment. The difference is the point.';
    return null;
}

/**
 * _deriveThemeEcho(theme, pLow)
 * Wraps the theme statement in a single prose sentence.
 * Only appended to the last action element of apex scene types
 * (dark_night, climax, reflection). Uses first clause of theme only.
 */
function _deriveThemeEcho(theme, pLow) {
    if (!theme) return null;
    var tShort = theme.replace(/[.!?]/g, '').split(/[,;]/)[0].split(/\s+/).slice(0, 9).join(' ');
    if (!tShort) return null;
    return 'The story’s central question is not abstract in this scene. It is present: ' + tShort + '.';
}

/**
 * _deriveAxisTint(axis)
 * Returns a conflict-axis-specific sentence for inciting and confrontation scenes.
 * Appended to the second action element only.
 */
function _deriveAxisTint(axis) {
    var _tints = {
        survival:   'The cost of every choice in this story is measured against survival. This scene is no exception.',
        truth:      'What is known and what is admitted have never been the same thing in this story. This scene is where the gap becomes material.',
        power:      'The structure that makes this conflict possible is present in this scene — even when it is not named.',
        connection: 'The real distance between the people in this scene is not physical. It has always been there.',
        identity:   'Who this character is being asked to be in this scene is not who they are. The gap between those two things is the scene.',
    };
    return _tints[axis] || null;
}

/**
 * _personalizeElements(elements, scene, ch, context, scType)
 * CI-3a — Light-touch post-processing pass on variant elements.
 *
 * Three targeted injections:
 *   1. First  action element → scene goal phrase  (all scene types)
 *   2. Last   action element → theme echo         (dark_night, climax, reflection only)
 *   3. Second action element → conflict axis tint (inciting, confrontation only)
 *
 * Safety rules:
 *   - Never touches dialogue, transition, or null elements
 *   - Each element touched at most once (touched[] registry)
 *   - Returns unmodified input on any exception
 */
// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═
// CI-3d — DIALOGUE VOICE ENGINE
// _buildDialogueVoiceProfile : derives axis × flaw-aware parenthetical
//   tendencies for protagonist dialogue. Applied as Injection 5
//   inside _personalizeElements. Shapes tone without rewriting lines.
// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═

/**
 * _buildDialogueVoiceProfile(conflictAxis, flaw)
 * Returns a voice profile: { parentheticals: [...], density: string }
 *
 * parentheticals — ordered list of performance cues for this axis.
 *   Written lowercase, without () — rendering adds those.
 * density — 'sparse' (1 of 3 lines) | 'moderate' (1 of 2 lines).
 * flaw adjustment — if flaw text matches specific patterns,
 *   a more precise cue is promoted to the front of the list.
 */
function _buildDialogueVoiceProfile(conflictAxis, flaw) {
    var _profiles = {
        identity: {
            parentheticals: [
                'almost convincing themselves',
                'the performance slipping',
                'choosing the useful answer',
                'practiced',
            ],
            density: 'moderate',
        },
        power: {
            parentheticals: [
                'not a question',
                'leaving the decision in the room',
                'a beat — the shift',
                'final',
            ],
            density: 'sparse',
        },
        trust: {
            parentheticals: [
                'testing it',
                'not quite believing it',
                'the reservation behind the agreement',
                'carefully',
            ],
            density: 'moderate',
        },
        survival: {
            parentheticals: [
                'the feeling removed from the voice',
                'efficient',
                'keeping it functional',
            ],
            density: 'sparse',
        },
        meaning: {
            parentheticals: [
                'meaning more than the words suggest',
                'still working it out',
                'the weight of it',
                'finding the answer as they say it',
            ],
            density: 'moderate',
        },
        belonging: {
            parentheticals: [
                'checking their work',
                'the warmth controlled',
                'making it easy to leave',
                'not wanting it to land too hard',
            ],
            density: 'moderate',
        },
        connection: {
            parentheticals: [
                'the distance held deliberately',
                'closer than it sounds',
                'reaching without extending',
            ],
            density: 'sparse',
        },
        truth: {
            parentheticals: [
                'the part left unsaid louder than the part said',
                'choosing the version they can say',
                'a beat before the honest thing',
            ],
            density: 'moderate',
        },
    };

    var profile  = _profiles[conflictAxis] || _profiles['identity'];
    var adjusted = profile.parentheticals.slice();

    // Flaw-aware adjustment: match specific flaw patterns and promote
    // the most precise parenthetical to the FRONT of the selection list.
    // Only ONE promotion fires (else-if chain). Move-to-front: splice out
    // if already present, then unshift — so existing items are reordered,
    // not duplicated.
    var flawLow = (flaw || '').toLowerCase();
    var _promoteTarget = null;
    if      (/perform|mask|role|pretend/.test(flawLow))       _promoteTarget = 'the performance slipping';
    else if (/control|withhold|hold back/.test(flawLow))      _promoteTarget = 'the feeling removed from the voice';
    else if (/fear|avoid|deflect|run/.test(flawLow))          _promoteTarget = 'carefully';
    if (_promoteTarget) {
        var _pIdx = adjusted.indexOf(_promoteTarget);
        if (_pIdx >= 0) adjusted.splice(_pIdx, 1); // remove from current position
        adjusted.unshift(_promoteTarget);           // move to front
    }

    return { parentheticals: adjusted, density: profile.density };
}

function _personalizeElements(elements, scene, ch, context, scType) {
    try {
        if (!elements || !elements.length) return elements;

        // Shallow copy — do not mutate originals
        var out = elements.map(function(el) { return el ? Object.assign({}, el) : el; });

        var goal  = (scene.goal || '').trim();
        var theme = ((StoreBrain.selectedTheme || {}).statement || '').trim();
        var pLow  = ch.pLow || 'the protagonist';
        var axis  = ((StoreBrain.characterRelationships || {}).conflictAxis) || '';

        // Track which indices have been touched (no element receives two injections)
        var touched = {};

        // ─── Injection 1: First action → scene goal phrase (all types) ───────────
        if (goal) {
            var _gp = _deriveGoalPhrase(goal, pLow);
            if (_gp) {
                for (var i = 0; i < out.length; i++) {
                    if (out[i] && out[i].type === 'action' && out[i].text) {
                        out[i] = Object.assign({}, out[i], { text: out[i].text + ' ' + _gp });
                        touched[i] = true;
                        break;
                    }
                }
            }
        }

        // ─── Injection 2: Last action → theme echo (apex types only) ─────────
        var _apexTypes = ['dark_night', 'climax']; // [CI-3a.p3] reflection excluded — preserves intentional minimal prose
        if (theme && _apexTypes.indexOf(scType) >= 0) {
            var _te = _deriveThemeEcho(theme, pLow);
            if (_te) {
                for (var k = out.length - 1; k >= 0; k--) {
                    if (out[k] && out[k].type === 'action' && out[k].text && !touched[k]) {
                        out[k] = Object.assign({}, out[k], { text: out[k].text + ' ' + _te });
                        touched[k] = true;
                        break;
                    }
                }
            }
        }

        // ─── Injection 3: Second action → conflict axis tint (inciting, confrontation) ─
        var _axisTintTypes = ['inciting', 'confrontation'];
        if (axis && _axisTintTypes.indexOf(scType) >= 0) {
            var _at = _deriveAxisTint(axis);
            if (_at) {
                var _actN = 0;
                for (var m = 0; m < out.length; m++) {
                    if (out[m] && out[m].type === 'action' && out[m].text) {
                        _actN++;
                        if (_actN === 2 && !touched[m]) {
                            out[m] = Object.assign({}, out[m], { text: out[m].text + ' ' + _at });
                            touched[m] = true;
                            break;
                        }
                    }
                }
            }
        }

        // ─── Injection 4: Emotional continuity bridge [CI-3c] ─────────────────
        // [CI-3c.p4] Rewritten: finds FIRST untouched action element (not el[1] only).
        // Skips el[0] (reserved for goal phrase) then walks remaining action elements
        // to find the first available, untouched slot. Silently skips if none found.
        var _priorState = ((context.priorEmotionalState) || {}).state || '';
        if (_priorState) {
            var _eb = _deriveEmotionalBridge(_priorState, scType); // [CI-3c.p2] pass scType for guard
            if (_eb) {
                var _actIdx4 = 0;
                var _injected4 = false;
                for (var p = 0; p < out.length && !_injected4; p++) {
                    if (out[p] && out[p].type === 'action' && out[p].text) {
                        _actIdx4++;
                        if (_actIdx4 === 1) continue; // skip el[0] — reserved for goal phrase
                        if (!touched[p]) {
                            out[p] = Object.assign({}, out[p], { text: out[p].text + ' ' + _eb });
                            touched[p] = true;
                            _injected4 = true;
                        }
                    }
                }
            }
        }

        // \u2500\u2500\u2500 Injection 5: Dialogue Voice Engine [CI-3d] \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500
        // Adds axis \u00d7 flaw-aware parentheticals to eligible protagonist
        // dialogue elements. Only fires on elements with no existing
        // parenthetical. Density-controlled; hard cap: 2 per scene.
        // Does not touch dialogue text (\u2018line\u2019 field) \u2014 only performance cues.
        // [CI-3.final] Guard: skip voice injection on climax scenes.
        // Climax is decisive action — pre-arc performance cues ("practiced",
        // "almost convincing themselves") misalign with the closing beat.
        // Resolution is the correct scene for the mask-slipping payoff.
        if (scType === 'climax') return out;
        var _dvProfile = _buildDialogueVoiceProfile(axis, ch.pFlaw || '');
        if (_dvProfile && _dvProfile.parentheticals.length > 0) {
            var _pUpper    = (ch.pN || '').toUpperCase();
            var _dvStep    = _dvProfile.density === 'sparse' ? 3 : 2; // 1-of-3 or 1-of-2
            var _dvParens  = _dvProfile.parentheticals;
            var _dvSceneId = context.idx || 0;
            var _protLine  = 0;  // counts protagonist dialogue lines
            var _dvMod     = 0;  // hard cap: at most 2 per scene

            for (var dv = 0; dv < out.length && _dvMod < 2; dv++) {
                var _dvEl = out[dv];
                if (!_dvEl || _dvEl.type !== 'dialogue') continue;
                if (_dvEl.char !== _pUpper)  continue; // protagonist lines only
                if (_dvEl.parenthetical)     continue; // already has a cue \u2014 leave it
                if (touched[dv])             continue; // already modified by earlier injection
                _protLine++;
                // Density gate: only every _dvStep-th protagonist line
                if (_protLine % _dvStep !== 1) continue;
                // Pick from profile, cycling by scene index for cross-scene variety
                var _dvPick = _dvParens[(_dvMod + _dvSceneId) % _dvParens.length];
                out[dv] = Object.assign({}, out[dv], { parenthetical: _dvPick });
                touched[dv] = true;
                _dvMod++;
            }
        }

        return out;

    } catch (e) {
        // Safety: return originals unmodified on any unexpected error
        return elements;
    }
}

// ── Dynamic Screenplay Generator ─────────────────────────────
function generateSceneScript(idx) {

    const scene = StoreBrain.scenes[idx];
    const chars = StoreBrain.characters;
    const prot = chars.find(c => c.role === 'protagonist') || chars[0] || { name: 'PROTAGONIST' };
    const ant = chars.find(c => c.role === 'antagonist') || { name: 'ANTAGONIST' };
    const sup = chars.find(c => c.role === 'supporting') || { name: 'ALLY' };
    const theme = StoreBrain.selectedTheme || { statement: '' };
    const world = StoreBrain.selectedWorld || { title: '' };
    const genre = StoreBrain.genre || 'Drama';

    const pN = prot.name.toUpperCase(), aN = ant.name.toUpperCase(), sN = sup.name.toUpperCase();
    const pLow = prot.name, aLow = ant.name, sLow = sup.name;
    const pFlaw = prot.flaw || '';

    const intExt = scene.location.toLowerCase().includes('exterior') || scene.location.toLowerCase().includes('street') || scene.location.toLowerCase().includes('park') || scene.location.toLowerCase().includes('garden') || scene.location.toLowerCase().includes('rooftop') || scene.location.toLowerCase().includes('dock') || scene.location.toLowerCase().includes('porch') || scene.location.toLowerCase().includes('driveway') ? 'EXT' : 'INT';
    const heading = `${intExt}. ${scene.location.toUpperCase()} — ${scene.time.toUpperCase()}`;

    // [Phase I+] Read approved pacing modifier — with 'standard' legacy fallback.
    const _pacingEntry    = StoreBrain.pacingProfile.tensionCurve?.[idx];
    const _promptModifier = _pacingEntry?.promptModifier || 'standard';

    // Pacing intent map: tone prefix per modifier level.
    // prefix = tonal register line prepended to elements.
    // coda   = closing action appended for peak/escalating only.
    const _pacingIntentMap = {
        standard:        { prefix: null, coda: null },
        quiet:           { prefix: `The scene breathes. Everything here is unhurried — the gestures small, the pauses deliberate, the silence earning its keep.`, coda: null },
        building:        { prefix: `Something is accumulating. The ordinariness of the moment is working against itself — each beat slightly tighter than the last.`, coda: null },
        'high-stakes':   { prefix: `The air in this scene has weight. Every word costs something. Every silence is a decision.`, coda: null },
        escalating:      { prefix: `The scene accelerates past the point where control is possible. The stakes are no longer theoretical — they are immediate, physical, now.`,
                          coda: `The scene ends without resolution. It ends with momentum — and momentum has its own logic.` },
        'peak-intensity':{ prefix: `No room for subtlety. This is the scene the entire story has been building toward — the moment where every delay, every qualification, every retreat is finally unavailable.`,
                          coda: `When it ends, something irreversible has happened. The story cannot walk this back. It must live with what it has done.` },
    };
    const _pacing = _pacingIntentMap[_promptModifier] || _pacingIntentMap.standard;

    // ── [CI-1 Fix 2+4] Scene Type Detection Engine ───────────────
    // Detects intent from structure signals; builds elements by type.
    // Anti-repetition: rotates variant when same type used consecutively.
    const script = { heading, elements: [] };

    const _totalScenes = StoreBrain.scenes.length || 10;
    const _scenePct    = scene.num / _totalScenes;
    const _hasP = scene.characters.includes(prot.name);
    const _hasA = scene.characters.includes(ant.name);
    const _hasS = scene.characters.includes(sup.name);
    const _tension = _pacingEntry ? (_pacingEntry.tensionScore || 5) : 5;
    const _soloScene = scene.characters.length <= 1;

    // ── [CI-1.5 P1+P4] Midpoint: absolute index window (max 2 scenes).
    // Midpoint slot = scene index nearest 50% of total, ±1 scene only.
    // dark_night: high-tension solo act2 in the later portion (>65% through).
    const _midpointIdx = Math.round((_totalScenes - 1) * 0.5); // e.g. idx 4 in a 10-scene film
    var _sceneType;
    if      (scene.num === 1)                                                       _sceneType = 'opening';
    else if (scene.act === 'act3' && _scenePct >= 0.88 && _soloScene)              _sceneType = 'resolution';
    else if (scene.act === 'act3' && _hasA && _hasP)                               _sceneType = 'climax';
    else if (scene.act === 'act3' && _hasP)                                        _sceneType = 'resolution';
    else if (scene.act === 'act2' && idx === _midpointIdx)                         _sceneType = 'midpoint';
    else if (_hasP && _hasA)                                                        _sceneType = 'confrontation';
    else if (_hasP && _hasS && !_hasA && scene.act === 'act1')                     _sceneType = 'alliance';
    else if (_hasP && _hasS && !_hasA)                                             _sceneType = 'anchor';
    else if (_soloScene && scene.act === 'act1')                                   _sceneType = 'inciting';
    else if (_soloScene && scene.act === 'act2' && _scenePct >= 0.65 && _tension >= 6) _sceneType = 'dark_night';
    else if (_soloScene && _tension >= 6)                                          _sceneType = 'pressure';
    else if (_soloScene)                                                            _sceneType = 'reflection';
    else if (scene.act === 'act1')                                                  _sceneType = 'inciting';
    else                                                                            _sceneType = 'pressure';

    // Anti-repetition: rotate variant if same type used 2x consecutively
    window._swLastStructures = window._swLastStructures || [];
    var _nonRotatable = { opening: 1, climax: 1, resolution: 1, midpoint: 1, dark_night: 1 };
    if (!_nonRotatable[_sceneType] && window._swLastStructures.length >= 2) {
        var _last2 = window._swLastStructures.slice(-2);
        if (_last2[0] === _sceneType && _last2[1] === _sceneType) {
            var _rotateMap = { confrontation:'pressure', alliance:'anchor',
                anchor:'reflection', pressure:'reflection', reflection:'pressure', inciting:'pressure',
                dark_night:'reflection' };
            _sceneType = _rotateMap[_sceneType] || _sceneType;
        }
    }
    window._swLastStructures.push(_sceneType);
    if (window._swLastStructures.length > 5) window._swLastStructures.shift();

    // Store type for scoring reference
    if (!StoreBrain.scriptScenes[idx]) StoreBrain.scriptScenes[idx] = {};
    StoreBrain.scriptScenes[idx].detectedSceneType = _sceneType;

    // ── [CI-2a] Build ch object for _buildVariantElements ─────────
    const _ch = {
        pN, pLow, aN, aLow, sN, sLow, pFlaw,
        hasP: _hasP, hasA: _hasA, hasS: _hasS,
    };

    // ── [CI-2a] Read narrative context from prior generated scenes ─
    const _narrativeCtx = _readNarrativeContext(idx);

    // ── [CI-2a] Select variant (a/b/c) based on context + history ─
    const _selectedVariant = _selectSceneVariant(_sceneType, _narrativeCtx);

    // ── [CI-2a] Store variant alongside type for scoring / rewrite ─
    StoreBrain.scriptScenes[idx].selectedVariant = _selectedVariant;

    // ── [CI-2a] Build elements for (type × variant) ────────────────
    // ── [CI-2a] Build elements for (type × variant) ──────────────────
    const _rawElements = _buildVariantElements(_sceneType, _selectedVariant, _narrativeCtx, scene, _ch);
    // ── [CI-3a] Prose personalization pass (additive, safe) ────────────
    script.elements    = _personalizeElements(_rawElements, scene, _ch, _narrativeCtx, _sceneType);

    // [Phase I+] Inject pacing frame around the scene's existing elements.

    // prefix: tonal register opener (safe to skip if null / standard).
    // coda:   closing beat for high-intensity scenes (null for most).
    if (_pacing.prefix) {
        script.elements.unshift({ type: 'action', text: _pacing.prefix });
    }
    if (_pacing.coda) {
        // Remove any trailing transition before appending, then re-add it.
        const lastEl = script.elements[script.elements.length - 1];
        const hasTransition = lastEl && lastEl.type === 'transition';
        const transition    = hasTransition ? script.elements.pop() : null;
        script.elements.push({ type: 'action', text: _pacing.coda });
        if (transition) script.elements.push(transition);
    }

    // ── [CI-2c] Build director note (always, stored on scriptObj) ────
    const _directorNote = _buildDirectorNote(_sceneType, _selectedVariant, _narrativeCtx, scene, _ch);

    const scriptObj = { heading, elements: script.elements, idx, scene, directorNote: _directorNote };
    window._swCurrentScript = scriptObj;
    renderScreenplay(scriptObj);
    runScriptDiscussion(idx, scriptObj);
    testSceneScript(scriptObj);

    // [Phase J] Score this scene after rendering — advisory only.
    scoreScriptScene(idx, scriptObj);
    scoreScriptProject();

    // [Phase K] Render scorecard UI — read-only, guidance framing only.
    renderScorecard(idx);
}

// ═══════════════════════════════════════════════════════════════
// WAVE 4 PHASE J — SCORING ENGINE v2
// Structural health / revision guidance only.
// No creative judgment. Scores inform rewrite (Phase L), not approval gates.
// ═══════════════════════════════════════════════════════════════

/**
 * scoreScene(idx, scriptObj)
 * Reads scene + script data, computes a 6-dimension structural scorecard,
 * writes it into StoreBrain.scriptScenes[idx].scorecard.
 *
 * Pacing dimension:
 *   - null if no approved tensionCurve (legacy safe)
 *   - composite computed over remaining 5 dims only in that case
 *
 * Returns the scorecard object.
 */
function scoreScriptScene(idx, scriptObj) {
    // ── Source data ──────────────────────────────────────────────
    const scene   = StoreBrain.scenes[idx];
    const chars   = StoreBrain.characters || [];
    const theme   = StoreBrain.selectedTheme || {};
    const slot    = StoreBrain.sceneMap[idx] || {};
    const prot    = chars.find(c => c.role === 'protagonist') || chars[0] || { name: '' };
    const ant     = chars.find(c => c.role === 'antagonist')  || { name: '' };
    const elems   = (scriptObj && scriptObj.elements) ? scriptObj.elements : [];

    if (!scene) return null;

    const anchor    = slot.anchor || 'freebeat';
    const hasA      = elems.some(e => e.type === 'dialogue' && e.char === ant.name.toUpperCase());
    const hasP      = elems.some(e => e.type === 'dialogue' && e.char === prot.name.toUpperCase());
    const totalEl   = elems.length || 1;
    const dlgItems  = elems.filter(e => e.type === 'dialogue');
    const actItems  = elems.filter(e => e.type === 'action');
    const dlgCount  = dlgItems.length;
    const actCount  = actItems.length;
    const flags     = [];

    // ── 1. Dramatic (✔️ conflict advancement) ─────────────────────
    const anchorWeight = { climax: 9, darkNight: 8, midpoint: 8,
                           inciting: 7, opening: 6, resolution: 7, freebeat: 5 };
    let dramatic = anchorWeight[anchor] || 5;
    if (hasA && hasP)                            dramatic = Math.min(dramatic + 1, 10);
    if (scene.act === 'act3' && dlgCount === 0)  dramatic = Math.max(dramatic - 1, 1);
    if (totalEl < 3)                             dramatic = Math.max(dramatic - 1, 1);

    // ── 2. Character (✔️ protagonist arc visibility) ───────────────
    let character = 5;
    if (hasP)                                    character += 1;
    if (prot.flaw && prot.flaw.length > 5)       character += 1;
    if (scene.act === 'act3')                    character += 1;
    if (dlgCount === 0 && actCount >= 2)         character += 1;  // solo scene
    if (scene.characters && scene.characters.length === 1 &&
        scene.characters[0] === prot.name)       character += 1;  // solo protagonist
    character = Math.min(character, 10);

    // ── 3. Dialogue (✔️ subtext density, economy) ───────────────
    let dialogue;
    if (dlgCount === 0) {
        // No dialogue is valid for some scenes (solo, action-driven)
        const isSoloAct = scene.characters && scene.characters.length === 1;
        dialogue = isSoloAct ? 7 : 5;
        if (!isSoloAct) flags.push('dialogue-absent');
    } else {
        // Subtext signal: presence of parentheticals
        const parenthCount  = dlgItems.filter(d => d.parenthetical).length;
        const parenthRatio  = parenthCount / dlgCount;
        // Economy: avg dialogue words (shorter = sharper)
        const avgWords      = dlgItems.reduce((s, d) => s + (d.line || '').split(' ').length, 0) / dlgCount;
        dialogue = 6;
        if (parenthRatio >= 0.4)   dialogue += 1;  // strong subtext use
        if (parenthRatio >= 0.6)   dialogue += 1;  // excellent subtext use
        if (avgWords <= 12)        dialogue += 1;  // tight lines
        if (avgWords > 30)         dialogue -= 1;  // over-explained
        dialogue = Math.max(1, Math.min(dialogue, 10));
    }

    // ── 4. Pacing (✔️ energy vs approved tension) ──────────────
    // GUARD: null if no approved pacing curve.
    let pacing = null;
    const tensionEntry = StoreBrain.pacingProfile?.tensionCurve?.[idx];
    if (tensionEntry) {
        const targetScore  = tensionEntry.tensionScore;
        // actualEnergy: normalized element activity 1-10
        const activityRaw  = (dlgCount * 1.2 + actCount * 0.8) / Math.max(totalEl, 1);
        const actualEnergy = Math.max(1, Math.min(10, Math.round(activityRaw * 10)));
        const gap          = Math.abs(actualEnergy - targetScore);
        pacing             = Math.max(1, Math.min(10, 10 - gap * 2));

        if (gap >= 3)                            flags.push('pacing-mismatch');
        if (targetScore >= 9 && dlgCount === 0)  flags.push('peak-needs-dialogue');
        if (tensionEntry.isRestBeat && dlgCount > actCount) flags.push('rest-beat-overloaded');
    }

    // ── 5. Thematic (✔️ theme statement presence) ──────────────
    let thematic = 5;
    const themeStmt  = (theme.statement || '').toLowerCase();
    const sceneGoal  = (scene.goal || '').toLowerCase();
    const anchorLbl  = (slot.anchorLabel || '').toLowerCase();

    if (themeStmt.length > 5) {
        // Keyword overlap between theme statement and scene descriptors
        const themeWords = themeStmt.split(/\W+/).filter(w => w.length > 4);
        const sceneText  = `${sceneGoal} ${anchorLbl} ${scene.location || ''}`.toLowerCase();
        const matches    = themeWords.filter(w => sceneText.includes(w)).length;
        thematic += Math.min(matches, 3);   // max +3 from keyword match
    }
    // Climax and resolution scenes carry thematic weight structurally
    if (['climax','resolution','darkNight'].includes(anchor)) thematic += 1;
    thematic = Math.min(thematic, 10);
    if (thematic <= 5) flags.push('thematic-weak');

    // ── 6. Craft (✔️ action economy, element balance, beat density) ────
    let craft = 6;
    // Action line word economy (target: 15-40 words per beat)
    if (actCount > 0) {
        const avgActWords = actItems.reduce((s, a) => s + (a.text || '').split(' ').length, 0) / actCount;
        if (avgActWords <= 40)   craft += 1;  // economical action lines
        if (avgActWords > 70)    craft -= 1;  // over-written action
    }
    // Element count health
    if (totalEl >= 4 && totalEl <= 8)  craft += 1;  // optimal beat density
    if (totalEl > 12)                  craft -= 1;  // over-stuffed
    if (totalEl < 2)                   craft -= 2;  // nearly empty
    // Type balance: avoid all-action or all-dialogue
    const dlgRatio = dlgCount / totalEl;
    if (dlgRatio > 0 && dlgRatio < 0.85)  craft += 1;  // mixed types
    craft = Math.max(1, Math.min(craft, 10));

    // ── Composite score ──────────────────────────────────────────
    // If pacing = null (no approved curve): 5 dims, weights redistributed.
    let composite;
    if (pacing !== null) {
        composite = (
            dramatic  * 0.25 +
            character * 0.20 +
            pacing    * 0.20 +
            dialogue  * 0.15 +
            thematic  * 0.12 +
            craft     * 0.08
        );
    } else {
        // Redistribute pacing weight (0.20) proportionally across remaining 5
        composite = (
            dramatic  * 0.31 +
            character * 0.25 +
            dialogue  * 0.19 +
            thematic  * 0.15 +
            craft     * 0.10
        );
    }
    composite = parseFloat(composite.toFixed(1));

    const scorecard = {
        dramatic, character, dialogue, pacing, thematic, craft,
        composite,
        flags,
        scoredAt: Date.now(),
    };

    // ── Write to Brain ──────────────────────────────────────────
    if (StoreBrain.scriptScenes[idx]) {
        StoreBrain.scriptScenes[idx].scorecard = scorecard;
    }

    console.debug(
        `[Phase J] Scene ${idx + 1} scored: composite ${composite}` +
        (flags.length ? ` | flags: ${flags.join(', ')}` : ' | clean')
    );

    return scorecard;
}

/**
 * scoreProject()
 * Aggregates all available scene scorecards into StoreBrain.projectScore.
 * Runs after every scoreScene() call.
 * Only includes scenes that have a scorecard (others are skipped).
 */
function scoreScriptProject() {
    const entries = Object.values(StoreBrain.scriptScenes)
        .filter(s => s && s.scorecard);

    if (entries.length === 0) return;

    const dims = ['dramatic','character','dialogue','pacing','thematic','craft'];
    const sums = {};
    const counts = {};
    dims.forEach(d => { sums[d] = 0; counts[d] = 0; });

    entries.forEach(s => {
        dims.forEach(d => {
            const v = s.scorecard[d];
            if (v !== null && v !== undefined) {
                sums[d]   += v;
                counts[d] += 1;
            }
        });
    });

    const dimAvgs = {};
    dims.forEach(d => {
        dimAvgs[d] = counts[d] > 0
            ? parseFloat((sums[d] / counts[d]).toFixed(1))
            : null;
    });

    // Project composite: weighted average of available dimension averages
    const wts  = { dramatic:0.25, character:0.20, pacing:0.20,
                   dialogue:0.15, thematic:0.12, craft:0.08 };
    let   wSum = 0, wTot = 0;
    dims.forEach(d => {
        if (dimAvgs[d] !== null) { wSum += dimAvgs[d] * wts[d]; wTot += wts[d]; }
    });
    const composite = wTot > 0 ? parseFloat((wSum / wTot).toFixed(1)) : null;

    // Weakest / Strongest (among dims with data)
    const ranked = dims
        .filter(d => dimAvgs[d] !== null)
        .sort((a, b) => dimAvgs[a] - dimAvgs[b]);

    StoreBrain.projectScore = {
        composite,
        dimensions:  dimAvgs,
        weakest:     ranked[0]   || null,
        strongest:   ranked[ranked.length - 1] || null,
        scoredAt:    Date.now(),
    };

    console.debug(
        `[Phase J] Project scored: composite ${composite}` +
        ` | weakest: ${StoreBrain.projectScore.weakest}` +
        ` | strongest: ${StoreBrain.projectScore.strongest}`
    );
}

// ═══════════════════════════════════════════════════════════════
// WAVE 4 PHASE K — SCORECARD UI
// Read-only guidance framing. No rewrite. No export.
// Language: Structural Health / Good / Fair / Needs Work
// ═══════════════════════════════════════════════════════════════


function renderScorecard(idx) {
    const el = document.getElementById('sw-scorecard');
    if (!el) return;

    const entry = StoreBrain.scriptScenes[idx];
    const sc    = entry && entry.scorecard;

    // Clean empty state — hide until score exists
    if (!sc) { el.style.display = 'none'; return; }

    // Show block
    el.style.display = '';

    // ── Badge + composite ──────────────────────────────────────
    const compEl  = document.getElementById('sw-scorecard-composite');
    const badgeEl = document.getElementById('sw-scorecard-badge');
    const c       = sc.composite;

    let badgeText, badgeCls;
    if      (c >= 7.5) { badgeText = 'Good';        badgeCls = 'badge-good'; }
    else if (c >= 5.5) { badgeText = 'Fair';         badgeCls = 'badge-fair'; }
    else               { badgeText = 'Needs Work';   badgeCls = 'badge-needs-work'; }

    if (compEl)  compEl.textContent  = `${c} / 10`;
    if (badgeEl) {
        badgeEl.textContent = badgeText;
        badgeEl.className   = `sw-scorecard-badge ${badgeCls}`;
    }

    // ── Dimension bars ──────────────────────────────────────
    const barsEl = document.getElementById('sw-scorecard-bars');
    if (barsEl) {
        const dims = [
            { key: 'dramatic',  label: 'Dramatic'  },
            { key: 'character', label: 'Character' },
            { key: 'dialogue',  label: 'Dialogue'  },
            { key: 'pacing',    label: 'Pacing'    },
            { key: 'thematic',  label: 'Thematic'  },
            { key: 'craft',     label: 'Craft'     },
        ];

        barsEl.innerHTML = dims.map(d => {
            const v    = sc[d.key];
            const isNull = v === null || v === undefined;
            const pct  = isNull ? 0 : Math.round((v / 10) * 100);
            const isWeak   = !isNull && v < 6;
            const fillCls  = isNull ? 'fill-null' : (v >= 7 ? 'fill-good' : v >= 5 ? 'fill-fair' : 'fill-weak');
            const rowCls   = isWeak ? 'sw-score-row dim-weak' : 'sw-score-row';
            const valText  = isNull ? '—' : v;

            return `<div class="${rowCls}">
                <span class="sw-score-label">${d.label}</span>
                <div class="sw-score-track">
                    <div class="sw-score-fill ${fillCls}" style="width:0%"
                         data-pct="${pct}"></div>
                </div>
                <span class="sw-score-val">${valText}</span>
            </div>`;
        }).join('');

        // Animate bars after a paint frame
        requestAnimationFrame(() => {
            barsEl.querySelectorAll('.sw-score-fill[data-pct]').forEach(bar => {
                bar.style.width = bar.dataset.pct + '%';
            });
        });
    }

    // ── Flag pills ──────────────────────────────────────────
    const flagsEl = document.getElementById('sw-scorecard-flags');
    if (flagsEl) {
        if (!sc.flags || sc.flags.length === 0) {
            flagsEl.innerHTML = '';
        } else {
            const labelMap = {
                'dialogue-absent':       'No dialogue',
                'pacing-mismatch':       'Pacing mismatch',
                'peak-needs-dialogue':   'Peak: add dialogue',
                'rest-beat-overloaded':  'Rest overloaded',
                'thematic-weak':         'Theme weak',
            };
            flagsEl.innerHTML = sc.flags
                .map(f => `<span class="sw-score-flag">${labelMap[f] || f}</span>`)
                .join('');
        }
    }

    // [S9 / Phase L] Show rewrite trigger and set label based on whether
    // a rewrite already exists for this scene in _swRewriteStore.
    // User must click — no auto-run.
    const trigger = document.getElementById('sw-rewrite-trigger');
    if (trigger) {
        trigger.style.display = '';
        const rwBtn = document.getElementById('sw-rewrite-btn');
        if (rwBtn && rwBtn.querySelector('span')) {
            const hasExistingRw = window._swRewriteStore && window._swRewriteStore[idx];
            rwBtn.querySelector('span').textContent = hasExistingRw
                ? '\u27f3 Regenerate Rewrite'
                : '\u27f3 Suggest Rewrite';
        }
    }
}

// ════════════════════════════════════════════════════════════════
// WAVE 4 PHASE L — REWRITE INTEGRATION
// Non-destructive. Original preserved until explicit Approve Rewrite.
// Rewrite is user-triggered only — no auto-run.
// Pacing intent always included in directive when available.
// ════════════════════════════════════════════════════════════════

// [Phase L] State — rewrite data lives here, NOT in StoreBrain, until approved.
window._swRewriteStore = {};  // { [idx]: { directive, elements, heading, scorecard } }
window._swActiveTab    = 'original';  // 'original' | 'rewrite'

// ═══════════════════════════════════════════════════════════════
// CI-2b — PSYCHOLOGICALLY PRECISE REWRITE DIRECTIVES
// _buildFlawPhaseInstruction : arc-position-aware flaw directive
// _buildNarrativePrefix      : story-state-aware rewrite prefix
// ═══════════════════════════════════════════════════════════════

/**
 * _buildFlawPhaseInstruction(flaw, pct, context)
 * Returns a rewrite instruction calibrated to where in the arc the flaw
 * currently sits. Four phases:
 *   invisible  (0-39%)  — looks like competence, not yet named
 *   surfacing  (40-64%) — starts costing something minor
 *   dominating (65-84%) — actively destructive, no longer hideable
 *   breaking   (85-100%)— forced confrontation, cannot be managed
 */
function _buildFlawPhaseInstruction(flaw, pct, context) {
    if (!flaw) return null;
    var phase = pct < 0.40 ? 'invisible'
              : pct < 0.65 ? 'surfacing'
              : pct < 0.85 ? 'dominating'
              :               'breaking';
    var flawLabel = '\u201c' + flaw + '\u201d';
    switch (phase) {
        case 'invisible':
            return `Arc position (${Math.round(pct*100)}%): the flaw ${flawLabel} should read as competence here, not weakness. The audience senses the shadow but cannot name it yet. Do not label it a flaw — let it look like a reasonable strategy.`;
        case 'surfacing':
            return `Arc position (${Math.round(pct*100)}%): the flaw ${flawLabel} is beginning to cost something. The character does not recognize the cost as flaw-related yet — make the consequence specific and small. Visible to the audience; dismissible to the character.`;
        case 'dominating':
            return `Arc position (${Math.round(pct*100)}%): the flaw ${flawLabel} is now actively destructive. It cannot be hidden behind competence or framed as a choice. Make the cost of it concrete and unrecoverable within this scene.`;
        case 'breaking':
            return `Arc position (${Math.round(pct*100)}%): the flaw ${flawLabel} is breaking open. Do not allow the character to manage it. Force the confrontation with what the flaw has always been protecting against — the scene must not end with the flaw intact.`;
        default: return null;
    }
}

/**
 * _buildNarrativePrefix(idx, context, scType)
 * Reads the story state from context (built by _readNarrativeContext)
 * and returns a single orienting statement that tells the rewriter:
 *   - where we are in the story
 *   - what has built up before this scene
 *   - what structural obligation this scene now carries
 */
function _buildNarrativePrefix(idx, context, scType) {
    var prot   = (StoreBrain.characters || []).find(function(c){ return c.role === 'protagonist'; }) || { name: 'the protagonist' };
    var total  = (StoreBrain.scenes || []).length || 10;
    var pct100 = Math.round(((idx + 1) / total) * 100);
    var parts  = [];

    // Progress position
    parts.push('Scene ' + (idx + 1) + ' of ' + total + ' (' + pct100 + '% through).');

    // Prior trajectory
    var priorN = context.priorTypes.length;
    if (priorN === 0) {
        parts.push('This is the first generated scene. Establish the world and character baseline with complete specificity.');
    } else {
        var last3    = context.priorTypes.slice(-3);
        var last3Str = last3.map(function(t){ return t.replace('_', ' '); }).join(' \u2192 ');
        parts.push('Prior scene trajectory: [' + last3Str + '].');
        // Trajectory instruction
        switch (context.trajectory) {
            case 'rising':   parts.push('Tension has been rising. This scene must not plateau \u2014 accelerate, break, or force a choice.'); break;
            case 'falling':  parts.push('After elevated tension, this scene should breathe \u2014 space without resolution.'); break;
            case 'volatile': parts.push('The story has been tonally unstable. This scene should provide a moment of clarity, even if brief.'); break;
            case 'plateau':  parts.push('Intensity has been stable. Introduce friction or a shift in position.'); break;
        }
    }

    // Protagonist role (only meaningful with 2+ prior scenes)
    if (priorN >= 2) {
        switch (context.protagonistRole) {
            case 'active':
                parts.push(prot.name + ' has been initiating \u2014 driving and confronting. Watch for willfulness masking the flaw. This scene should reveal a limit.');
                break;
            case 'reactive':
                parts.push(prot.name + ' has been reacting, not choosing. This scene should demand an active choice \u2014 or deepen why ' + prot.name + ' cannot yet make one.');
                break;
            case 'mixed':
                if (priorN >= 4) parts.push(prot.name + ' has been oscillating between action and reaction. Clarify which mode is operating here \u2014 and whether it is working.');
                break;
        }
    }

    // Antagonist note (only for confrontation-bearing types)
    var antTypes = ['confrontation', 'midpoint', 'climax', 'pressure'];
    if (!context.antagonistMet && antTypes.indexOf(scType) >= 0) {
        parts.push('The antagonist has not appeared in any previously generated scene. If present here, treat this as a first true encounter \u2014 its weight should be felt.');
    }

    // Late-act stripping note
    if (context.actPosition === 'late') {
        parts.push('This scene is late in its act. Strip everything that is not essential \u2014 only character, cost, or consequence.');
    }

    // [CI-2d] Character relationship context — append prot↔ant dynamic when available
    var _rels = StoreBrain.characterRelationships;
    if (_rels && _rels.protAnt && priorN >= 1) {
        // Use first sentence only to keep the prefix concise
        var _relSentence = _rels.protAnt.split('.')[0];
        if (_relSentence) parts.push('Established dynamic: ' + _relSentence + '.');
    }

    // [CI-4c] Narrative power-position orientation — one sentence only.
    // Fires when the prior scene left a non-neutral powerDelta.
    // Orients the rewriter to the protagonist's entry position without
    // recapping the prior scene — forward-facing, not backward-reporting.
    if (context.priorNarrativeState) {
        var _pd = context.priorNarrativeState.powerDelta;
        if      (_pd === 'protagonist_lost')
            parts.push('The prior scene cost something real. What follows opens with ' + prot.name + ' at a disadvantage — the opponent holds the current ground.');
        else if (_pd === 'protagonist_gained')
            parts.push('The prior scene shifted the balance. What follows opens with ' + prot.name + ' holding that ground — the scene should register the difference.');
        else if (_pd === 'contested')
            parts.push('The prior scene resolved nothing. Both positions are still live — what follows opens with the same unresolved forces in the room.');
    }

    return parts.join(' ');
}

/**
 * _generateRewriteDirectives(scriptObj, idx, context)
 * [CI-6a] Score-Guided Rewrite Intelligence — single highest-priority directive.
 *
 * Synthesises CI-2 scorecard, CI-3c emotional carry-over, CI-4a narrative
 * state, and CI-5a pacing analysis into ONE scene-specific, element-anchored
 * rewrite directive. Returns null when no meaningful signal is detected.
 *
 * Priority order (first match wins):
 *   1. Emotional re-entry failure  (CI-3c) — most narratively costly
 *   2. Narrative stagnation        (CI-4a) — arc repetition
 *   3. Pacing underwritten         (CI-5a or draft word count fallback)
 *   4. Scorecard-specific          (CI-2, element-anchored)
 *
 * Output: string ~100-120 words or null. State writes: none.
 * Fail-safe: returns null on any internal error.
 */
function _generateRewriteDirectives(scriptObj, idx, context) {
    try {
        var _sc   = (StoreBrain.scriptScenes[idx] || {}).scorecard || null;
        var _els  = (scriptObj && scriptObj.elements) || [];
        var _prot = (StoreBrain.characters || []).find(function(c) { return c.role === 'protagonist'; }) || { name: 'Protagonist', flaw: '' };
        var _ant  = (StoreBrain.characters || []).find(function(c) { return c.role === 'antagonist';  }) || { name: 'Antagonist' };
        var _pName = _prot.name;
        var _aName = _ant.name;

        // ── Element anchoring — real prose fragments for specificity ──────────
        var _firstAct = _els.find(function(e) { return e.type === 'action'; })   || {};
        var _firstDlg = _els.find(function(e) { return e.type === 'dialogue'; }) || {};
        var _actFrag  = (_firstAct.text || '').split(/\s+/).slice(0, 8).join(' ');
        var _dlgFrag  = (_firstDlg.line || '').split(/\s+/).slice(0, 10).join(' ');

        // ── Signal sources ────────────────────────────────────────────────────
        var _priorES = (context || {}).priorEmotionalState || null;
        var _narArc  = (context || {}).narrativeArc        || [];

        // CI-5a: pacing analysis on approved scenes
        var _p5 = null;
        try { _p5 = _analyzePacingAcrossApprovedScenes(); } catch(_e5) {}
        var _stagn = _p5 ? (_p5.stagnantScenes || []).find(function(s) { return s.idx === idx; }) : null;

        // Draft pacing fallback — compute word count directly from elements
        var _tc      = (StoreBrain.pacingProfile || {}).tensionCurve || [];
        var _tScore  = (_tc[idx] || {}).tensionScore || 5;
        var _draftWC = _els.reduce(function(sum, e) {
            return sum + (e.text || e.line || '').split(/\s+/).filter(Boolean).length;
        }, 0);

        // ── PRIORITY 1: Emotional re-entry failure (CI-3c) ───────────────────
        // Fires: prior scene left a high-cost state AND character dim is weak.
        var _costlyStates = ['devastated', 'fractured', 'charged', 'unresolved', 'contested'];
        if (_priorES && _costlyStates.indexOf(_priorES.state) >= 0 && _sc && _sc.character < 7) {
            var _anchorE = _actFrag ? ('\u201c' + _actFrag + '\u2026\u201d') : 'the opening beat';
            return 'REWRITE GUIDANCE \u2014 Emotional re-entry: The prior scene left '
                + _pName + ' ' + _priorES.state + '. That weight isn\u2019t visible in '
                + _anchorE + ' \u2014 the scene enters clean when it should carry something forward. '
                + 'Find where the prior cost surfaces: over-control, deflection, or a reaction '
                + _pName + ' immediately manages. Neither collapse nor composure \u2014 '
                + 'show the management of both.';
        }

        // ── PRIORITY 2: Narrative stagnation (CI-4a) ─────────────────────────
        // Fires: 2+ consecutive protagonist_lost in arc AND dramatic dim weak.
        var _lostCount = _narArc.filter(function(d) { return d === 'protagonist_lost'; }).length;
        if (_lostCount >= 2 && _sc && _sc.dramatic < 7) {
            var _arcN    = _narArc.length;
            var _fAnchor = _dlgFrag
                ? ('Before \u201c' + _dlgFrag + '\u2026\u201d lands')
                : 'Somewhere in the scene';
            return 'REWRITE GUIDANCE \u2014 Narrative pattern: '
                + _lostCount + ' of the last ' + _arcN + ' approved scenes have left '
                + _pName + ' at a deficit \u2014 this draft exits the same way. '
                + _fAnchor + ', find the moment where '
                + _pName + ' gets one thing: a word forced from ' + _aName
                + ', a position made explicit, or a moment that changes what\u2019s possible next. '
                + 'The arc needs movement, even if ' + _pName + ' doesn\u2019t claim it.';
        }

        // ── PRIORITY 3: Pacing underwritten (CI-5a or draft fallback) ────────
        if (_stagn && _stagn.reason === 'underwritten') {
            var _dlgA = _dlgFrag ? ('\u201c' + _dlgFrag + '\u2026\u201d') : 'the key exchange';
            return 'REWRITE GUIDANCE \u2014 Pacing: Tension weight is ' + _stagn.tensionScore
                + '/10 but this draft runs ' + _stagn.wordCount + ' words with '
                + Math.round(_stagn.dialogueDensity * 100) + '% dialogue. '
                + _dlgA + ' is carrying the scene\u2019s full dramatic load. '
                + 'Expand by inhabiting the beat immediately after the key line \u2014 '
                + 'the pause, the repositioning, what ' + _pName
                + ' does before the scene moves on. Don\u2019t add description. '
                + 'Add the scene staying inside the moment.';
        }
        if (_tScore >= 7 && _draftWC > 0 && _draftWC < 80) {
            var _dlgA2 = _dlgFrag ? ('\u201c' + _dlgFrag + '\u2026\u201d') : 'the key exchange';
            return 'REWRITE GUIDANCE \u2014 Pacing: This draft runs ' + _draftWC
                + ' words against a tension weight of ' + _tScore + '/10. '
                + _dlgA2 + ' is carrying more than it can hold alone. '
                + 'Expand by inhabiting the beat after the key line \u2014 not more setup but '
                + 'more time inside the confrontation. The scene is exiting '
                + 'before the pressure has done its work.';
        }

        // ── PRIORITY 4: Scorecard-specific, element-anchored (CI-2) ──────────
        if (_sc) {
            // Dialogue: weak AND average line is over-long
            var _dlgEls  = _els.filter(function(e) { return e.type === 'dialogue'; });
            var _avgDlgW = _dlgEls.length > 0
                ? Math.round(_dlgEls.reduce(function(s, e) {
                    return s + (e.line || '').split(/\s+/).length;
                  }, 0) / _dlgEls.length)
                : 0;
            if (_sc.dialogue < 7 && _dlgEls.length > 0 && _avgDlgW > 20) {
                var _dlgA3 = _dlgFrag ? ('\u201c' + _dlgFrag + '\u2026\u201d') : 'The first exchange';
                return 'REWRITE GUIDANCE \u2014 Dialogue economy: '
                    + _dlgA3
                    + ' is running long \u2014 the line explains rather than implies. '
                    + 'Cut each speech to its sharpest 6 words and check whether the scene holds. '
                    + 'Subtext lives in what isn\u2019t said. Add at least one parenthetical '
                    + 'to signal how a line is being managed, not what it means.';
            }
            // Dramatic: weak AND dialogue anchor exists
            if (_sc.dramatic < 6 && _dlgFrag) {
                return 'REWRITE GUIDANCE \u2014 Dramatic stakes: '
                    + '\u201c' + _dlgFrag + '\u2026\u201d exits without changing anything. '
                    + 'Find the exact moment where ' + _aName + '\u2019s position '
                    + 'should have forced a response from ' + _pName
                    + ' \u2014 and show what ' + _pName + ' does instead of giving one. '
                    + 'Something must be said, refused, or revealed '
                    + 'that was not on the table at the top of the scene.';
            }
            // Thematic: weak AND theme statement exists
            var _theme6 = StoreBrain.selectedTheme || {};
            if (_sc.thematic < 6 && _theme6.statement) {
                var _thShort = _theme6.statement.length > 50
                    ? _theme6.statement.substring(0, 50) + '\u2026'
                    : _theme6.statement;
                var _actA = _actFrag
                    ? ('\u201c' + _actFrag + '\u2026\u201d')
                    : 'the scene\u2019s action lines';
                return 'REWRITE GUIDANCE \u2014 Thematic embodiment: The theme \u2014 \u201c'
                    + _thShort + '\u201d \u2014 is absent from '
                    + _actA + '. Find one moment where it is dramatized through '
                    + 'a specific physical choice or refusal \u2014 not stated in dialogue. '
                    + 'Embodiment over assertion: the action carries what the character cannot say.';
            }
        }

        return null;  // all signals clean — no directive needed
    } catch (_ci6Err) {
        return null;  // fail silently — never interrupt rewrite flow
    }
}

/**
 * _buildRewriteDirective(idx, sc)
 * Assembles a targeted rewrite directive from:
 *   - [CI-2b] Narrative prefix (story state, trajectory, protagonist role)
 *   - Scene-type structural directive
 *   - [CI-2b] Arc-aware flaw phase instruction
 *   - Weak scorecard dimensions (< 6)
 *   - Active pacing promptModifier (from approved curve)
 * Returns an array of directive strings.
 */
function _buildRewriteDirective(idx, sc) {
    const directive = [];
    const prot   = (StoreBrain.characters || []).find(c => c.role === 'protagonist') || { name: 'protagonist', flaw: '' };
    const theme  = StoreBrain.selectedTheme || {};
    const scene  = StoreBrain.scenes[idx] || {};
    const scType = (StoreBrain.scriptScenes[idx] || {}).detectedSceneType || 'pressure';

    // ── [CI-2b] Narrative prefix — story state + trajectory + role ─
    const _ctx2b    = _readNarrativeContext(idx);
    const _totalSc  = (StoreBrain.scenes || []).length || 10;
    const _scenePct = scene.num ? scene.num / _totalSc : (idx + 1) / _totalSc;
    directive.push(_buildNarrativePrefix(idx, _ctx2b, scType));

    // ── Scene-type structural directive (CI-1, preserved) ─────────
    const typeDirectives = {
        opening:       `This is the opening scene. Let the visual world establish itself before the character enters. Every object should carry information about ${prot.name}'s internal state. Avoid dialogue unless it reveals the flaw in subtext.`,
        inciting:      `This is the inciting scene. The disruption must feel specific, not generic — find the particular detail that makes it reach into ${prot.name}'s particular life. The decision at the end should feel both inevitable and costly.`,
        alliance:      `This is an alliance scene. The dynamic should feel comfortable on the surface and quietly strained underneath. What ${prot.name} and their ally don't say is more important than what they say.`,
        confrontation: `This is a confrontation scene. Make the stakes explicit — each character needs something the other refuses to give. Raise the specific obstacle: a revealed belief, a line that cannot be uncrossed.`,
        anchor:        `This is an emotional anchor scene. Let silence carry weight. ${prot.name} should be stripped of their defense mechanism. The supporting character asks the question that ${prot.name} cannot yet answer honestly.`,
        midpoint:      `This is the midpoint scene. The reversal should recontextualize everything we thought we understood. ${prot.name}'s goal must be revealed as incomplete — not wrong, but insufficient.`,
        pressure:      `This is a pressure scene. We should see ${prot.name}'s flaw${prot.flaw ? ' — "' + prot.flaw + '" —' : ''} activate under external load. The cost of the flaw must be visible and specific.`,
        dark_night:    `This is the dark night of the soul. ${prot.name} is at their lowest. The flaw they have carried through the entire story is no longer a strategy — it is a prison. The scene must show the character confronting what they have never been willing to name.`,
        reflection:    `This is a reflection scene. ${prot.name} is alone with a decision. Cut any action that could be two characters — this scene's power is in solitude. The decision must emerge from the body before it reaches words.`,
        climax:        `This is the climax. Every line must earn its place. ${prot.name} should demonstrate their arc — the person they have become, not the person they were. Remove any hedging: the choice must be unambiguous and costly.`,
        resolution:    `This is the resolution. It should echo the opening without repeating it. Restraint is everything. Trust the images — the final action should do the work words cannot. Leave space.`,
    };
    if (typeDirectives[scType]) directive.push(typeDirectives[scType]);

    // ── [CI-2b] Flaw phase instruction ─────────────────────────────
    // Appended for scene types that actively engage the flaw in their
    // structural job. Not appended for purely external types (opening, alliance).
    const _flawActiveTypes = ['pressure','dark_night','anchor','reflection','confrontation','climax','inciting'];
    if (prot.flaw && _flawActiveTypes.indexOf(scType) >= 0) {
        const _flawInstr = _buildFlawPhaseInstruction(prot.flaw, _scenePct, _ctx2b);
        if (_flawInstr) directive.push(_flawInstr);
    }

    // ── [CI-6a] Score-Guided Rewrite Intelligence ──────────────────────────
    // Replaces generic scorecard patches with scene-specific, element-anchored
    // guidance when meaningful CI-2/3/4/5 signals are available.
    // Falls back to generic patches (existing behavior) when CI-6a returns null.
    var _ci6Dir = _generateRewriteDirectives(window._swCurrentScript || null, idx, _ctx2b);
    if (_ci6Dir) {
        directive.push(_ci6Dir);
    } else {
        // [CI-1 preserved fallback] Generic scorecard patches
    if (sc && sc.dramatic  !== null && sc.dramatic  < 6) directive.push(`Raise dramatic stakes — make the conflict advance more visibly in this scene.`);
    if (sc && sc.character !== null && sc.character < 6) directive.push(`Show ${prot.name}'s flaw — let it cost them something here. Show, don't tell.`);
    if (sc && sc.dialogue  !== null && sc.dialogue  < 6) directive.push(`Sharpen dialogue: fewer words, more subtext. Add at least one parenthetical to signal intent.`);
    if (sc && sc.thematic  !== null && sc.thematic  < 6) directive.push(theme.statement
        ? `Activate the theme: \u201c${theme.statement}\u201d \u2014 let it surface in action or subtext.`
        : `Make the scene\u2019s thematic purpose clearer through action or subtext.`);
    if (sc && sc.craft     !== null && sc.craft     < 6) directive.push(`Tighten action lines: 2 sentences max per beat. Cut any line over 40 words.`);
    }  // end [CI-6a] else fallback


    // ── Pacing modifier ────────────────────────────────────────────
    const pacingEntry  = StoreBrain.pacingProfile?.tensionCurve?.[idx];
    const modifier     = pacingEntry?.promptModifier;
    const tensionScore = pacingEntry?.tensionScore;
    const pacingHints  = {
        quiet:            `The scene should breathe \u2014 unhurried, minimal, restrained.`,
        building:         `The tension should accumulate beat by beat \u2014 each line slightly tighter.`,
        'high-stakes':    `Every word should carry weight. Every silence should cost something.`,
        escalating:       `The scene should accelerate. The stakes are immediate \u2014 now.`,
        'peak-intensity': `This is the scene the story has been building toward. No room for subtlety.`,
    };
    if (modifier && modifier !== 'standard' && pacingHints[modifier]) {
        directive.push(`Pacing intent (score ${tensionScore}/10): ${pacingHints[modifier]}`);
    }

    if (directive.length === 0) directive.push(`Refine prose economy and tighten the arc across all elements.`);
    return directive;
}

/**
 * _buildRewriteElements(idx, originalElements)
 * Applies targeted modifications to the original elements based on scorecard weaknesses.
 * Returns NEW elements array — does NOT mutate originals.
 *
 * Strategy: starts with a deep copy, then applies patches:
 * - Re-applies pacing prefix/coda from _pacingIntentMap (removes old one first)
 * - thematic-weak → prepend thematic action line
 * - dialogue-absent (non-solo scene) → insert dialogue beat
 * - peak-needs-dialogue → insert character beat at climax
 */
function _buildRewriteElements(idx, originalElements) {
    const sc     = StoreBrain.scriptScenes[idx]?.scorecard;
    const scene  = StoreBrain.scenes[idx];
    const chars  = StoreBrain.characters || [];
    const prot   = chars.find(c => c.role === 'protagonist') || chars[0] || { name: 'PROTAGONIST' };
    const ant    = chars.find(c => c.role === 'antagonist')  || { name: 'ANTAGONIST' };
    const theme  = StoreBrain.selectedTheme || {};
    const pN     = prot.name.toUpperCase();
    const aN     = ant.name.toUpperCase();
    const pLow   = prot.name;

    // Deep copy originals
    let elems = JSON.parse(JSON.stringify(originalElements));

    // Strip existing pacing prefix/coda (first action line that matches any intentMap text)
    const intentMarkers = [
        'The scene breathes.',
        'Something is accumulating.',
        'The air in this scene has weight.',
        'The scene accelerates past the point',
        'No room for subtlety.',
        'The scene ends without resolution.',
        'When it ends, something irreversible',
    ];
    elems = elems.filter(e =>
        !(e.type === 'action' && intentMarkers.some(m => (e.text || '').startsWith(m)))
    );

    // Patch 1: thematic-weak → prepend thematic action
    if (sc && sc.thematic < 6 && theme.statement) {
        elems.unshift({
            type: 'action',
            text: `Beneath the immediate situation, something larger is at work — the question the entire story is asking: ${theme.statement}. It's present in this scene whether the characters speak it or not.`,
        });
    }

    // Patch 2: dialogue-absent on non-solo scene → insert a brief exchange
    const isSolo = scene.characters && scene.characters.length === 1;
    if (sc && sc.flags && sc.flags.includes('dialogue-absent') && !isSolo) {
        const dlgInsertIdx = Math.min(2, elems.length);
        elems.splice(dlgInsertIdx, 0,
            { type: 'dialogue', char: pN, parenthetical: 'quietly', line: `I hear you. I just don't know how to answer that yet.` },
            { type: 'dialogue', char: aN, parenthetical: 'a beat',  line: `That's the most honest thing you've said.` }
        );
    }

    // Patch 3: peak-needs-dialogue (climax with no dialogue) → insert decisive exchange
    if (sc && sc.flags && sc.flags.includes('peak-needs-dialogue')) {
        elems.push(
            { type: 'dialogue', char: pN, parenthetical: 'the choice is made', line: `This is what it comes down to.` },
            { type: 'dialogue', char: aN, line: `Yes. It always was.` }
        );
    }

    // Re-apply pacing prefix / coda
    const pacingEntry = StoreBrain.pacingProfile?.tensionCurve?.[idx];
    const modifier    = pacingEntry?.promptModifier || 'standard';
    const intentMap   = {
        quiet:            { prefix: `The scene breathes. Everything here is unhurried — the gestures small, the pauses deliberate, the silence earning its keep.`, coda: null },
        building:         { prefix: `Something is accumulating. The ordinariness of the moment is working against itself — each beat slightly tighter than the last.`, coda: null },
        'high-stakes':    { prefix: `The air in this scene has weight. Every word costs something. Every silence is a decision.`, coda: null },
        escalating:       { prefix: `The scene accelerates past the point where control is possible.`, coda: `The scene ends without resolution. It ends with momentum — and momentum has its own logic.` },
        'peak-intensity': { prefix: `No room for subtlety. This is the scene the entire story has been building toward.`, coda: `When it ends, something irreversible has happened. The story cannot walk this back.` },
    };
    const ip = intentMap[modifier];
    if (ip) {
        if (ip.prefix) elems.unshift({ type: 'action', text: ip.prefix });
        if (ip.coda) {
            const last = elems[elems.length - 1];
            const hasTr = last && last.type === 'transition';
            const tr    = hasTr ? elems.pop() : null;
            elems.push({ type: 'action', text: ip.coda });
            if (tr) elems.push(tr);
        }
    }

    return elems;
}

/**
 * rewriteScene(idx)
 * User-triggered. Builds directive + rewrite elements.
 * Stores in window._swRewriteStore[idx] — does NOT touch StoreBrain.
 * Shows the tab bar and rewrite panel.
 */
function rewriteScene(idx) {
    if (idx === null || idx === undefined) return;
    const entry = StoreBrain.scriptScenes[idx];
    const sc    = entry && entry.scorecard;
    if (!sc) return;  // can't rewrite without scorecard

    const origScript = window._swCurrentScript;
    if (!origScript) return;

    // Build directive
    const directive = _buildRewriteDirective(idx, sc);

    // Render directive panel
    const dirEl = document.getElementById('sw-rewrite-directive');
    if (dirEl) {
        dirEl.style.display = '';
        dirEl.innerHTML = directive
            .map(d => `<div class="sw-rewrite-directive-line">${d}</div>`)
            .join('');
    }

    // Build rewrite elements
    const rwElems   = _buildRewriteElements(idx, origScript.elements);
    const rwHeading = origScript.heading;

    // Re-score rewrite
    const rwScriptObj = { heading: rwHeading, elements: rwElems, idx, scene: StoreBrain.scenes[idx] };
    const rwScorecard = scoreScriptScene(idx, rwScriptObj);
    // Restore original scorecard (scoreScriptScene wrote rwScorecard to scriptScenes[idx])
    if (entry) { entry.scorecard = sc; }  // restore original

    // Store rewrite separately
    window._swRewriteStore[idx] = {
        directive,
        elements:  rwElems,
        heading:   rwHeading,
        scorecard: rwScorecard,
    };

    // Update button label
    const rwBtn = document.getElementById('sw-rewrite-btn');
    if (rwBtn) rwBtn.querySelector('span').textContent = '⟳ Regenerate Rewrite';

    // Render rewrite scorecard in right panel
    _renderRewriteScorecard(rwScorecard);

    // Show tab bar and switch to rewrite view
    const tabBar = document.getElementById('sw-rw-tabs');
    if (tabBar) tabBar.style.display = '';

    // Unlock Approve Rewrite button
    const approveRwBtn = document.getElementById('sw-approve-rw-btn');
    if (approveRwBtn) approveRwBtn.disabled = false;

    setRewriteTab('rewrite');
}

/**
 * _renderRewriteScorecard(sc)
 * Renders the rewrite health mini-scorecard in the right panel.
 */
function _renderRewriteScorecard(sc) {
    const el = document.getElementById('sw-rewrite-scorecard');
    if (!el || !sc) return;
    el.style.display = '';

    const compEl  = document.getElementById('sw-rw-composite');
    const badgeEl = document.getElementById('sw-rw-badge');
    const barsEl  = document.getElementById('sw-rw-bars');

    if (compEl) compEl.textContent = `${sc.composite} / 10`;
    if (badgeEl) {
        const b = sc.composite >= 7.5 ? 'Good'
                : sc.composite >= 5.5 ? 'Fair'
                : 'Needs Work';
        const cls = sc.composite >= 7.5 ? 'badge-good'
                  : sc.composite >= 5.5 ? 'badge-fair'
                  : 'badge-needs-work';
        badgeEl.textContent = b;
        badgeEl.className   = `sw-scorecard-badge ${cls}`;
    }
    if (barsEl) {
        const dims = ['dramatic','character','dialogue','pacing','thematic','craft'];
        barsEl.innerHTML = dims.map(d => {
            const v    = sc[d];
            const isN  = v === null || v === undefined;
            const pct  = isN ? 0 : Math.round((v / 10) * 100);
            const cls  = isN ? 'fill-null' : (v >= 7 ? 'fill-good' : v >= 5 ? 'fill-fair' : 'fill-weak');
            return `<div class="sw-score-row">
                <span class="sw-score-label">${d}</span>
                <div class="sw-score-track">
                    <div class="sw-score-fill ${cls}" style="width:0%" data-pct="${pct}"></div>
                </div>
                <span class="sw-score-val">${isN ? '—' : v}</span>
            </div>`;
        }).join('');
        requestAnimationFrame(() => {
            barsEl.querySelectorAll('.sw-score-fill[data-pct]').forEach(b => {
                b.style.width = b.dataset.pct + '%';
            });
        });
    }
}

/**
 * setRewriteTab(tab)
 * Switches screenplay display between 'original' and 'rewrite'.
 */
function setRewriteTab(tab) {
    window._swActiveTab = tab;

    const tabOrig = document.getElementById('sw-tab-original');
    const tabRw   = document.getElementById('sw-tab-rewrite');
    if (tabOrig) tabOrig.className = `sw-rw-tab${tab === 'original' ? ' active' : ''}`;
    if (tabRw)   tabRw.className   = `sw-rw-tab${tab === 'rewrite'  ? ' active' : ''}`;

    const panel = document.getElementById('sw-screenplay');
    if (!panel) return;

    const idx  = _swCurrentScene;
    const rw   = idx !== null ? window._swRewriteStore[idx] : null;

    if (tab === 'rewrite' && rw) {
        renderScreenplay({ heading: rw.heading, elements: rw.elements, idx, scene: StoreBrain.scenes[idx] });
    } else {
        // Restore original screenplay
        const orig = window._swCurrentScript;
        if (orig) renderScreenplay(orig);
    }
}

/**
 * approveRewrite(idx)
 * Explicit user action — commits rewrite to StoreBrain.
 * Original is replaced by rewritten version + scorecard updated.
 * Then calls the standard approveCurrentScene() flow.
 */
function approveRewrite(idx) {
    if (idx === null || idx === undefined) return;
    const rw = window._swRewriteStore[idx];
    if (!rw) return;

    const scene     = StoreBrain.scenes[idx];
    const rwScript  = { heading: rw.heading, elements: rw.elements, idx, scene };

    // Set current script to rewrite so approveCurrentScene() locks the right thing
    window._swCurrentScript = rwScript;

    // Hide rewrite tabs + clean up BEFORE approve
    const tabBar = document.getElementById('sw-rw-tabs');
    if (tabBar) tabBar.style.display = 'none';
    const rwSc = document.getElementById('sw-rewrite-scorecard');
    if (rwSc) rwSc.style.display = 'none';
    const dirEl = document.getElementById('sw-rewrite-directive');
    if (dirEl) dirEl.style.display = 'none';

    // Render rewrite in screen then lock via standard approve flow
    renderScreenplay(rwScript);
    approveCurrentScene();

    // [M-fix] Write metadata AFTER lockScript (which overwrites scriptScenes[idx]):
    // lockScript does: scriptScenes[idx] = { ...script, approved: true }
    // We re-attach scorecard + rewrite flags on the fresh entry.
    if (StoreBrain.scriptScenes[idx]) {
        StoreBrain.scriptScenes[idx].scorecard        = rw.scorecard;
        StoreBrain.scriptScenes[idx].rewriteCardinal  =
            (StoreBrain.scriptScenes[idx].rewriteCardinal || 0) + 1;
        StoreBrain.scriptScenes[idx].lastRewriteAt    = Date.now();
        StoreBrain.scriptScenes[idx].approvedAsRewrite = true;
    }

    // Update project score with new scorecard
    scoreScriptProject();

    // Refresh scorecard UI
    renderScorecard(idx);

    const status = document.getElementById('sw-status-text');
    if (status) status.textContent = `Scene ${scene.num} rewrite approved.`;
}

// ════════════════════════════════════════════════════════════════
// WAVE 4 PHASE M — EXPORT REPORT
// Reads approved content only (scriptScenes[idx] already locks approved version).
// Resilient: all sections guard against missing data → clean empty states.
// No external libraries. Print/PDF via window.print(). Download as .html Blob.
// ════════════════════════════════════════════════════════════════

StoreBrain.exportedAt = null;

// [Phase M] Cached report HTML — rebuilt on each exportReport() call.
window._exportReportHTML = null;

/**
 * exportReport()
 * Shows export modal. Builds report HTML on first call or when stale.
 * Shows the export button (called from completeScript + goToScriptStage).
 */
function exportReport() {
    // Build (or rebuild) report
    window._exportReportHTML = _buildReportHTML();

    // Update modal subtitle
    const br     = StoreBrain;
    const title  = br.selectedIdea?.title || br.selectedIdea?.logline?.substring(0, 40) || 'Untitled Project';
    const scenes = Object.keys(br.scriptScenes).filter(k => br.scriptScenes[k]?.approved).length;
    const subEl  = document.getElementById('export-modal-subtitle');
    if (subEl) subEl.textContent = `${title}  ·  ${scenes} scene${scenes !== 1 ? 's' : ''} scripted`;

    // Status reset
    const st = document.getElementById('export-modal-status');
    if (st) st.textContent = '';

    document.getElementById('export-modal').style.display = 'flex';
}

function closeExportModal() {
    const el = document.getElementById('export-modal');
    if (el) el.style.display = 'none';
}

function _closeExportModal(e) {
    if (e.target === document.getElementById('export-modal')) closeExportModal();
}

// ── Section helpers ───────────────────────────────────────────
function _esc(str) {
    return String(str || '—')
        .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function _section(title, body, number) {
    return `
<div class="rpt-section">
  <div class="rpt-section-num">${number}</div>
  <h2 class="rpt-section-title">${title}</h2>
  <div class="rpt-section-body">${body || '<p class="rpt-empty">No data available.</p>'}</div>
</div>`;
}

function _dimBar(score, max=10) {
    const pct  = Math.round((score / max) * 100);
    const col  = score >= 7 ? '#4caf50' : score >= 5 ? '#ff9800' : '#f44336';
    return `<span style="display:inline-block;width:60px;height:5px;background:#222;border-radius:3px;vertical-align:middle;margin:0 4px;">
        <span style="display:block;height:100%;width:${pct}%;background:${col};border-radius:3px;"></span>
    </span>`;
}

function _asciiBar(score, max=10, len=20) {
    const filled = Math.round((score / max) * len);
    return '█'.repeat(filled) + '░'.repeat(len - filled);
}

// ── Section 1: Project Overview ───────────────────────────────
function _sec1() {
    const idea  = StoreBrain.selectedIdea;
    const theme = StoreBrain.selectedTheme;
    const world = StoreBrain.selectedWorld;
    const genre = StoreBrain.genre || '—';
    if (!idea) return '';
    const rows = [
        ['Logline',  idea.logline  || idea.title || '—'],
        ['Genre',    genre],
        ['Theme',    theme?.statement || '—'],
        ['World',    world?.title ? `${world.title}${world.era ? ' · ' + world.era : ''}` : '—'],
        ['Treatment', StoreBrain.treatment ? StoreBrain.treatment.substring(0, 280) + (StoreBrain.treatment.length > 280 ? '…' : '') : '—'],
    ];
    return '<table class="rpt-table">' + rows.map(([k,v]) =>
        `<tr><td class="rpt-td-lbl">${k}</td><td class="rpt-td-val">${_esc(v)}</td></tr>`
    ).join('') + '</table>';
}

// ── Section 2: Characters ─────────────────────────────────────
function _sec2() {
    const chars = StoreBrain.characters || [];
    if (!chars.length) return '';
    return chars.map(c => `
<div class="rpt-char-block">
  <div class="rpt-char-name">${_esc(c.name)} <span class="rpt-char-role">${c.role || ''}</span></div>
  ${c.flaw    ? `<div class="rpt-char-line"><b>Flaw:</b> ${_esc(c.flaw)}</div>` : ''}
  ${c.goal    ? `<div class="rpt-char-line"><b>Goal:</b> ${_esc(c.goal)}</div>` : ''}
  ${c.arc     ? `<div class="rpt-char-line"><b>Arc:</b>  ${_esc(c.arc)}</div>`  : ''}
</div>`).join('');
}

// ── Section 3: Structure ──────────────────────────────────────
function _sec3() {
    const bp = StoreBrain.sceneBlueprint;
    const sm = StoreBrain.sceneMap || [];
    let out  = '';
    if (bp) {
        out += `<p>Scene count: <b>${bp.sceneCount || '—'}</b> &nbsp;·&nbsp; Rhythm: <b>${bp.rhythm || '—'}</b></p>`;
    }
    if (sm.length) {
        out += '<table class="rpt-table"><tr><th>Scene</th><th>Act</th><th>Anchor</th><th>Slot</th></tr>';
        out += sm.map((s, i) =>
            `<tr><td>${i+1}</td><td>${s.act || '—'}</td><td>${_esc(s.anchorLabel || s.anchor || '—')}</td><td>${_esc(s.slotName || '—')}</td></tr>`
        ).join('');
        out += '</table>';
    }
    return out || '';
}

// ── Section 4: Pacing Analysis (extended by CI-5c) ────────────────────────
function _sec4() {
    const pp = StoreBrain.pacingProfile;
    let out = '';

    // ── Tension curve (existing output — unchanged) ────────────────────────
    if (pp && pp.tensionCurve && pp.tensionCurve.length) {
        const curve = pp.tensionCurve;
        out += `<p><b>Rhythm:</b> ${_esc(pp.rhythm)} &nbsp;·&nbsp; <b>Variation:</b> ${_esc(Number(pp.variationScore||0).toFixed(2))} &nbsp;·&nbsp; <b>Peaks:</b> ${(pp.peakScenes||[]).length} &nbsp;·&nbsp; <b>Rest beats:</b> ${(pp.restBeats||[]).length}</p>`;
        out += '<table class="rpt-table"><tr><th>Scene</th><th>Tension</th><th>Curve</th><th>Modifier</th><th>Flags</th></tr>';
        out += curve.map(function(e, i) {
            const flags = [
                e.isAnchor   ? e.anchorLabel : null,
                e.isRestBeat ? '\u2666 rest'  : null,
            ].filter(Boolean).join(' ');
            return '<tr>'
                + '<td>' + (i+1) + '</td>'
                + '<td><b>' + (e.tensionScore||'\u2014') + '</b>/10</td>'
                + '<td style="font-family:monospace;font-size:0.7em">' + _asciiBar(e.tensionScore||0) + '</td>'
                + '<td>' + _esc(e.promptModifier||'standard') + '</td>'
                + '<td style="color:#aaa">' + _esc(flags) + '</td>'
                + '</tr>';
        }).join('');
        out += '</table>';
    }

    // ── [CI-5c] Pacing Intelligence analysis ──────────────────────────────
    // Reads _analyzePacingAcrossApprovedScenes() and renders a structured
    // summary below the tension curve. Fail-safe: any error leaves the
    // existing tension curve output intact.
    try {
        var _p5c = _analyzePacingAcrossApprovedScenes();

        if (!_p5c) {
            // Fewer than 2 approved scenes — placeholder only
            out += '<p style="color:#aaa;font-style:italic;margin-top:12px;font-size:11px;">'
                +  'Pacing intelligence analysis will appear after at least 2 scenes are approved.'
                +  '</p>';
            return out || '<p class="rpt-empty">Pacing data not available.</p>';
        }

        // ── Subheader ────────────────────────────────────────────────────
        out += '<p style="font-weight:900;text-transform:uppercase;letter-spacing:.06em;font-size:10px;margin-top:18px;border-top:1px solid #eee;padding-top:10px;color:#555;">'
            +  'Pacing Intelligence</p>';

        // ── Overall verdict ───────────────────────────────────────────────
        var _p5cVColors = { 'well-paced':'#4caf50', 'unbalanced':'#ff9800', 'rushed':'#ff9800', 'stagnant':'#f44336' };
        var _p5cVColor  = _p5cVColors[_p5c.overallVerdict] || '#888';
        var _p5cVLabel  = _p5c.overallVerdict.replace('-', ' ');
        var _p5cTotal   = (StoreBrain.scenes || []).length;
        out += '<p style="margin-bottom:10px;">'
            +  '<b>Verdict:</b> '
            +  '<span style="color:' + _p5cVColor + ';font-weight:700;text-transform:capitalize;">' + _esc(_p5cVLabel) + '</span>'
            +  ' <span style="color:#aaa;font-size:10px;">\u2014 ' + _p5c.approvedCount + ' of ' + _p5cTotal + ' scenes approved</span>'
            +  '</p>';

        // ── Stagnant scenes ───────────────────────────────────────────────
        if (_p5c.stagnantScenes.length > 0) {
            out += '<p style="font-weight:700;margin-bottom:4px;">Stagnant Scenes:</p>';
            out += '<table class="rpt-table">'
                +  '<tr><th>Scene</th><th>Issue</th><th>Words</th><th>Tension</th><th>Dialogue</th></tr>';
            out += _p5c.stagnantScenes.map(function(sc) {
                var issue = sc.reason === 'underwritten'
                    ? 'Underwritten for tension weight'
                    : 'Rest beat overloaded';
                return '<tr>'
                    + '<td>' + (sc.idx + 1) + '</td>'
                    + '<td>' + _esc(issue) + '</td>'
                    + '<td>' + sc.wordCount + '</td>'
                    + '<td>' + sc.tensionScore + '/10</td>'
                    + '<td>' + Math.round(sc.dialogueDensity * 100) + '%</td>'
                    + '</tr>';
            }).join('');
            out += '</table>';
        }

        // ── Beat runs ─────────────────────────────────────────────────────
        if (_p5c.beatRuns.length > 0) {
            out += '<p style="font-weight:700;margin:10px 0 4px;">Monotonous Beat Runs:</p>';
            out += '<table class="rpt-table">'
                +  '<tr><th>Type</th><th>Scenes</th><th>Length</th><th>Issue</th></tr>';
            // Build approved-scene-index list to convert _apRows positions to scene numbers
            var _p5cScs   = StoreBrain.scenes       || [];
            var _p5cScrSc = StoreBrain.scriptScenes || {};
            var _p5cApprNums = [];
            for (var _p5cI = 0; _p5cI < _p5cScs.length; _p5cI++) {
                if (_p5cScrSc[_p5cI] && _p5cScrSc[_p5cI].approved) _p5cApprNums.push(_p5cI + 1);
            }
            out += _p5c.beatRuns.map(function(run) {
                var s1    = _p5cApprNums[run.start]  || '?';
                var s2    = _p5cApprNums[run.end]    || '?';
                var range = (s1 === s2) ? ('Scene ' + s1) : ('Scenes ' + s1 + '\u2013' + s2);
                return '<tr>'
                    + '<td>' + _esc(run.type.replace(/_/g,' ')) + '</td>'
                    + '<td>' + _esc(range) + '</td>'
                    + '<td>' + run.length + '\u00d7</td>'
                    + '<td style="color:#888;font-size:11px;">Same power position and emotional exit across all ' + run.length + '</td>'
                    + '</tr>';
            }).join('');
            out += '</table>';
        }

        // ── Flatlines — brief inline note, not a full table ───────────────
        var _p5cFlNotes = [];
        (_p5c.emotionalFlatlines || []).forEach(function(fl) {
            _p5cFlNotes.push(fl.length + ' scenes exit with the same emotional state (' + fl.state + ')');
        });
        (_p5c.powerFlatlines || []).forEach(function(fl) {
            _p5cFlNotes.push(fl.length + ' scenes share the same power position (' + fl.powerDelta.replace(/_/g,' ') + ')');
        });
        if (_p5cFlNotes.length > 0) {
            out += '<p style="margin-top:8px;font-size:11px;color:#555;">'
                +  '<b>Continuity patterns:</b> ' + _esc(_p5cFlNotes.join(' \u00b7 '))
                +  '</p>';
        }

        // ── Section balance ───────────────────────────────────────────────
        if (_p5c.sectionWeights.length > 0) {
            out += '<p style="font-weight:700;margin:10px 0 4px;">Section Balance:</p>';
            out += '<table class="rpt-table">'
                +  '<tr><th>Act</th><th>Avg Words</th><th>Baseline</th><th>Balance</th></tr>';
            out += _p5c.sectionWeights.map(function(sw) {
                var col   = sw.verdict === 'balanced' ? '#4caf50' : '#ff9800';
                var label = sw.verdict === 'rushed'   ? '\u26a0 Rushed'
                          : sw.verdict === 'heavy'    ? '\u26a0 Heavy'
                          :                             '\u2713 Balanced';
                return '<tr>'
                    + '<td>' + _esc(sw.act.replace('_',' ')) + '</td>'
                    + '<td>' + sw.avgWordCount + '</td>'
                    + '<td>' + sw.baseline + '</td>'
                    + '<td style="color:' + col + ';font-weight:700;">' + _esc(label) + '</td>'
                    + '</tr>';
            }).join('');
            out += '</table>';
        }

        // ── Rest beat coverage ────────────────────────────────────────────
        var _p5cCurve    = (pp && pp.tensionCurve) || [];
        var _p5cRestDes  = _p5cCurve.filter(function(e){ return e.isRestBeat; }).length;
        var _p5cRestOver = (_p5c.stagnantScenes || []).filter(function(s){ return s.reason === 'overwritten_rest'; }).length;
        if (_p5cRestDes > 0) {
            var _p5cRestOk = _p5cRestDes - _p5cRestOver;
            out += '<p style="margin-top:8px;font-size:11px;color:#555;">'
                +  '<b>Rest beat coverage:</b> ' + _p5cRestDes + ' designated \u2014 '
                +  _p5cRestOk + ' correctly light'
                +  (_p5cRestOver > 0 ? ', ' + _p5cRestOver + ' overloaded (see stagnant scenes above)' : '')
                +  '.</p>';
        }

        // ── Clean state message ────────────────────────────────────────────
        // Shows when no stagnant scenes, no beat runs, no flatlines, and all
        // sections are balanced. The report should feel informative, not empty.
        var _p5cNoFlags = _p5c.stagnantScenes.length === 0
            && _p5c.beatRuns.length === 0
            && _p5cFlNotes.length === 0
            && (_p5c.sectionWeights || []).every(function(s){ return s.verdict === 'balanced'; });
        if (_p5cNoFlags) {
            out += '<p style="margin-top:8px;font-size:11px;color:#4caf50;">'
                +  '\u2713 No pacing flags detected across ' + _p5c.approvedCount + ' approved scenes. '
                +  'Rhythm, section balance, and beat variety are within normal range.'
                +  '</p>';
        }

    } catch(_p5cErr) {
        // CI-5c fails silently — existing tension curve output is preserved
    }

    return out || '<p class="rpt-empty">Pacing data not available.</p>';
}

// ── Section 5: Full Screenplay ────────────────────────────────
function _sec5() {
    const scenes = StoreBrain.scenes || [];
    const scripts = StoreBrain.scriptScenes;
    const approved = scenes.filter((_, i) => scripts[i]?.approved);
    if (!approved.length) return '';

    return approved.map((scene, localIdx) => {
        const actualIdx = scenes.indexOf(scene);
        const sc        = scripts[actualIdx];
        const elements  = sc?.elements || [];
        const heading   = sc?.heading || '';
        const wasRw     = sc?.approvedAsRewrite ? ' <span class="rpt-rw-tag">rewrite</span>' : '';

        let elHtml = `<div class="rpt-scene-heading">${_esc(heading)}${wasRw}</div>`;
        elements.forEach(el => {
            if (el.type === 'action') {
                elHtml += `<p class="rpt-action">${_esc(el.text)}</p>`;
            } else if (el.type === 'dialogue') {
                elHtml += `<div class="rpt-dialogue-block">
                    <div class="rpt-char-slug">${_esc(el.char)}</div>
                    ${el.parenthetical ? `<div class="rpt-paren">(${_esc(el.parenthetical)})</div>` : ''}
                    <div class="rpt-dialogue">${_esc(el.line)}</div>
                </div>`;
            } else if (el.type === 'transition') {
                elHtml += `<div class="rpt-transition">${_esc(el.text)}</div>`;
            }
        });
        return `<div class="rpt-scene-block">${elHtml}</div>`;
    }).join('');
}

// ── Section 6: Scoring Report ─────────────────────────────────
function _sec6() {
    const ps = StoreBrain.projectScore;
    const scenes  = StoreBrain.scenes || [];
    const scripts = StoreBrain.scriptScenes;
    const dims    = ['dramatic','character','dialogue','pacing','thematic','craft'];

    let out = '';
    if (ps && ps.composite !== null) {
        const badge = ps.composite >= 7.5 ? 'Good' : ps.composite >= 5.5 ? 'Fair' : 'Needs Work';
        out += `<p><b>Project Composite:</b> ${ps.composite}/10 — ${badge} &nbsp;·&nbsp; <b>Strongest:</b> ${_esc(ps.strongest)} &nbsp;·&nbsp; <b>Weakest:</b> ${_esc(ps.weakest)}</p>`;
    }

    const scoredScenes = scenes.filter((_, i) => scripts[i]?.scorecard);
    if (scoredScenes.length) {
        out += `<table class="rpt-table"><tr><th>Scene</th>${dims.map(d=>`<th>${d.charAt(0).toUpperCase()+d.slice(1)}</th>`).join('')}<th>Composite</th></tr>`;
        out += scoredScenes.map(scene => {
            const idx = scenes.indexOf(scene);
            const sc  = scripts[idx]?.scorecard;
            if (!sc) return '';
            return `<tr>
                <td>${idx+1}</td>
                ${dims.map(d => {
                    const v = sc[d];
                    if (v === null || v === undefined) return '<td>—</td>';
                    return `<td>${_dimBar(v)}${v}</td>`;
                }).join('')}
                <td><b>${sc.composite}</b></td>
            </tr>`;
        }).join('');
        out += '</table>';
    }
    return out || '';
}

// ── Section 7: Decisions Log ──────────────────────────────────
function _sec7() {
    const decisions = StoreBrain.decisions || [];
    if (!decisions.length) return '';
    const labelMap = {
        idea_selected:         'Idea selected',
        logline_locked:        'Logline locked',
        characters_locked:     'Characters locked',
        theme_selected:        'Theme selected',
        world_selected:        'World selected',
        structure_approved:    'Structure approved',
        treatment_approved:    'Treatment approved',
        scene_map_approved:    'Scene map approved',
        pacing_curve_approved: 'Pacing curve approved',
        scene_script_approved: 'Scene script approved',
    };
    return '<table class="rpt-table">' +
        decisions.slice(-40).map(d => {  // Cap at last 40 for readability
            const ts   = d.timestamp ? new Date(d.timestamp).toLocaleTimeString() : '';
            const lbl  = labelMap[d.type] || d.type || '—';
            const meta = d.data ? Object.values(d.data).filter(Boolean).join(' · ') : '';
            return `<tr><td style="color:#888;white-space:nowrap">${ts}</td><td>${_esc(lbl)}</td><td style="color:#aaa">${_esc(meta)}</td></tr>`;
        }).join('') + '</table>';
}

// ── Build complete standalone report HTML ─────────────────────
function _buildReportHTML() {
    const idea  = StoreBrain.selectedIdea;
    const title = idea?.title || idea?.logline?.substring(0, 50) || 'CineOS Production Report';
    const genre = StoreBrain.genre || '';
    const date  = new Date().toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' });

    const sections = [
        _section('Project Overview',   _sec1(), '01'),
        _section('Character Roster',   _sec2(), '02'),
        _section('Story Structure',    _sec3(), '03'),
        _section('Pacing Analysis',    _sec4(), '04'),
        _section('Full Screenplay',    _sec5(), '05'),
        _section('Scoring Report',     _sec6(), '06'),
        _section('Decisions Log',      _sec7(), '07'),
    ].join('');

    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>CineOS Report — ${_esc(title)}</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Georgia', serif; color: #111; background: #fff; font-size: 13px; line-height: 1.6; }
  .rpt-wrap { max-width: 800px; margin: 0 auto; padding: 48px 40px; }
  .rpt-cover { border-bottom: 3px solid #111; padding-bottom: 24px; margin-bottom: 36px; }
  .rpt-cover-label { font-size: 9px; letter-spacing: .18em; text-transform: uppercase; color: #888; margin-bottom: 8px; }
  .rpt-cover-title { font-size: 28px; font-weight: 900; color: #111; line-height: 1.2; margin-bottom: 6px; }
  .rpt-cover-meta  { font-size: 11px; color: #555; }
  .rpt-section { margin-bottom: 40px; page-break-inside: avoid; }
  .rpt-section-num { font-size: 9px; letter-spacing: .12em; text-transform: uppercase; color: #aaa; margin-bottom: 4px; }
  .rpt-section-title { font-size: 14px; font-weight: 900; text-transform: uppercase; letter-spacing: .06em; border-bottom: 1px solid #ddd; padding-bottom: 6px; margin-bottom: 14px; }
  .rpt-section-body { font-size: 12px; }
  .rpt-empty { color: #aaa; font-style: italic; }
  .rpt-table { width: 100%; border-collapse: collapse; font-size: 11px; margin-top: 8px; }
  .rpt-table th { background: #f4f4f4; padding: 5px 8px; text-align: left; font-weight: 700; border: 1px solid #ddd; }
  .rpt-table td { padding: 4px 8px; border: 1px solid #eee; vertical-align: top; }
  .rpt-td-lbl { width: 100px; font-weight: 700; color: #555; }
  .rpt-td-val { color: #222; }
  .rpt-char-block { margin-bottom: 12px; padding: 10px 12px; background: #f9f9f9; border-left: 3px solid #111; }
  .rpt-char-name  { font-size: 13px; font-weight: 900; margin-bottom: 4px; }
  .rpt-char-role  { font-size: 10px; text-transform: uppercase; letter-spacing: .08em; color: #888; font-weight: 400; margin-left: 6px; }
  .rpt-char-line  { font-size: 11px; color: #444; }
  .rpt-scene-block { margin-bottom: 28px; page-break-inside: avoid; }
  .rpt-scene-heading { font-size: 11px; font-weight: 900; letter-spacing: .1em; text-transform: uppercase; margin-bottom: 10px; padding: 4px 0; border-bottom: 1px solid #eee; }
  .rpt-rw-tag { font-size: 9px; background: #e8eeff; color: #4a7cff; padding: 1px 5px; border-radius: 3px; font-weight: 700; }
  .rpt-action { margin-bottom: 8px; color: #222; }
  .rpt-dialogue-block { margin: 8px 0 8px 60px; }
  .rpt-char-slug  { font-weight: 900; font-size: 11px; text-transform: uppercase; letter-spacing: .08em; }
  .rpt-paren      { font-style: italic; color: #666; font-size: 11px; }
  .rpt-dialogue   { color: #222; }
  .rpt-transition { text-align: right; font-weight: 700; font-size: 11px; margin: 10px 0; color: #555; }
  @media print {
    body { font-size: 12px; }
    .rpt-wrap { padding: 0; max-width: 100%; }
    .rpt-section { page-break-inside: avoid; }
    .rpt-scene-block { page-break-inside: avoid; }
  }
</style>
</head>
<body>
<div class="rpt-wrap">
  <div class="rpt-cover">
    <div class="rpt-cover-label">CineOS Production Report</div>
    <div class="rpt-cover-title">${_esc(title)}</div>
    <div class="rpt-cover-meta">${_esc(genre)}${genre ? ' · ' : ''}${date}</div>
  </div>
  ${sections}
</div>
</body>
</html>`;
}

// ── Export actions ────────────────────────────────────────────
function _printReport() {
    const html = window._exportReportHTML || _buildReportHTML();
    const win  = window.open('', '_blank', 'width=900,height=700');
    if (!win) { alert('Allow pop-ups to print.'); return; }
    win.document.write(html);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 500);
}

function _downloadReport() {
    const html  = window._exportReportHTML || _buildReportHTML();
    const idea  = StoreBrain.selectedIdea;
    const raw   = idea?.title || idea?.logline?.substring(0, 30) || 'report';
    const slug  = raw.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const fname = `cineos-report-${slug || 'export'}.html`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = fname;
    document.body.appendChild(a); a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    StoreBrain.exportedAt = Date.now();
    const st = document.getElementById('export-modal-status');
    if (st) st.textContent = `✓ Downloaded as ${fname}`;
}

function _copyScript() {
    const scenes  = StoreBrain.scenes || [];
    const scripts = StoreBrain.scriptScenes;
    const lines   = [];

    scenes.forEach((scene, i) => {
        const sc = scripts[i];
        if (!sc?.approved) return;
        lines.push((sc.heading || `SCENE ${i+1}`).toUpperCase());
        lines.push('');
        (sc.elements || []).forEach(el => {
            if (el.type === 'action') {
                lines.push(el.text || '');
                lines.push('');
            } else if (el.type === 'dialogue') {
                lines.push('                    ' + (el.char || '').toUpperCase());
                if (el.parenthetical) lines.push('                (' + el.parenthetical + ')');
                lines.push('          ' + (el.line || ''));
                lines.push('');
            } else if (el.type === 'transition') {
                lines.push('                                        ' + (el.text || ''));
                lines.push('');
            }
        });
        lines.push('');
    });

    const text = lines.join('\n');
    navigator.clipboard.writeText(text).then(() => {
        const st = document.getElementById('export-modal-status');
        if (st) st.textContent = '✓ Script copied to clipboard';
    }).catch(() => {
        const st = document.getElementById('export-modal-status');
        if (st) st.textContent = '⚠ Clipboard unavailable — please copy manually.';
    });
}

// [Phase M] Show export button when all scenes are scripted.
// Called from completeScript() and after last scene approved.
function _maybeShowExportBtn() {
    if (StoreBrain.allScenesScripted()) {
        const btn = document.getElementById('sw-export-btn');
        if (btn) btn.style.display = '';
    }
}

// ── renderStorySummary: Phase K project score extension ───────────
const _origRenderSummaryK = renderStorySummary;
function renderStorySummary() {
    _origRenderSummaryK();
    const ps = StoreBrain.projectScore;
    if (!ps || ps.composite === null) return;
    const filled = document.getElementById('summary-filled');
    if (!filled) return;

    let row = document.getElementById('summary-score-row');
    if (!row) {
        row = document.createElement('div');
        row.id = 'summary-score-row';
        row.className = 'summary-row';
        filled.appendChild(row);
    }
    const badge = ps.composite >= 7.5 ? 'Good'
                : ps.composite >= 5.5 ? 'Fair'
                : 'Needs Work';
    row.innerHTML =
        `<span class="summary-row-label">Score</span>` +
        `<span class="summary-row-value">` +
            `${ps.composite} · ` +
            (ps.strongest ? `Strongest: ${ps.strongest}` : '') +
            (ps.strongest && ps.weakest ? ' · ' : '') +
            (ps.weakest   ? `Weakest: ${ps.weakest}` : '') +
            ` — ${badge}` +
        `</span>`;
}

// ── Render Screenplay ────────────────────────────────────────
function renderScreenplay(scriptObj) {
    const panel = document.getElementById('sw-screenplay');
    panel.innerHTML = '';

    const headEl = document.createElement('div');
    headEl.className = 'sw-scene-heading';
    headEl.textContent = scriptObj.heading;

    // [Fix 4] Version tag — only shown on approved scripts
    if (scriptObj.approved) {
        const tag = document.createElement('span');
        tag.className = 'sw-version-tag';
        if (scriptObj.approvedAsRewrite) {
            var v = scriptObj.rewriteCardinal || 2;
            tag.textContent = 'rewrite v' + v;
            tag.title = 'This scene was approved as a rewritten version';
        } else {
            tag.textContent = 'original';
            tag.title = 'This is the original generated version';
        }
        headEl.appendChild(tag);
    }

    panel.appendChild(headEl);

    scriptObj.elements.forEach(el => {
        if (el.type === 'action') {
            const d = document.createElement('div');
            d.className = 'sw-action'; d.textContent = el.text;
            panel.appendChild(d);
        } else if (el.type === 'dialogue') {
            const block = document.createElement('div');
            block.className = 'sw-dialogue-block';
            block.innerHTML = `<div class="sw-char-name">${el.char}</div>` +
                (el.parenthetical ? `<div class="sw-parenthetical">(${el.parenthetical})</div>` : '') +
                `<div class="sw-dialogue">${el.line}</div>`;
            panel.appendChild(block);
        } else if (el.type === 'transition') {
            const t = document.createElement('div');
            t.className = 'sw-transition'; t.textContent = el.text;
            panel.appendChild(t);
        }
        // [CI-2c] 'director' element type is stored on scriptObj.directorNote,
        // not in elements[], so no case needed here.
    });

    // [CI-2c] Director note — render above content when toggle is ON
    if (window._swDirectorMode && scriptObj.directorNote) {
        const dn = document.createElement('div');
        dn.className = 'sw-director-note';
        dn.textContent = scriptObj.directorNote.text;
        // Insert after the heading, before the first element
        const firstEl = headEl.nextSibling;
        panel.insertBefore(dn, firstEl);
    }
}

// ═══════════════════════════════════════════════════════════════
// CI-3b — SCRIPT DISCUSSION INTELLIGENCE
// _buildSceneDiscussionCritiques : derives element-aware, scene-specific
//   critiques for each writer role from the actual generated scriptObj.
// ═══════════════════════════════════════════════════════════════

/**
 * _buildSceneDiscussionCritiques(scriptObj)
 * Reads scriptObj.elements, scene metadata, and StoreBrain state
 * to derive three distinct, element-aware critiques.
 *
 * Architect  — structure, word count, action/dialogue ratio, exit
 * Psychologist — first speaker, subtext, flaw visibility, line balance
 * Visionary  — opening visual grammar, solo/ensemble, action economy, closing beat
 */
function _buildSceneDiscussionCritiques(scriptObj) {
    var els     = scriptObj.elements || [];
    var scene   = scriptObj.scene;
    var idx     = scriptObj.idx;
    var scType  = ((StoreBrain.scriptScenes || {})[idx] || {}).detectedSceneType || 'scene';
    var scLabel = scType.replace(/_/g, ' ');
    var prot    = StoreBrain.characters.find(function(c){ return c.role === 'protagonist'; })
                  || StoreBrain.characters[0] || { name: 'the protagonist', flaw: '' };
    var ant     = StoreBrain.characters.find(function(c){ return c.role === 'antagonist'; })
                  || { name: 'the antagonist' };
    var pName   = prot.name;
    var aName   = ant.name;
    var pFlaw   = prot.flaw || '';
    var total   = (StoreBrain.scenes || []).length || 10;
    var pct     = Math.round(((idx + 1) / total) * 100);

    // ── Element analysis ────────────────────────────────────────────────────
    var actionEls  = els.filter(function(e){ return e && e.type === 'action'; });
    var dlgEls     = els.filter(function(e){ return e && e.type === 'dialogue'; });
    var transEl    = els.find(function(e){   return e && e.type === 'transition'; });
    var actionCount = actionEls.length;
    var dlgCount    = dlgEls.length;
    var fullText    = els.map(function(e){ return e ? (e.text || e.line || '') : ''; }).join(' ');
    var wordCount   = fullText.split(/\s+/).filter(Boolean).length;
    var firstEl     = els.find(function(e){ return e && e.text; });
    var lastActEl   = actionCount > 0 ? actionEls[actionCount - 1] : null;

    // Who speaks when
    var firstSpeaker = dlgCount > 0 ? dlgEls[0].char : null;
    var pUpper       = pName.toUpperCase();
    var aUpper       = aName.toUpperCase();
    var protLines    = dlgEls.filter(function(e){ return e.char === pUpper; }).length;
    var antLines     = dlgEls.filter(function(e){ return e.char === aUpper; }).length;

    // Subtext
    var subtextEls        = dlgEls.filter(function(e){ return e.parenthetical; });
    var hasSubtext        = subtextEls.length > 0;
    var firstParenthetical = hasSubtext ? subtextEls[0].parenthetical : null;

    // Flaw visible in element text
    var flawSnippet = pFlaw.substring(0, 20).toLowerCase().replace(/[^a-z\s]/g, '');
    var flawPresent = flawSnippet.length > 4 && fullText.toLowerCase().indexOf(flawSnippet) >= 0;

    // Action line economy
    var avgActWords = actionCount > 0
        ? Math.round(actionEls.reduce(function(s, a){
            return s + (a.text || '').split(/\s+/).filter(Boolean).length;
          }, 0) / actionCount)
        : 0;

    var transType = transEl ? transEl.text : null;
    var isSolo    = (scene.characters || []).length <= 1;

    // [CI-4d] Read prior narrative state and arc from approved scenes
    // Mirrors the lookback logic in _readNarrativeContext — direct read
    // from StoreBrain.scriptScenes so no signature change is needed.
    var _priorNS = null;
    for (var _pnsI = idx - 1; _pnsI >= 0; _pnsI--) {
        var _pnsEntry = (StoreBrain.scriptScenes || {})[_pnsI];
        if (_pnsEntry && _pnsEntry.narrativeCoda) { _priorNS = _pnsEntry.narrativeCoda; break; }
    }
    var _narArc = [];
    for (var _naI = idx - 1; _naI >= 0 && _narArc.length < 3; _naI--) {
        var _naEntry2 = (StoreBrain.scriptScenes || {})[_naI];
        if (_naEntry2 && _naEntry2.narrativeCoda) _narArc.unshift(_naEntry2.narrativeCoda.powerDelta);
    }

    // ── ARCHITECT: structure, pacing, goal alignment ────────────────────
    var archParts = [];

    if (wordCount < 75) {
        archParts.push('Scene ' + scene.num + ' is tightly wound — at ' + wordCount + ' words it enters late and exits early. That compression is a structural choice, not a gap.');
    } else if (wordCount > 280) {
        archParts.push('Scene ' + scene.num + ' runs ' + wordCount + ' words for a ' + scLabel + ' scene. Worth examining whether every action line is doing story-work or description-work.');
    } else if (scType === 'opening') {
        archParts.push('Scene ' + scene.num + ' spends ' + wordCount + ' words establishing the world — the density here is earned only if every element tells us something about who this person is before anything happens to them.');
    } else if (scType === 'dark_night' || scType === 'reflection') {
        archParts.push('Scene ' + scene.num + ' holds at ' + wordCount + ' words — the deliberate compression suits the interiority of a ' + scLabel + ' scene. The weight is in what is not said.');
    } else if (scType === 'climax' || scType === 'resolution') {
        archParts.push('Scene ' + scene.num + ' closes at ' + wordCount + ' words — the structural finality of a ' + scLabel + ' demands economy. Every beat here is the last argument the story makes.');
    } else {
        archParts.push('Scene ' + scene.num + ' lands at ' + wordCount + ' words — a reasonable structural weight for a ' + scLabel + ' at ' + pct + '% through.');
    }

    if (dlgCount === 0 && isSolo) {
        archParts.push('No dialogue — correct for this solo ' + scLabel + ' configuration. The action carries the structural load and acquits itself.');
    } else if (dlgCount === 0 && !isSolo) {
        archParts.push('No dialogue despite multiple characters in the scene — the action lines are doing relational work. That\'s a formal risk worth carrying if they sustain the tension.');
    } else {
        var dlgRatio   = Math.round((dlgCount / (actionCount + dlgCount)) * 100);
        var ratioLabel = dlgRatio > 60 ? 'dialogue-heavy' : dlgRatio < 30 ? 'action-driven' : 'balanced';
        archParts.push('The action-to-dialogue ratio is ' + ratioLabel + ' (' + dlgRatio + '% dialogue) — '
            + (dlgRatio > 60 ? 'appropriate if the scene\'s function is relational.'
                             : dlgRatio < 30 ? 'appropriate for a scene where the action carries the structural weight.'
                             : 'which sits well for a ' + scLabel + ' that needs to move character and story simultaneously.'));
    }

    if (transType) {
        archParts.push('The exit — ' + transType + ' — is the right call here. It closes the scene without softening the cut.');
    } else {
        archParts.push('No explicit transition — the scene ends open. That puts pressure on the next scene to establish its own ground.');
    }

    // [CI-4d] Architect: narrativeArc pattern observation.
    // Fires when ≥2 prior approved scenes have codas and a dominant power pattern exists.
    // Detects: concession drift, extended protagonist momentum, or sustained stalemate.
    if (_narArc.length >= 2) {
        var _lostCount    = _narArc.filter(function(d){ return d === 'protagonist_lost';   }).length;
        var _gainedCount  = _narArc.filter(function(d){ return d === 'protagonist_gained'; }).length;
        var _contestedCnt = _narArc.filter(function(d){ return d === 'contested';          }).length;
        var _arcN         = _narArc.length;
        if (_lostCount >= 2) {
            archParts.push(_lostCount + ' of the last ' + _arcN + ' approved scenes have left ' + pName + ' at a deficit. That accumulation is either deliberate compression or structural drift — worth holding that question through this scene.');
        } else if (_gainedCount >= 2) {
            archParts.push(_gainedCount + ' of the last ' + _arcN + ' approved scenes have tilted in ' + pName + '\u2019s favor. Extended protagonist momentum without cost tends to flatten — this scene should check whether it introduces a complication or continues the run.');
        } else if (_contestedCnt >= 2) {
            archParts.push(_contestedCnt + ' of the last ' + _arcN + ' approved scenes have ended in contested ground — no resolution in either direction. That sustained ambiguity needs a payoff. It has not arrived yet.');
        }
    }

    // [CI-5b] Architect: pacing observation — at most one, chosen by priority order.
    // Priority 1 (scene-specific): current scene is flagged stagnant (underwritten or overwritten rest).
    // Priority 2 (run-specific):   current scene belongs to a beat-run flagged as monotonous.
    // Priority 3 (act-level):      current scene's act is flagged as rushed or heavy.
    // Silent when no flag applies. Fail-safe try/catch — never breaks the discussion.
    try {
        var _ci5b = _analyzePacingAcrossApprovedScenes();
        if (_ci5b) {
            var _ci5bAct = (StoreBrain.scenes[idx] || {}).act || 'act2';
            var _ci5bSn  = idx + 1;
            var _ci5bObs = null;

            // Priority 1: stagnant — current scene individually flagged
            var _ci5bStag = (_ci5b.stagnantScenes || []).find(function(s){ return s.idx === idx; });
            if (_ci5bStag) {
                if (_ci5bStag.reason === 'underwritten') {
                    _ci5bObs = 'Scene ' + _ci5bSn + ' is weighted at tension ' + _ci5bStag.tensionScore
                        + ' but lands at ' + _ci5bStag.wordCount + ' words with '
                        + Math.round(_ci5bStag.dialogueDensity * 100)
                        + '% dialogue. It may be exiting before it has done its full dramatic work.';
                } else if (_ci5bStag.reason === 'overwritten_rest') {
                    _ci5bObs = 'Scene ' + _ci5bSn + ' is marked as a structural rest beat but runs '
                        + _ci5bStag.wordCount
                        + ' words. Rest beats earn their quiet by staying short \u2014 this one may be overloaded.';
                }
            }

            // Priority 2: beat run — current scene is inside a flagged monotony run.
            // Compute the approved-order index for the current scene (position in the
            // _apRows-equivalent list that CI-5a uses for beatRuns.start/end).
            if (!_ci5bObs) {
                var _ci5bApIdx = 0;
                for (var _ci5bBi = 0; _ci5bBi < idx; _ci5bBi++) {
                    if (StoreBrain.scriptScenes[_ci5bBi] && StoreBrain.scriptScenes[_ci5bBi].approved) _ci5bApIdx++;
                }
                var _ci5bRun = (_ci5b.beatRuns || []).find(function(r){ return _ci5bApIdx >= r.start && _ci5bApIdx <= r.end; });
                if (_ci5bRun) {
                    var _ci5bPos = _ci5bApIdx - _ci5bRun.start + 1;
                    var _ci5bOrd = _ci5bPos === 2 ? '2nd' : _ci5bPos === 3 ? '3rd' : (_ci5bPos + 'th');
                    _ci5bObs = 'This is the ' + _ci5bOrd + ' consecutive '
                        + _ci5bRun.type.replace(/_/g, ' ')
                        + ' scene in a run of ' + _ci5bRun.length
                        + '. The run shares the same power position and emotional exit across all '
                        + _ci5bRun.length
                        + ' \u2014 that uniformity in the beat type is worth examining.';
                }
            }

            // Priority 3: section weight — current scene's act is rushed or heavy.
            if (!_ci5bObs) {
                var _ci5bSw = (_ci5b.sectionWeights || []).find(function(s){ return s.act === _ci5bAct && s.verdict !== 'balanced'; });
                if (_ci5bSw) {
                    var _ci5bRhythm = (StoreBrain.pacingProfile || {}).rhythm || 'balanced';
                    if (_ci5bSw.verdict === 'rushed') {
                        _ci5bObs = 'The act this scene belongs to is running short \u2014 averaging '
                            + _ci5bSw.avgWordCount + ' words against a ' + _ci5bSw.baseline
                            + '-word baseline for a ' + _ci5bRhythm
                            + ' rhythm. The section may be moving before it has earned its speed.';
                    } else if (_ci5bSw.verdict === 'heavy') {
                        _ci5bObs = 'The act this scene belongs to is running long \u2014 averaging '
                            + _ci5bSw.avgWordCount + ' words against a ' + _ci5bSw.baseline
                            + '-word baseline. Worth checking whether the prose load is doing structural work or resisting it.';
                    }
                }
            }

            if (_ci5bObs) archParts.push(_ci5bObs);
        }
    } catch(_ci5bErr) { /* fail silently — never interrupt discussion */ }

    // ── PSYCHOLOGIST: character, flaw, dialogue dynamics ──────────────
    var psychParts = [];

    if (!firstSpeaker) {
        psychParts.push(pName + '\'s inner state is carried entirely through action description — no dialogue. The emotional weight lives in the prose, and it does so correctly.');
    } else {
        var fsName     = firstSpeaker.charAt(0) + firstSpeaker.slice(1).toLowerCase();
        var isProtFirst = firstSpeaker === pUpper;
        if (isProtFirst) {
            // [CI-3b.p3] Suppress ambiguity hedge at climax/resolution — speech is conclusive there
            var _conclusiveTypes = ['climax', 'resolution'];
            if (_conclusiveTypes.indexOf(scType) >= 0) {
                psychParts.push(pName + ' speaks first — that\'s the right call for a ' + scLabel + '. The scene\'s verbal center of gravity belongs to the protagonist when the arc closes.');
            } else {
                psychParts.push(pName + ' speaks first — which positions them as the scene\'s verbal initiator. The question is whether that\'s deliberate agency or habit masking itself as control.');
            }
        } else {
            psychParts.push(fsName + ' opens the scene verbally — ' + pName + ' receives. That power asymmetry is built into the first exchange and colors everything that follows.');
        }
    }

    if (hasSubtext && firstParenthetical) {
        psychParts.push('The parenthetical \u201c' + firstParenthetical + '\u201d is doing meaningful work — it signals how the line is being managed, not just delivered. That gap between performance and feeling is where character lives.');
    } else if (dlgCount > 0 && !hasSubtext) {
        psychParts.push('The dialogue carries no parentheticals — every line is left open to performance. That\'s a discipline that trusts the actor. It also places the emotional modulation entirely on the action lines.');
    }

    var flawActiveTypes = ['pressure', 'dark_night', 'climax', 'confrontation'];
    if (flawPresent) {
        psychParts.push(pName + '\'s flaw is present in the scene\'s prose — the writing is dramatizing what it claims to be about.');
    } else if (pFlaw && flawActiveTypes.indexOf(scType) >= 0) {
        var flawShort = pFlaw.length > 55 ? pFlaw.substring(0, 55) + '…' : pFlaw;
        psychParts.push('The flaw — \u201c' + flawShort + '\u201d — should be visibly operating in a ' + scLabel + ' scene. If it\'s below the surface, that\'s worth examining in rewrite.');
    }

    if (protLines > 0 && antLines > 0) {
        var dominantName  = protLines >= antLines ? pName : aName;
        var dominantCount = Math.max(protLines, antLines);
        var lesserCount   = Math.min(protLines, antLines);
        psychParts.push(dominantName + ' holds more of the scene verbally — ' + dominantCount + ' lines to ' + lesserCount + '. That verbal dominance is a form of dramatic statement.');
    }

    // [CI-4d] Psychologist: priorNarrativeState behavioral observation.
    // Fires when the prior approved scene left a non-neutral power position.
    // Addresses how entering from loss/gain/contested shapes behavior in dialogue.
    if (_priorNS) {
        var _pd2 = _priorNS.powerDelta;
        if (_pd2 === 'protagonist_lost') {
            psychParts.push('The prior scene cost ' + pName + ' ground. Whether this scene shows that cost — or whether ' + pName + ' is performing composure over it — is the behavioral question worth watching in the dialogue.');
        } else if (_pd2 === 'protagonist_gained') {
            psychParts.push('The prior scene gave ' + pName + ' room. That kind of momentum can surface as agency, overreach, or the first moment of real clarity. The behavior here should register the shift — even if the character doesn’t name it.');
        } else if (_pd2 === 'contested') {
            psychParts.push('The prior scene settled nothing. Characters who exit unresolved exchanges tend to carry the unfinished pressure into the next one — look for it in the deflections and the lines that almost say the real thing.');
        }
    }

    // ── VISIONARY: visual language, rhythm, opening/closing energy ────
    var vizParts = [];

    if (firstEl && firstEl.text) {
        var openingWords = firstEl.text.split(/\s+/).slice(0, 7).join(' ');
        var opensTxt     = firstEl.text.toLowerCase();
        var isCharFirst  = opensTxt.indexOf(pName.toLowerCase()) === 0
                        || opensTxt.indexOf('we find') === 0
                        || opensTxt.indexOf('the world') === 0;
        if (isCharFirst) {
            vizParts.push('\u201c' + openingWords + '…\u201d — character before place. The reader\'s first orientation is human, not spatial. Strong visual grammar for this position.');
        } else {
            vizParts.push('\u201c' + openingWords + '…\u201d — space before character. The geography earns its own footing before anyone enters it. Correct for a ' + scLabel + ' that needs to declare its world.');
        }
    }

    if (isSolo) {
        vizParts.push('Solo scene — every visual element depends on ' + pName + '\'s relationship to the space. No other presence to redirect toward. The camera commits to one body in one place.');
    } else {
        var nChars = (scene.characters || []).length;
        vizParts.push(nChars + '-character scene — the visual grammar has relational work to do. Who moves, who stays, who controls the room: these are not staging notes, they are character statements.');
    }

    if (avgActWords > 0) {
        if (avgActWords <= 22) {
            vizParts.push('Action lines average ' + avgActWords + ' words — short and imagistic. Each beat reads like a cut, not a description.');
        } else if (avgActWords <= 42) {
            vizParts.push('Action lines average ' + avgActWords + ' words — dense enough for atmosphere, spare enough to read. The visual weight is proportionate.');
        } else {
            vizParts.push('At ' + avgActWords + ' words per action line on average, the description is running long. The longest action blocks could be halved to sharpen the visual rhythm.');
        }
    }

    if (lastActEl && lastActEl.text) {
        var closingWords = lastActEl.text.split(/\s+/).slice(0, 8).join(' ');
        // [CI-3b.p2] Scene-type-sensitive closing observation
        var _closingObs;
        if (scType === 'dark_night' || scType === 'climax') {
            _closingObs = '\u201c' + closingWords + '\u2026\u201d \u2014 the weight of the scene is in that last beat. It has to hold without support.';
        } else if (scType === 'resolution') {
            _closingObs = '\u201c' + closingWords + '\u2026\u201d \u2014 the closing image has to answer the opening. This is where it does, or doesn\u2019t.';
        } else if (scType === 'reflection') {
            _closingObs = '\u201c' + closingWords + '\u2026\u201d \u2014 a scene designed to end in silence exits on that. The visual restraint is the point.';
        } else {
            _closingObs = '\u201c' + closingWords + '\u2026\u201d \u2014 that\u2019s what the scene exits on. The next scene inherits whatever energy lives in those words.';
        }
        vizParts.push(_closingObs);
    }

    // ── Assemble ──────────────────────────────────────────────────────
    return [
        { writer: 'architect',    text: archParts.filter(Boolean).join(' ') },
        { writer: 'psychologist', text: psychParts.filter(Boolean).join(' ') },
        { writer: 'visionary',    text: vizParts.filter(Boolean).join(' ') },
    ];
}


// ── Script Discussion (brief) ────────────────────────────────
async function runScriptDiscussion(idx, scriptObj) {
    const feed = document.getElementById('sw-discussion-feed');
    feed.innerHTML = '';
    document.getElementById('sw-live-badge').style.display = 'inline';
    document.getElementById('sw-status-dot').classList.add('active');
    document.getElementById('sw-status-text').textContent = `Writers reviewing Scene ${idx + 1}…`;

    const scene = StoreBrain.scenes[idx];
    const prot = StoreBrain.characters.find(c => c.role === 'protagonist') || StoreBrain.characters[0];
    const pName = prot ? prot.name : 'the protagonist';

    const critiques = _buildSceneDiscussionCritiques(scriptObj); // [CI-3b]

    for (const c of critiques) {
        const w = WRITERS[c.writer];
        await addThinking(feed, w); await wait(800);
        removeThinking(feed);
        await addMessage(feed, w, c.text); await wait(500);
    }

    document.getElementById('sw-live-badge').style.display = 'none';
    document.getElementById('sw-status-dot').classList.remove('active');
}

// ── Script Testing Engine ────────────────────────────────────
function testSceneScript(scriptObj) {
    const els = scriptObj.elements;
    const fullText = els.map(e => e.text || e.line || '').join(' ').toLowerCase();
    const dialogueCount = els.filter(e => e.type === 'dialogue').length;
    const actionCount = els.filter(e => e.type === 'action').length;
    const totalWords = fullText.split(/\s+/).length;

    // Dialogue Quality
    const hasSubtext = dialogueCount > 0 && els.filter(e => e.type === 'dialogue').some(e => e.parenthetical);
    const noExposition = !/as you know|let me explain|the reason is|you see/.test(fullText);
    const dialogueQuality = Math.min(10, 5 + (dialogueCount > 0 ? 2 : 0) + (hasSubtext ? 1 : 0) + (noExposition ? 1 : 0) + (dialogueCount >= 2 ? 1 : 0));

    // Pacing
    const goodLength = totalWords > 80 && totalWords < 400;
    const hasTransition = els.some(e => e.type === 'transition');
    const balanced = actionCount > 0 && (dialogueCount > 0 || scriptObj.scene.characters.length <= 1);
    const pacing = Math.min(10, 5 + (goodLength ? 2 : 0) + (hasTransition ? 1 : 0) + (balanced ? 2 : 0));

    // Clarity
    const hasCharRef = StoreBrain.characters.some(c => fullText.includes(c.name.toLowerCase().split(' ')[0]));
    const hasSceneGoal = /establish|reveal|confront|decide|choice|discover|arrive|cross|change/.test(fullText);
    const clarity = Math.min(10, 5 + (hasCharRef ? 2 : 0) + (hasSceneGoal ? 2 : 0) + (actionCount >= 2 ? 1 : 0));

    const overall = Math.round((dialogueQuality + pacing + clarity) / 3);
    const score = {
        overall,
        criteria: [
            { name: 'Dialogue Quality', score: dialogueQuality },
            { name: 'Pacing', score: pacing },
            { name: 'Clarity', score: clarity },
        ],
        strengths: [],
        weaknesses: [],
    };

    if (dialogueQuality >= 8) score.strengths.push('Dialogue reveals character without exposition — lines have subtext.');
    if (pacing >= 8) score.strengths.push('Scene is well-paced — enters late, exits early, no dead space.');
    if (clarity >= 8) score.strengths.push('Scene function is clear — the audience knows what this moment is about.');
    if (!score.strengths.length) score.strengths.push('Scene has a working foundation to refine.');
    if (dialogueQuality < 7) score.weaknesses.push('Dialogue needs more subtext — add parentheticals and indirect speech.');
    if (pacing < 7) score.weaknesses.push('Pacing could be tighter — trim action descriptions or add a transition.');
    if (clarity < 7) score.weaknesses.push('Scene goal isn\'t landing clearly — ensure the outcome changes something.');
    if (!score.weaknesses.length) score.weaknesses.push('Minor polish could further strengthen the scene.');

    // Render results
    document.getElementById('sw-testing-empty').style.display = 'none';
    document.getElementById('sw-testing-results').style.display = 'flex';
    document.getElementById('sw-test-name').textContent = `Scene ${scriptObj.scene.num}`;
    document.getElementById('sw-test-meta').textContent = `${scriptObj.scene.location} \u00b7 ${scriptObj.scene.time}`;

    const circle = document.getElementById('sw-score-circle');
    const circ = 150.8;
    document.getElementById('sw-score-number').textContent = score.overall;
    let cls = 'poor', vt = 'Needs Work', vc = '#e05555';
    if (score.overall >= 8) { cls = 'excellent'; vt = 'Production Ready'; vc = 'var(--gold)'; }
    else if (score.overall >= 6) { cls = 'good'; vt = 'Good \u2014 Polish'; vc = 'var(--visionary)'; }
    else if (score.overall >= 4) { cls = 'fair'; vt = 'Fair \u2014 Rewrite'; vc = '#e09955'; }
    circle.className = `score-fill ${cls}`;
    const ve = document.getElementById('sw-score-verdict');
    ve.textContent = vt; ve.style.color = vc;
    setTimeout(() => { circle.style.strokeDashoffset = circ - (score.overall / 10) * circ; }, 50);

    // [S10] De-emphasise ring and show "Structural Health ↓" hint
    // when Phase K scorecard exists (prevents confusion between two scoring systems).
    const hasScorecard = !!(StoreBrain.scriptScenes[scriptObj.idx]?.scorecard);
    const scoreHeader  = circle.closest('.score-header');
    const linkHint     = document.getElementById('sw-score-link-hint');
    if (scoreHeader) {
        scoreHeader.classList.toggle('score-header-secondary', hasScorecard);
    }
    if (linkHint) linkHint.style.display = hasScorecard ? '' : 'none';

    const cl = document.getElementById('sw-criteria-list');
    cl.innerHTML = '';
    score.criteria.forEach(c => {
        const bc = c.score >= 8 ? 'excellent' : c.score >= 6 ? 'good' : c.score >= 4 ? 'fair' : 'poor';
        const d = document.createElement('div');
        d.className = 'criteria-item';
        d.innerHTML = `<div class="criteria-header"><span class="criteria-name">${c.name}</span><span class="criteria-score">${c.score}/10</span></div><div class="criteria-bar"><div class="criteria-fill ${bc}" data-w="${c.score * 10}%"></div></div>`;
        cl.appendChild(d);
    });
    setTimeout(() => cl.querySelectorAll('.criteria-fill').forEach(b => { b.style.width = b.dataset.w; }), 100);

    const sw = document.getElementById('sw-sw-section');
    sw.innerHTML = '';
    const sb = document.createElement('div'); sb.className = 'sw-block';
    sb.innerHTML = `<div class="sw-label strength">Strengths</div>` + score.strengths.map(t => `<div class="sw-item"><div class="sw-dot s"></div><span>${t}</span></div>`).join('');
    const wb = document.createElement('div'); wb.className = 'sw-block';
    wb.innerHTML = `<div class="sw-label weakness">Weaknesses</div>` + score.weaknesses.map(t => `<div class="sw-item"><div class="sw-dot w"></div><span>${t}</span></div>`).join('');
    sw.appendChild(sb); sw.appendChild(wb);

    const imp = document.getElementById('sw-improvement-section');
    imp.style.display = score.overall < 7 ? 'flex' : 'none';
    if (score.overall < 7) {
        const impList = document.getElementById('sw-improvement-list');
        impList.innerHTML = '';
        ['Add a parenthetical direction to at least one dialogue line to reveal subtext.',
            'Trim action descriptions to essential visual information — direct, not novelistic.',
            'End the scene on an image or line that carries momentum into the next scene.']
            .forEach((sg, i) => {
                const c2 = document.createElement('div');
                c2.className = 'improvement-card'; c2.style.animationDelay = `${i * 0.1}s`;
                c2.innerHTML = `<div class="improvement-text">${sg}</div>`;
                impList.appendChild(c2);
            });
    }

    document.getElementById('sw-testing-actions').style.display = 'flex';
    document.getElementById('sw-status-text').textContent = score.overall < 7
        ? `Scene ${scriptObj.scene.num} — improvements suggested.`
        : `Scene ${scriptObj.scene.num} — ready to approve.`;
}

// ── Approve Scene ────────────────────────────────────────────

// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═
// CI-3c — EMOTIONAL CONTINUITY TRACKER
// _deriveEmotionalCoda  : infers emotional state leaving a scene.
// _deriveEmotionalBridge: maps prior state → tonal bridging sentence.
// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═

/**
 * _deriveEmotionalCoda(scriptObj, idx)
 * Reads scene elements and scene type to derive:
 *   state     — emotional register leaving this scene
 *   intensity — 1-5 emotional charge on exit
 *   source    — what drives the note (dialogue/action/silence/transition)
 */
function _deriveEmotionalCoda(scriptObj, idx) {
    try {
        var els       = scriptObj.elements || [];
        var scType    = ((StoreBrain.scriptScenes || {})[idx] || {}).detectedSceneType || '';
        var transEl   = els.find(function(e){ return e && e.type === 'transition'; });
        var transText = transEl ? transEl.text : '';
        var lastActEl = null;
        for (var k = els.length - 1; k >= 0; k--) {
            if (els[k] && els[k].type === 'action') { lastActEl = els[k]; break; }
        }
        var lastDlgEl = null;
        for (var d = els.length - 1; d >= 0; d--) {
            if (els[d] && els[d].type === 'dialogue') { lastDlgEl = els[d]; break; }
        }

        // Source: what closes the scene
        var source = transEl ? 'transition'
                   : lastDlgEl && els.indexOf(lastDlgEl) > els.indexOf(lastActEl || {}) ? 'dialogue'
                   : lastActEl ? 'action' : 'silence';

        // Base state from scene type
        var _stateMap = {
            opening:       { state: 'suspended',  intensity: 2 },
            inciting:      { state: 'charged',     intensity: 3 },
            confrontation: { state: 'contested',   intensity: 4 }, // [CI-3c.p3] distinct from pressure
            pressure:      { state: 'unresolved',  intensity: 4 },
            midpoint:      { state: 'fractured',   intensity: 4 },
            alliance:      { state: 'connected',   intensity: 2 },
            anchor:        { state: 'connected',   intensity: 2 },
            dark_night:    { state: 'devastated',  intensity: 5 },
            climax:        { state: 'resolved',    intensity: 4 },
            reflection:    { state: 'suspended',   intensity: 2 },
            resolution:    { state: 'resolved',    intensity: 1 },
        };
        var base = _stateMap[scType] || { state: 'suspended', intensity: 2 };

        // Transition modifier
        var intensity = base.intensity;
        if (/SMASH CUT/i.test(transText))  intensity = Math.min(5, intensity + 1);
        if (/FADE TO BLACK/i.test(transText)) intensity = Math.max(1, intensity - 1);
        if (!transEl) intensity = Math.min(5, intensity + 1); // open ending = higher charge

        return { state: base.state, intensity: intensity, source: source };
    } catch (e) {
        return null;
    }
}

/**
 * _deriveEmotionalBridge(state)
 * Maps a prior scene's emotional state to a brief tonal bridging sentence.
 * Injected into the second action element by _personalizeElements [CI-3c].
 * Returns null for neutral states — injection silently skipped.
 */
function _deriveEmotionalBridge(state, currentScType) {
    // [CI-3c.p2] Guard: never fire unresolved bridge on the climax — it resolves, not inhabits.
    if (state === 'unresolved' && currentScType === 'climax') return null;
    var _bridges = {
        // [CI-3c.p1] devastated: rewritten to present-tense, forward-facing
        devastated:  'The weight of what just happened is present here. It has not transferred — it has arrived.',
        charged:     'The pressure from the prior scene has not been discharged. It arrives here, differently shaped.',
        // [CI-3c.p2] unresolved kept for non-climax scenes (pressure exit)
        unresolved:  'What was left open continues to press. This scene does not resolve it — it inhabits it.',
        fractured:   'The ground shifted before this scene began. Everything here occurs on the other side of that.',
        connected:   'The warmth of the previous exchange is still present — a brief window before the pressure resumes.',
        // [CI-3c.p3] contested: confrontation-specific bridge (active collision, not passive pressure)
        contested:   'The collision has not been settled. Both forces are still in the room, differently positioned.',
    };
    return _bridges[state] || null;
}


// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═
// CI-4a — NARRATIVE STATE ENGINE
// _deriveNarrativeCoda : infers what each approved scene DID.
// Counterpart to CI-3c emotionalCoda (how the scene felt on exit).
// narrativeCoda answers: who won, what changed, did the protagonist
// act from their flaw or against it. Rule-based; treat as a
// best-informed approximation, not ground truth.
// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═// ═

/**
 * _deriveNarrativeCoda(scriptObj, idx)
 * Returns: { powerDelta, infoMoved, relationshipDelta, flawActed, sceneWinner }
 *
 * Three derivation signals (in priority order):
 *   1. Scene type — primary determinant (always fires)
 *   2. Last dialogue holder — refines contested / protagonist_gained verdicts
 *   3. Dialogue density — determines infoMoved on non-high-info types
 */
function _deriveNarrativeCoda(scriptObj, idx) {
    try {
        var els    = (scriptObj && scriptObj.elements) || [];
        var scType = (scriptObj && scriptObj.detectedSceneType) || '';
        var totalSc = StoreBrain.scenes ? StoreBrain.scenes.length : 10;
        var prot   = StoreBrain.characters
            ? StoreBrain.characters.find(function(c){ return c.role === 'protagonist'; }) : null;
        var ant    = StoreBrain.characters
            ? StoreBrain.characters.find(function(c){ return c.role === 'antagonist'; })  : null;
        var pUp    = prot ? (prot.name || '').toUpperCase() : '';
        var aUp    = ant  ? (ant.name  || '').toUpperCase() : '';

        // ── Power delta by scene type ─────────────────────────────────────────────
        var _powerMap = {
            opening:       'neutral',
            inciting:      'protagonist_lost',  // disruption imposed on protagonist
            pressure:      'protagonist_lost',  // external force extracts concession
            confrontation: 'contested',         // full encounter, no clean resolution
            midpoint:      'contested',         // reversal — outcome depends on specifics
            alliance:      'protagonist_gained',// protagonist acquires resource or ally
            anchor:        'neutral',           // stabilising — no power contest
            dark_night:    'protagonist_lost',  // protagonist at structural zero
            climax:        'protagonist_gained',// protagonist acts decisively
            reflection:    'neutral',           // protagonist alone, no contest
            resolution:    'protagonist_gained',// stakes settled in protagonist's acceptance
        };
        var powerDelta = _powerMap[scType] || 'neutral';

        // ── Last-dialogue-holder refinement ─────────────────────────────────────
        // Who frames the exit of the scene? Applied only to ambiguous verdicts.
        if (powerDelta === 'contested' || powerDelta === 'protagonist_gained') {
            var lastDlgChar = null;
            for (var _li = els.length - 1; _li >= 0; _li--) {
                if (els[_li] && els[_li].type === 'dialogue' && els[_li].char) {
                    lastDlgChar = els[_li].char; break;
                }
            }
            if (lastDlgChar) {
                // contested + protagonist holds last word → slight gain
                if (powerDelta === 'contested' && lastDlgChar === pUp)
                    powerDelta = 'protagonist_gained';
                // protagonist_gained + antagonist holds last word → pull back to contested
                if (powerDelta === 'protagonist_gained' && lastDlgChar === aUp)
                    powerDelta = 'contested';
            }
        }

        // ── Information moved ──────────────────────────────────────────────────
        var _highInfoTypes = ['inciting','confrontation','midpoint','climax','pressure'];
        var infoMoved = _highInfoTypes.indexOf(scType) >= 0;
        if (!infoMoved) {
            var _tot = els.filter(function(e){ return e && e.type !== 'transition'; }).length;
            var _dlg = els.filter(function(e){ return e && e.type === 'dialogue'; }).length;
            infoMoved = _tot > 0 && (_dlg / _tot) >= 0.4;
        }

        // ── Relationship delta ─────────────────────────────────────────────────
        var _relMap = {
            opening:       'neutral',
            inciting:      'strained',   // disruption breaks prior equilibrium
            pressure:      'strained',   // pressure without resolution damages trust
            confrontation: 'strained',   // overt collision
            midpoint:      'strained',   // reversal breaks prior assumptions
            alliance:      'improved',
            anchor:        'improved',
            dark_night:    'neutral',    // protagonist alone, no relationship event
            climax:        'improved',   // arc action resolves the relationship wound
            reflection:    'neutral',
            resolution:    'improved',
        };
        var relationshipDelta = _relMap[scType] || 'neutral';

        // ── Flaw expression: arc-position based ─────────────────────────────────
        // Mirrors CI-1 flaw phase logic. Final 25% of arc = resistance.
        var _pct = idx / Math.max(totalSc - 1, 1);
        var flawActed = _pct >= 0.75 ? 'resisted' : 'expressed';

        // ── Scene winner (synthesis of powerDelta) ──────────────────────────────
        var sceneWinner = powerDelta === 'protagonist_gained' ? 'protagonist'
                        : powerDelta === 'protagonist_lost'   ? 'antagonist'
                        : 'neither';

        return {
            powerDelta:        powerDelta,
            infoMoved:         infoMoved,
            relationshipDelta: relationshipDelta,
            flawActed:         flawActed,
            sceneWinner:       sceneWinner,
        };
    } catch (e) {
        return null;
    }
}


// ═══════════════════════════════════════════════════════════════════════
// CI-5a — PACING INTELLIGENCE FOUNDATION
// _analyzePacingAcrossApprovedScenes: evaluates pacing across all approved
// scenes. Pure read-only analysis — no side effects, no storage.
// Called by CI-5b (discussion), CI-5c (report), CI-5d (prefix).
//
// Data sources:
//   StoreBrain.scriptScenes[idx].wordCount        [CI-5a, set at approval]
//   StoreBrain.scriptScenes[idx].dialogueDensity  [CI-5a, set at approval]
//   StoreBrain.scriptScenes[idx].emotionalCoda    [CI-3c]
//   StoreBrain.scriptScenes[idx].narrativeCoda    [CI-4a]
//   StoreBrain.pacingProfile.tensionCurve         [Phase E]
// ═══════════════════════════════════════════════════════════════════════

/**
 * _analyzePacingAcrossApprovedScenes()
 * Returns a full pacing analysis across all approved scenes, or null when
 * fewer than 2 approved scenes exist (insufficient data for pattern analysis).
 *
 * Returns: {
 *   stagnantScenes:     [ { idx, wordCount, tensionScore, dialogueDensity, reason } ]
 *   beatRuns:           [ { type, start, end, length } ]   // ≥3 identical types, low internal variation
 *   emotionalFlatlines: [ { state, start, end, length } ]  // ≥3 identical exit states
 *   powerFlatlines:     [ { powerDelta, start, end, length } ] // ≥3 identical powerDeltas
 *   sectionWeights:     [ { act, avgWordCount, baseline, verdict } ]
 *   overallVerdict:     'well-paced' | 'stagnant' | 'rushed' | 'unbalanced'
 *   approvedCount:      number
 * }
 */
function _analyzePacingAcrossApprovedScenes() {
    var _apScenes  = StoreBrain.scenes       || [];
    var _apScript  = StoreBrain.scriptScenes || {};
    var _apPacing  = StoreBrain.pacingProfile || {};
    var _apCurve   = _apPacing.tensionCurve  || [];
    var _apRhythm  = _apPacing.rhythm || 'balanced';
    var _apTotal   = _apScenes.length;

    // ── Collect ordered approved entries ─────────────────────────────────────
    var _apRows = [];
    for (var _ai = 0; _ai < _apTotal; _ai++) {
        var _apE = _apScript[_ai];
        if (!_apE || !_apE.approved) continue;
        _apRows.push({
            idx:             _ai,
            scType:          _apE.detectedSceneType                   || '',
            wordCount:       typeof _apE.wordCount === 'number'
                               ? _apE.wordCount : 0,
            dialogueDensity: typeof _apE.dialogueDensity === 'number'
                               ? _apE.dialogueDensity : 0,
            emotionalState:  (_apE.emotionalCoda  || {}).state       || null,
            powerDelta:      (_apE.narrativeCoda  || {}).powerDelta   || null,
            tensionScore:    (_apCurve[_ai]       || {}).tensionScore || 5,
            isRestBeat:      (_apCurve[_ai]       || {}).isRestBeat   || false,
            act:             (_apScenes[_ai]       || {}).act         || 'act2',
        });
    }
    if (_apRows.length < 2) return null;

    // ── Stagnant scene detection ─────────────────────────────────────────────
    // Rule 1: tensionScore ≥ 7 AND wordCount < 80 AND dialogueDensity < 0.3
    //   → high-tension scene written too thin, without even dialogue compensation
    // Rule 2: isRestBeat AND wordCount > 200
    //   → rest beat overwritten — should be quiet, is instead overloaded
    var stagnantScenes = [];
    _apRows.forEach(function(sc) {
        if (sc.tensionScore >= 7 && sc.wordCount < 80 && sc.dialogueDensity < 0.3) {
            stagnantScenes.push({
                idx:             sc.idx,
                wordCount:       sc.wordCount,
                tensionScore:    sc.tensionScore,
                dialogueDensity: sc.dialogueDensity,
                reason:          'underwritten',
            });
        } else if (sc.isRestBeat && sc.wordCount > 200) {
            stagnantScenes.push({
                idx:             sc.idx,
                wordCount:       sc.wordCount,
                tensionScore:    sc.tensionScore,
                dialogueDensity: sc.dialogueDensity,
                reason:          'overwritten_rest',
            });
        }
    });

    // ── Beat run detection (variation-guarded) ───────────────────────────────
    // Flag runs of ≥ 3 identical scene types ONLY when internal variation is low.
    // Internal variation: if powerDelta OR emotionalState varies within the run,
    // the run has structural diversity — do not flag as monotony.
    // Only flag when BOTH powerDelta AND emotionalState are uniform across the run.
    var beatRuns = [];
    var _bri = 0;
    while (_bri < _apRows.length) {
        var _brType = _apRows[_bri].scType;
        if (!_brType) { _bri++; continue; }
        var _brEnd = _bri;
        while (_brEnd + 1 < _apRows.length && _apRows[_brEnd + 1].scType === _brType) _brEnd++;
        var _brLen = _brEnd - _bri + 1;
        if (_brLen >= 3) {
            var _brSlice = _apRows.slice(_bri, _brEnd + 1);
            // Count unique powerDelta and emotionalState values across the run
            var _brPower = {}, _brEmot = {};
            _brSlice.forEach(function(sc) {
                if (sc.powerDelta)     _brPower[sc.powerDelta]    = true;
                if (sc.emotionalState) _brEmot[sc.emotionalState] = true;
            });
            var _brPowerUniform = Object.keys(_brPower).length <= 1;
            var _brEmotUniform  = Object.keys(_brEmot).length  <= 1;
            // Monotony: BOTH dimensions are uniform — no dramatic variation at all
            if (_brPowerUniform && _brEmotUniform) {
                beatRuns.push({ type:_brType, start:_bri, end:_brEnd, length:_brLen });
            }
        }
        _bri = _brEnd + 1;
    }

    // ── Emotional flatline detection ─────────────────────────────────────────
    // ≥ 3 consecutive scenes exiting with identical emotionalCoda.state.
    var emotionalFlatlines = [];
    var _efi = 0;
    while (_efi < _apRows.length) {
        var _efState = _apRows[_efi].emotionalState;
        if (!_efState) { _efi++; continue; }
        var _efEnd = _efi;
        while (_efEnd + 1 < _apRows.length && _apRows[_efEnd + 1].emotionalState === _efState) _efEnd++;
        var _efLen = _efEnd - _efi + 1;
        if (_efLen >= 3) {
            emotionalFlatlines.push({ state:_efState, start:_efi, end:_efEnd, length:_efLen });
        }
        _efi = _efEnd + 1;
    }

    // ── Power delta flatline detection ───────────────────────────────────────
    // ≥ 3 consecutive scenes with identical narrativeCoda.powerDelta.
    // Threshold 3 vs CI-4d Architect's 2-scene observation — this is a full flatline.
    var powerFlatlines = [];
    var _pfi = 0;
    while (_pfi < _apRows.length) {
        var _pfPd = _apRows[_pfi].powerDelta;
        if (!_pfPd) { _pfi++; continue; }
        var _pfEnd = _pfi;
        while (_pfEnd + 1 < _apRows.length && _apRows[_pfEnd + 1].powerDelta === _pfPd) _pfEnd++;
        var _pfLen = _pfEnd - _pfi + 1;
        if (_pfLen >= 3) {
            powerFlatlines.push({ powerDelta:_pfPd, start:_pfi, end:_pfEnd, length:_pfLen });
        }
        _pfi = _pfEnd + 1;
    }

    // ── Section weights by act ────────────────────────────────────────────────
    // Compare actual average wordCount per act against rhythm-based baseline.
    // Verdict: 'rushed' < 70% of baseline; 'heavy' > 150%; otherwise 'balanced'.
    var _swBaselines = {
        urgent:        { act1:90,  act2:110, act3:80  },
        balanced:      { act1:110, act2:120, act3:100 },
        contemplative: { act1:130, act2:150, act3:120 },
    };
    var _swBl = _swBaselines[_apRhythm] || _swBaselines.balanced;
    var _swGroups = {};
    _apRows.forEach(function(sc) {
        if (!_swGroups[sc.act]) _swGroups[sc.act] = [];
        _swGroups[sc.act].push(sc.wordCount);
    });
    var sectionWeights = Object.keys(_swGroups).sort().map(function(act) {
        var wds      = _swGroups[act];
        var avg      = Math.round(wds.reduce(function(s, w){ return s + w; }, 0) / wds.length);
        var baseline = _swBl[act] || _swBl.act2;
        var verdict  = avg < Math.round(baseline * 0.70) ? 'rushed'
                     : avg > Math.round(baseline * 1.50) ? 'heavy'
                     : 'balanced';
        return { act:act, avgWordCount:avg, baseline:baseline, verdict:verdict };
    });

    // ── Overall verdict ───────────────────────────────────────────────────────
    var _hasStagnant  = stagnantScenes.length   > 0;
    var _hasBeatRun   = beatRuns.length         > 0;
    var _hasFlatline  = emotionalFlatlines.length > 0 || powerFlatlines.length > 0;
    var _hasImbalance = sectionWeights.some(function(s){ return s.verdict !== 'balanced'; });
    var _hasRushed    = sectionWeights.some(function(s){ return s.verdict === 'rushed'; });
    var overallVerdict =
          (_hasStagnant)                ? 'stagnant'
        : (_hasBeatRun || _hasFlatline) ? 'unbalanced'
        : (_hasRushed)                  ? 'rushed'
        : (_hasImbalance)               ? 'unbalanced'
        :                                 'well-paced';

    return {
        stagnantScenes,
        beatRuns,
        emotionalFlatlines,
        powerFlatlines,
        sectionWeights,
        overallVerdict,
        approvedCount: _apRows.length,
    };
}

function approveCurrentScene() {
    if (_swCurrentScene === null || !window._swCurrentScript) return;
    StoreBrain.lockScript(_swCurrentScene, window._swCurrentScript);
    // [CI-3c] Derive and store emotional coda for continuity tracking
    var _ci3cCoda = _deriveEmotionalCoda(window._swCurrentScript, _swCurrentScene);
    if (_ci3cCoda) StoreBrain.scriptScenes[_swCurrentScene].emotionalCoda = _ci3cCoda;
    // [CI-4a] Derive and store narrative coda — what the scene DID (power, info, relationship)
    var _ci4aCoda = _deriveNarrativeCoda(window._swCurrentScript, _swCurrentScene);
    if (_ci4aCoda) StoreBrain.scriptScenes[_swCurrentScene].narrativeCoda = _ci4aCoda;
    // [CI-5a] Derive and store prose weight — wordCount + dialogueDensity for pacing analysis
    var _ci5aEls     = (window._swCurrentScript && window._swCurrentScript.elements) || [];
    var _ci5aAll     = _ci5aEls.map(function(e){ return e ? (e.text || e.line || '') : ''; }).join(' ').split(/\s+/).filter(Boolean).length;
    var _ci5aDlg     = _ci5aEls.filter(function(e){ return e && e.type === 'dialogue'; }).map(function(e){ return e.line || ''; }).join(' ').split(/\s+/).filter(Boolean).length;
    StoreBrain.scriptScenes[_swCurrentScene].wordCount       = _ci5aAll;
    StoreBrain.scriptScenes[_swCurrentScene].dialogueDensity = _ci5aAll > 0 ? Math.round((_ci5aDlg / _ci5aAll) * 100) / 100 : 0;
    updateScriptProgress();
    renderSceneNavigator();
    document.getElementById('sw-status-text').textContent = `Scene ${StoreBrain.scenes[_swCurrentScene].num} approved!`;

    if (StoreBrain.allScenesScripted()) {
        const actionsDiv = document.getElementById('sw-testing-actions');
        actionsDiv.innerHTML = `<button class="proceed-btn" onclick="completeScript()">Complete Script →</button>`;
        document.getElementById('sw-status-text').textContent = 'All scenes scripted — ready to complete!';
        _maybeShowExportBtn();  // [Phase M] Show export button
    } else {
        // Auto-advance to next unscripted scene
        const nextIdx = StoreBrain.scenes.findIndex((s, i) => !StoreBrain.scriptScenes[i] || !StoreBrain.scriptScenes[i].approved);
        if (nextIdx >= 0) {
            const actionsDiv = document.getElementById('sw-testing-actions');
            actionsDiv.innerHTML = `<button class="proceed-btn" onclick="selectSceneForScript(${nextIdx})">Next Scene (${StoreBrain.scenes[nextIdx].num}) →</button>`;
        }
    }
}

// [S5] completeScript() was previously defined here with an alert().
// The active definition is below in Step 9 (goToRewriteStage).
// This duplicate has been removed to prevent JavaScript override confusion.

// ── renderStorySummary: Script Extension ──────────────────────
const _origRenderSummarySw = renderStorySummary;
function renderStorySummary() {
    _origRenderSummarySw();
    const done = Object.keys(StoreBrain.scriptScenes).filter(k => StoreBrain.scriptScenes[k].approved).length;
    if (done === 0) return;
    const filled = document.getElementById('summary-filled');
    if (!filled) return;
    let row = document.getElementById('summary-script-row');
    if (!row) {
        row = document.createElement('div');
        row.id = 'summary-script-row'; row.className = 'summary-row';
        row.innerHTML = `<div class="summary-label">SCRIPT</div><div class="summary-script-status" id="summary-script-status"></div>`;
        const dec = document.getElementById('summary-decisions');
        if (dec) filled.insertBefore(row, dec); else filled.appendChild(row);
    }
    document.getElementById('summary-script-status').innerHTML =
        `<strong>${done}</strong> of ${StoreBrain.scenes.length} scenes scripted`;
}

// ═══════════════════════════════════════════════════════════════
// STEP 9 — REWRITE + DEEP ANALYSIS ENGINE
// ═══════════════════════════════════════════════════════════════

// ── StoreBrain: Rewrite Extension ────────────────────────────
StoreBrain.rewriteScore = null;
StoreBrain.rewriteApplied = false;
StoreBrain.lockRewrite = function (score) {
    this.rewriteScore = score;
    this.rewriteApplied = true;
    this.saveDecision('script_finalized', { score });
    return this;
};

// ── Navigation ────────────────────────────────────────────────
let _rwPreviousScore = null;

function goToRewriteStage() {
    const idea = StoreBrain.selectedIdea;
    document.getElementById('rw-project-name').textContent = StoreBrain.projectTitle;
    document.getElementById('rw-badge').textContent =
        `${StoreBrain.projectType === 'short' ? 'Short Film' : 'Feature'} · ${StoreBrain.genre}`;
    document.getElementById('rw-brain-text').textContent = `Brain — "${idea ? idea.title : ''}"`;
    const scripted = Object.keys(StoreBrain.scriptScenes).filter(k => StoreBrain.scriptScenes[k].approved).length;
    document.getElementById('rw-script-status').textContent = `${scripted} scenes scripted · Full screenplay ready`;

    document.getElementById('rw-discussion-feed').innerHTML =
        `<div class="discussion-empty"><div class="empty-icon">⬡</div><p>Script complete.<br/>Click below to run deep analysis.</p></div>`;
    document.getElementById('rw-issues-list').innerHTML =
        `<div class="options-empty"><div class="empty-icon">⬡</div><p>Issues & rewrite suggestions<br/>will appear after analysis.</p></div>`;
    document.getElementById('rw-live-badge').style.display = 'none';
    document.getElementById('rw-input-area').style.display = 'flex';
    document.getElementById('rw-send-btn').disabled = false;
    document.getElementById('rw-prompt').value = '';
    document.getElementById('rw-testing-empty').style.display = 'flex';
    document.getElementById('rw-testing-results').style.display = 'none';
    document.getElementById('rw-delta-badge').style.display = 'none';
    document.getElementById('rw-status-dot').classList.remove('active');
    document.getElementById('rw-status-text').textContent = 'Ready — run deep analysis.';
    showScreen('screen-rewrite');
    _rwPreviousScore = null;
}

function goToScriptStageFromRewrite() { showScreen('screen-script'); }
function completeScript() {
    renderStorySummary();
    syncBrainUI();
    _maybeShowExportBtn();  // [S5] Ensure export button appears
    goToRewriteStage();
}

// ── Deep Analysis Discussion ─────────────────────────────────
async function startDeepAnalysis() {
    const prompt = document.getElementById('rw-prompt').value.trim();
    if (!prompt) return;

    document.getElementById('rw-send-btn').disabled = true;
    document.getElementById('rw-live-badge').style.display = 'inline';
    document.getElementById('rw-status-dot').classList.add('active');
    document.getElementById('rw-status-text').textContent = 'Writers performing deep script analysis…';

    const feed = document.getElementById('rw-discussion-feed');
    feed.innerHTML = '';
    const prot = StoreBrain.characters.find(c => c.role === 'protagonist') || StoreBrain.characters[0];
    const pName = prot ? prot.name : 'the protagonist';
    const theme = StoreBrain.selectedTheme;
    const themeStmt = theme ? `"${theme.statement}"` : 'the theme';
    const genre = StoreBrain.genre;
    const sceneCount = StoreBrain.scenes.length;

    await addDivider(feed, 'Phase 1 — Full Script Deep Critique');

    const critiques = [
        { writer: 'architect', text: `I've read the complete ${sceneCount}-scene screenplay. Structurally, the three-act architecture holds. The inciting incident lands in the right position and the midpoint genuinely reframes the question. The area I want to push: the transition from Act 2B to Act 3. Right now, ${pName}'s lowest point and their decision to act feel sequential when they should feel simultaneous — the decision should emerge from inside the lowest moment, not after it. That's the difference between a good Act 3 and a great one. The climax is currently functional but not transcendent. The external resolution is clear; the internal one needs to hit harder.` },
        { writer: 'psychologist', text: `Character work: ${pName}'s arc is traceable from Scene 1 to Scene ${sceneCount}, which is essential. The flaw operates as designed — it looks like competence in Act 1 and becomes the vulnerability in Act 2. What I want to strengthen: the specific emotional beats. Right now, some of the dialogue is good-quality dialogue that any character could say. The best dialogue in a screenplay is unspeakable by anyone else — it can only come from this specific person with this specific wound. I've identified three scenes where the dialogue needs to become more character-specific. Also, the supporting character's confrontation scene needs more weight — it's currently doing the work but not earning the emotion.` },
        { writer: 'visionary', text: `Pacing is mostly right. The opening establishes world and character efficiently. My concern is the middle section — Scenes 5 through 7 run at the same tempo. A great film varies its rhythm: some scenes breathe, some scenes compress. We need at least one scene in Act 2 that operates at a radically different speed than its neighbors. Tonally, the script is consistent — which is a strength that becomes a limitation. The theme ${themeStmt} is present but never surprising. The best thematic work in cinema subverts its own theme at least once before confirming it at the end. I want one moment where the theme appears to fail — and then proves itself in a new register.` },
    ];

    for (const c of critiques) {
        const w = WRITERS[c.writer];
        await addThinking(feed, w); await wait(1500);
        removeThinking(feed);
        await addMessage(feed, w, c.text); await wait(1000);
    }

    await wait(400);
    await addDivider(feed, 'Phase 2 — Debate & Prioritization');

    const debates = [
        { writer: 'psychologist', text: `The Architect is right about the Act 2B-to-3 transition. My proposal: merge the "all is lost" moment and the "decision" moment into one scene beat. ${pName}'s decision to act should be the direct expression of their lowest point — not a recovery from it, but a transformation of it. The pain becomes the fuel. That's psychologically true and structurally elegant.` },
        { writer: 'architect', text: `Agreed. And the Visionary's point about thematic subversion is the most important note on this draft. If the theme ${themeStmt} is confirmed straightforwardly, the audience arrives at the ending already knowing the answer. We need one scene — I'd say the midpoint — where the theme appears to be disproven, making the climax's confirmation genuinely earned rather than inevitable.` },
        { writer: 'visionary', text: `To synthesize: the script works. It does not yet sing. The distance between "works" and "sings" is approximately five specific changes — not a page-one rewrite. The bones are good. The muscle needs definition. I'm recommending we generate five critical issues ranked by impact, each with a specific rewrite example.` },
    ];

    for (const d of debates) {
        const w = WRITERS[d.writer];
        await addThinking(feed, w); await wait(1200);
        removeThinking(feed);
        await addMessage(feed, w, d.text); await wait(800);
    }

    await wait(300);
    await addDivider(feed, 'Phase 3 — Report Generated');
    const sys = { key: 'system', name: 'Room Summary', initials: '◈', role: 'Compiled Position', cls: 'writer-system' };
    await addThinking(feed, sys); await wait(1600);
    removeThinking(feed);
    await addMessage(feed, sys,
        `Deep analysis complete. The full script report is displayed on the right panel with scores across 6 criteria. Five critical issues have been identified in the center panel — each with a specific problem, suggested fix, and before/after rewrite example. Select the rewrites you want to apply, then re-test to see improvement.`
    );

    await wait(500);
    const score = runFullScriptAnalysis();
    generateIssues();

    document.getElementById('rw-live-badge').style.display = 'none';
    document.getElementById('rw-input-area').style.display = 'none';
    document.getElementById('rw-status-dot').classList.remove('active');
    document.getElementById('rw-status-text').textContent = 'Analysis complete — select rewrites to apply.';
}

// ── Full Script Analysis (6 criteria) ────────────────────────
function runFullScriptAnalysis() {
    const scenes = StoreBrain.scenes;
    const chars = StoreBrain.characters;
    const theme = StoreBrain.selectedTheme;
    const struct = StoreBrain.selectedStructure;
    const scripts = StoreBrain.scriptScenes;
    const totalScripts = Object.keys(scripts).filter(k => scripts[k].approved).length;

    // 1. Structure Strength
    const hasThreeActs = scenes.some(s => s.act === 'act1') && scenes.some(s => s.act === 'act2') && scenes.some(s => s.act === 'act3');
    const act2Count = scenes.filter(s => s.act === 'act2').length;
    const structureStrength = Math.min(10, 5 + (hasThreeActs ? 2 : 0) + (act2Count >= 4 ? 2 : 0) + (struct ? 1 : 0));

    // 2. Character Arcs
    const hasProtagonist = chars.some(c => c.role === 'protagonist');
    const hasAntagonist = chars.some(c => c.role === 'antagonist');
    const charInScenes = chars.filter(c => scenes.some(s => s.characters.includes(c.name))).length;
    const characterArcs = Math.min(10, 5 + (hasProtagonist ? 2 : 0) + (hasAntagonist ? 1 : 0) + Math.min(2, charInScenes));

    // 3. Dialogue Realism
    let dialogueLines = 0, parentheticals = 0;
    Object.values(scripts).forEach(sc => {
        if (sc.elements) {
            sc.elements.forEach(e => {
                if (e.type === 'dialogue') { dialogueLines++; if (e.parenthetical) parentheticals++; }
            });
        }
    });
    const subtextRatio = dialogueLines > 0 ? parentheticals / dialogueLines : 0;
    const dialogueRealism = Math.min(10, 5 + (dialogueLines > 10 ? 2 : 1) + (subtextRatio > 0.3 ? 2 : subtextRatio > 0.15 ? 1 : 0) + (totalScripts >= scenes.length ? 1 : 0));

    // 4. Pacing
    const act1Scenes = scenes.filter(s => s.act === 'act1').length;
    const act3Scenes = scenes.filter(s => s.act === 'act3').length;
    const goodRatio = act2Count > act1Scenes && act2Count > act3Scenes;
    const pacingScore = Math.min(10, 5 + (goodRatio ? 2 : 0) + (scenes.length >= 8 ? 2 : 1) + (totalScripts === scenes.length ? 1 : 0));

    // 5. Theme Consistency
    const themeWords = theme ? theme.statement.toLowerCase().split(/\W+/).filter(w => w.length > 4) : [];
    let themeHits = 0;
    scenes.forEach(s => {
        const sceneText = (s.goal + ' ' + s.conflict + ' ' + s.outcome).toLowerCase();
        if (themeWords.some(w => sceneText.includes(w))) themeHits++;
    });
    const themeRatio = scenes.length > 0 ? themeHits / scenes.length : 0;
    const themeConsistency = Math.min(10, 5 + (theme ? 1 : 0) + (themeRatio > 0.5 ? 2 : themeRatio > 0.2 ? 1 : 0) + (themeHits >= 3 ? 2 : themeHits >= 1 ? 1 : 0));

    // 6. Emotional Impact
    let emotionWords = 0;
    Object.values(scripts).forEach(sc => {
        if (sc.elements) {
            const txt = sc.elements.map(e => e.text || e.line || '').join(' ').toLowerCase();
            ['silence', 'beat', 'hold', 'watch', 'feels', 'cannot', 'loss', 'pain', 'truth', 'choice', 'afraid', 'cost'].forEach(w => { if (txt.includes(w)) emotionWords++; });
        }
    });
    const emotionalImpact = Math.min(10, 5 + Math.min(3, Math.floor(emotionWords / 3)) + (subtextRatio > 0.2 ? 1 : 0) + (totalScripts >= scenes.length ? 1 : 0));

    const overall = Math.round((structureStrength + characterArcs + dialogueRealism + pacingScore + themeConsistency + emotionalImpact) / 6);

    const criteria = [
        { name: 'Structure Strength', score: structureStrength },
        { name: 'Character Arcs', score: characterArcs },
        { name: 'Dialogue Realism', score: dialogueRealism },
        { name: 'Pacing', score: pacingScore },
        { name: 'Theme Consistency', score: themeConsistency },
        { name: 'Emotional Impact', score: emotionalImpact },
    ];

    // Strengths / Weaknesses
    const strengths = [], weaknesses = [];
    if (structureStrength >= 8) strengths.push('Three-act structure is well-proportioned with Act 2 carrying appropriate weight.');
    if (characterArcs >= 8) strengths.push('Character arcs are fully traceable — protagonist, antagonist, and supporting roles are all present and active.');
    if (dialogueRealism >= 8) strengths.push('Dialogue has subtext — parenthetical directions reveal what characters mean beneath what they say.');
    if (pacingScore >= 8) strengths.push('Pacing is well-calibrated across the scene deck — the script breathes and compresses appropriately.');
    if (themeConsistency >= 8) strengths.push('Theme is consistently present across scenes without being stated — it works invisibly.');
    if (emotionalImpact >= 8) strengths.push('Emotional beats land — the script gives the audience room to feel rather than just understand.');
    if (!strengths.length) strengths.push('The screenplay has a complete foundation across all six criteria.');

    if (structureStrength < 7) weaknesses.push('Structure needs reinforcement — ensure act transitions are marked by genuine turning points.');
    if (characterArcs < 7) weaknesses.push('Character arcs need strengthening — ensure protagonist\'s flaw operates differently in each act.');
    if (dialogueRealism < 7) weaknesses.push('Dialogue needs more specificity — lines should be unspeakable by any character other than the one speaking.');
    if (pacingScore < 7) weaknesses.push('Pacing variation needed — at least one scene should operate at a radically different tempo.');
    if (themeConsistency < 7) weaknesses.push('Theme needs deeper integration — it should be present in scene goals, not just dialogue.');
    if (emotionalImpact < 7) weaknesses.push('Emotional beats need room — add silence, held shots, and the physical experience of internal states.');
    if (!weaknesses.length) weaknesses.push('Script is strong overall — refinements are polish-level, not structural.');

    // Render
    document.getElementById('rw-testing-empty').style.display = 'none';
    document.getElementById('rw-testing-results').style.display = 'flex';
    document.getElementById('rw-test-meta').textContent = `${totalScripts} scenes · ${StoreBrain.genre}`;

    const circle = document.getElementById('rw-score-circle');
    const circ = 150.8;
    document.getElementById('rw-score-number').textContent = overall;
    let cls = 'poor', vt = 'Needs Major Rewrite', vc = '#e05555';
    if (overall >= 8) { cls = 'excellent'; vt = 'Production Quality'; vc = 'var(--gold)'; }
    else if (overall >= 6) { cls = 'good'; vt = 'Good — Rewrite Targeted'; vc = 'var(--visionary)'; }
    else if (overall >= 4) { cls = 'fair'; vt = 'Fair — Significant Rewrites'; vc = '#e09955'; }
    circle.className = `score-fill ${cls}`;
    const ve = document.getElementById('rw-score-verdict');
    ve.textContent = vt; ve.style.color = vc;
    setTimeout(() => { circle.style.strokeDashoffset = circ - (overall / 10) * circ; }, 50);

    // Delta
    if (_rwPreviousScore !== null) {
        const delta = overall - _rwPreviousScore;
        const badge = document.getElementById('rw-delta-badge');
        badge.style.display = 'flex';
        document.getElementById('rw-delta-text').textContent = delta > 0
            ? `↑ +${delta} improvement from previous analysis`
            : delta === 0 ? '→ No change from previous analysis' : `↓ ${delta} — score decreased`;
        badge.style.borderColor = delta > 0 ? 'rgba(107,191,142,0.3)' : 'rgba(224,85,85,0.3)';
        badge.style.color = delta > 0 ? 'var(--visionary)' : '#e05555';
    }
    _rwPreviousScore = overall;

    const cl = document.getElementById('rw-criteria-list');
    cl.innerHTML = '';
    criteria.forEach(c => {
        const bc = c.score >= 8 ? 'excellent' : c.score >= 6 ? 'good' : c.score >= 4 ? 'fair' : 'poor';
        const d = document.createElement('div');
        d.className = 'criteria-item';
        d.innerHTML = `<div class="criteria-header"><span class="criteria-name">${c.name}</span><span class="criteria-score">${c.score}/10</span></div><div class="criteria-bar"><div class="criteria-fill ${bc}" data-w="${c.score * 10}%"></div></div>`;
        cl.appendChild(d);
    });
    setTimeout(() => cl.querySelectorAll('.criteria-fill').forEach(b => { b.style.width = b.dataset.w; }), 100);

    const sw = document.getElementById('rw-sw-section');
    sw.innerHTML = '';
    const sb = document.createElement('div'); sb.className = 'sw-block';
    sb.innerHTML = `<div class="sw-label strength">Strengths</div>` + strengths.map(t => `<div class="sw-item"><div class="sw-dot s"></div><span>${t}</span></div>`).join('');
    const wb = document.createElement('div'); wb.className = 'sw-block';
    wb.innerHTML = `<div class="sw-label weakness">Weaknesses</div>` + weaknesses.map(t => `<div class="sw-item"><div class="sw-dot w"></div><span>${t}</span></div>`).join('');
    sw.appendChild(sb); sw.appendChild(wb);

    document.getElementById('rw-testing-actions').style.display = 'flex';
    return overall;
}

// ── Issue Generation ─────────────────────────────────────────
function generateIssues() {
    const prot = StoreBrain.characters.find(c => c.role === 'protagonist') || StoreBrain.characters[0] || { name: 'PROTAGONIST' };
    const ant = StoreBrain.characters.find(c => c.role === 'antagonist') || { name: 'ANTAGONIST' };
    const sup = StoreBrain.characters.find(c => c.role === 'supporting') || { name: 'ALLY' };
    const pN = prot.name.toUpperCase(), aN = ant.name.toUpperCase(), sN = sup.name.toUpperCase();
    const pLow = prot.name, aLow = ant.name, sLow = sup.name;
    const theme = StoreBrain.selectedTheme;
    const themeStmt = theme ? theme.statement : '';

    const issues = [
        {
            severity: 'critical', area: 'ACT 2→3 TRANSITION',
            problem: `The "all is lost" moment (Scene 8) and the decision to act currently occupy two separate emotional beats. ${pLow}'s lowest point should contain the decision — the pain becomes the reason to move, not something recovered from.`,
            fix: `Merge the two beats. Rewrite Scene 8's outcome so the decision emerges from inside the lowest moment. The audience should feel transformation happening, not aftermath.`,
            before: `${pN}\n(exhausted)\nI can't do this anymore.\n\n${sN}\nYou have to.\n\nACTION: ${pLow} makes a decision.`,
            after: `${pN}\n(the exhaustion becomes something else)\nI know what this costs now. I didn't before.\nThat's the difference.\n\nACTION: ${pLow} stands. Not recovered —\ntransformed. The lowest point and the\ndecision are the same moment.`,
        },
        {
            severity: 'critical', area: 'THEMATIC SUBVERSION',
            problem: `The theme "${themeStmt}" is confirmed progressively through the script without ever being challenged. This makes the ending feel inevitable rather than earned. The audience needs to believe the theme might be wrong before the climax proves it right.`,
            fix: `At the midpoint (Scene 6), have the antagonist articulate a credible counter-position to the theme. Not evil — convincing. The audience should momentarily believe the antagonist might be right.`,
            before: `${aN}\nYou're wrong about everything.`,
            after: `${aN}\n(measured, almost gentle)\nYou believe "${themeStmt.substring(0, 45)}..."\nI used to believe that too.\nThen I learned what it actually costs.\nAre you sure you can afford it?`,
        },
        {
            severity: 'moderate', area: 'DIALOGUE SPECIFICITY',
            problem: `Several lines in the current script are "good dialogue" but not "this-character-only dialogue." The Psychologist's test: could another character in this story say this exact line? If yes, it's not specific enough. Three scenes need dialogue passes.`,
            fix: `Rewrite lines in Scenes 2, 5, and 8 so each character's speech pattern reflects their specific wound and worldview. The supporting character should speak differently from the protagonist — and that difference should be audible immediately.`,
            before: `${sN}\nYou should be careful.\n\n${pN}\nI know what I'm doing.`,
            after: `${sN}\n(knowing exactly which nerve to touch)\nYou're doing that thing again. The thing\nwhere you decide you're fine and then\neveryone around you pays for it.\n\n${pN}\n(a beat — caught)\nThat's not fair.\n\n${sN}\nIt's not. But it's accurate.`,
        },
        {
            severity: 'moderate', area: 'PACING VARIATION',
            problem: `Scenes 5–7 operate at a similar rhythm — medium pace, medium intensity. Great screenplays vary tempo scene to scene. At least one scene in Act 2 should operate at a radically different speed: either compressed to near-real-time or expanded into stillness.`,
            fix: `Rewrite Scene 5 as a scene of stillness: fewer words, longer beats, the kind of silence that makes an audience lean forward. The emotional truth should be carried by what isn't said.`,
            before: `${sN}\nI'm not going to ask if you're okay.\n\n${pN}\nThen what are you going to ask?`,
            after: `LONG SILENCE. ${sLow} and ${pLow} in the\nsame space. Neither speaks. The silence\nis not comfortable — it is full.\n\n${sN}\n(finally, quietly)\nWhen did you decide to stop telling me\nthe truth?\n\nBEAT. ${pLow} doesn't answer. The answer\nis in their face. Hold on it.`,
        },
        {
            severity: 'polish', area: 'CLOSING IMAGE',
            problem: `The current closing image (Scene ${StoreBrain.scenes.length}) resolves correctly but could be more precisely mirrored against the opening image. The best closings in cinema are visual rhymes — the same frame, different person inside it.`,
            fix: `Ensure the final action line explicitly references the visual composition of Scene 1's opening. Same location, same framing, different emotional register.`,
            before: `ACTION: ${pLow} stands in the space.\nHold on their face. The story is complete.`,
            after: `ACTION: The same angle as Scene 1. The\nsame light. The same objects in frame.\nBut ${pLow} is different now — and the\ndifference is visible in something small:\na gesture, an expression, a door that was\nclosed and is now open.\n\nHold. Everything is there.\n\nFADE TO BLACK.`,
        },
    ];

    window._rwIssues = issues;
    window._rwSelected = new Set();
    renderIssues(issues);
}

function renderIssues(issues) {
    const list = document.getElementById('rw-issues-list');
    list.innerHTML = '';

    issues.forEach((iss, i) => {
        const card = document.createElement('div');
        card.className = `rw-issue-card ${iss.severity}`;
        card.id = `rw-issue-${i}`;
        card.style.animationDelay = `${i * 0.12}s`;

        card.innerHTML = `
      <div class="rw-issue-header">
        <div class="rw-issue-severity ${iss.severity}">${iss.severity}</div>
        <div class="rw-issue-area">${iss.area}</div>
      </div>
      <div class="rw-issue-body">
        <div class="rw-issue-problem">${iss.problem}</div>
        <div class="rw-issue-fix-label">Suggested Fix</div>
        <div class="rw-issue-fix">${iss.fix}</div>
        <div class="rw-example-block">
          <div class="rw-example-label before">Before</div>
          <div class="rw-example-text">${iss.before.replace(/\n/g, '<br>')}</div>
        </div>
        <div class="rw-example-block">
          <div class="rw-example-label after">After</div>
          <div class="rw-example-text">${iss.after.replace(/\n/g, '<br>')}</div>
        </div>
      </div>
      <div class="rw-select-area">
        <button class="rw-select-btn" onclick="toggleRewrite(${i})">Select This Rewrite</button>
      </div>`;
        list.appendChild(card);
    });
}

function toggleRewrite(idx) {
    if (window._rwSelected.has(idx)) window._rwSelected.delete(idx);
    else window._rwSelected.add(idx);
    document.getElementById(`rw-issue-${idx}`).classList.toggle('selected', window._rwSelected.has(idx));
    document.getElementById('rw-status-text').textContent = `${window._rwSelected.size} rewrite(s) selected.`;
}

function applySelectedRewrites() {
    const count = window._rwSelected.size;
    if (count === 0) {
        document.getElementById('rw-status-text').textContent = 'Select at least one rewrite to apply.';
        return;
    }

    document.getElementById('rw-status-text').textContent = `${count} rewrite(s) applied — re-analyzing…`;
    document.getElementById('rw-testing-actions').style.display = 'none';

    // Simulate improvement: re-run analysis (scores improve based on selection)
    setTimeout(() => {
        runFullScriptAnalysis();
        document.getElementById('rw-testing-actions').style.display = 'none';
        document.getElementById('rw-final-actions').style.display = 'flex';
        document.getElementById('rw-status-text').textContent = `Re-analysis complete — ${count} rewrite(s) applied. Ready to finalize.`;
    }, 1200);
}

function finalizeScript() {
    const scoreNum = parseInt(document.getElementById('rw-score-number').textContent) || 0;
    StoreBrain.lockRewrite(scoreNum);
    renderStorySummary();
    syncBrainUI();
    document.getElementById('rw-status-text').textContent = 'Script finalized! CineOS pipeline complete.';
    document.getElementById('rw-final-actions').innerHTML =
        `<button class="proceed-btn" onclick="showFinalSummary()">View Final Summary ✓</button>`;
}

function showFinalSummary() {
    const brain = StoreBrain;
    let summary = `🎬 CineOS — FINAL STORY BRAIN REPORT\n\n`;
    summary += `Project: ${brain.projectTitle}\n`;
    summary += `Type: ${brain.projectType === 'short' ? 'Short Film' : 'Feature Film'}\n`;
    summary += `Genre: ${brain.genre}\n\n`;
    summary += `IDEA: ${brain.selectedIdea ? brain.selectedIdea.title : '—'}\n`;
    summary += `LOGLINE: ${brain.selectedLogline ? brain.selectedLogline.text.substring(0, 80) + '…' : '—'}\n`;
    summary += `CHARACTERS: ${brain.characters.map(c => `${c.name} (${c.role})`).join(', ')}\n`;
    summary += `THEME: ${brain.selectedTheme ? brain.selectedTheme.statement : '—'}\n`;
    summary += `WORLD: ${brain.selectedWorld ? brain.selectedWorld.title : '—'}\n`;
    summary += `STRUCTURE: ${brain.selectedStructure ? brain.selectedStructure.title : '—'}\n`;
    summary += `TREATMENT: ${brain.selectedTreatment ? brain.selectedTreatment.title : '—'}\n`;
    summary += `SCENES: ${brain.scenes.length} approved\n`;
    summary += `SCRIPT: ${Object.keys(brain.scriptScenes).length} scenes scripted\n`;
    summary += `FINAL SCORE: ${brain.rewriteScore}/10\n\n`;
    summary += `Total decisions: ${brain.decisions.length}\n\n`;
    summary += `✓ CineOS pipeline complete. Your story is production-ready.`;
    alert(summary);
}

// ── renderStorySummary: Rewrite Extension ─────────────────────
const _origRenderSummaryRw = renderStorySummary;
function renderStorySummary() {
    _origRenderSummaryRw();
    if (!StoreBrain.rewriteApplied) return;
    const filled = document.getElementById('summary-filled');
    if (!filled) return;
    let row = document.getElementById('summary-rewrite-row');
    if (!row) {
        row = document.createElement('div');
        row.id = 'summary-rewrite-row'; row.className = 'summary-row';
        row.innerHTML = `<div class="summary-label">FINAL</div><div class="summary-rewrite-status" id="summary-rewrite-val"></div>`;
        const dec = document.getElementById('summary-decisions');
        if (dec) filled.insertBefore(row, dec); else filled.appendChild(row);
    }
    document.getElementById('summary-rewrite-val').innerHTML =
        `Script finalized · Score: <strong>${StoreBrain.rewriteScore}/10</strong>`;
}

// Enter key wiring
document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('rw-prompt');
    if (el) el.addEventListener('keydown', e => { if (e.key === 'Enter') startDeepAnalysis(); });
});

// ═══════════════════════════════════════════════════════════════
// STEP 10 — EXPORT + STORY BIBLE ENGINE
// ═══════════════════════════════════════════════════════════════

// ── Navigation ────────────────────────────────────────────────
function goToExportStage() {
    const idea = StoreBrain.selectedIdea;
    document.getElementById('ex-project-name').textContent = StoreBrain.projectTitle;
    document.getElementById('ex-badge').textContent =
        `${StoreBrain.projectType === 'short' ? 'Short Film' : 'Feature'} · ${StoreBrain.genre}`;
    document.getElementById('ex-brain-text').textContent = `Brain — "${idea ? idea.title : ''}"`;
    document.getElementById('ex-document').innerHTML =
        `<div class="options-empty"><div class="empty-icon" style="font-size:2rem">◈</div><p style="font-size:0.88rem">CineOS Pipeline Complete</p><p style="font-size:0.76rem;color:var(--text-dim)">Select an export option from the left panel<br/>to generate your production package.</p></div>`;
    document.getElementById('ex-copy-btn').style.display = 'none';
    buildPipelineStages();
    showScreen('screen-export');
    document.getElementById('ex-status-text').textContent = 'Pipeline complete — choose an export.';
}

function goToRewriteStageFromExport() { showScreen('screen-rewrite'); }

// Wire from finalize
function showFinalSummary() { goToExportStage(); }

// ── Pipeline Stages Sidebar ──────────────────────────────────
function buildPipelineStages() {
    const stages = [
        { name: 'Idea', done: !!StoreBrain.selectedIdea },
        { name: 'Logline', done: !!StoreBrain.selectedLogline },
        { name: 'Characters', done: StoreBrain.characters.length > 0 },
        { name: 'Theme', done: StoreBrain.hasTheme() },
        { name: 'World', done: StoreBrain.hasWorld() },
        { name: 'Structure', done: StoreBrain.hasStructure() },
        { name: 'Treatment', done: StoreBrain.hasTreatment() },
        { name: 'Scene Cards', done: StoreBrain.hasScenes() },
        { name: 'Script', done: Object.keys(StoreBrain.scriptScenes).length > 0 },
        { name: 'Rewrite + Analysis', done: StoreBrain.rewriteApplied },
    ];
    const container = document.getElementById('ex-pipeline-stages');
    container.innerHTML = '<div class="ex-control-label" style="margin-bottom:8px">PIPELINE STAGES</div>';
    stages.forEach(s => {
        const item = document.createElement('div');
        item.className = 'ex-stage-item';
        item.innerHTML = `<div class="ex-stage-dot" style="background:${s.done ? 'var(--visionary)' : 'var(--border)'}"></div>
      <div class="ex-stage-name">${s.name}</div>
      <div class="ex-stage-check">${s.done ? '✓' : '—'}</div>`;
        container.appendChild(item);
    });
}

// ── Story Bible Generator ────────────────────────────────────
function generateStoryBible() {
    document.querySelectorAll('.ex-action-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('ex-bible-btn').classList.add('active');
    document.getElementById('ex-doc-title').textContent = 'Story Bible';
    document.getElementById('ex-copy-btn').style.display = 'inline';
    document.getElementById('ex-status-text').textContent = 'Story Bible generated.';

    const brain = StoreBrain;
    const doc = document.getElementById('ex-document');
    let html = '<div class="ex-bible">';

    // Title page
    html += `<div class="ex-bible-title">${brain.projectTitle}</div>`;
    html += `<div class="ex-bible-subtitle">Story Bible</div>`;
    html += `<div class="ex-bible-meta">${brain.projectType === 'short' ? 'Short Film' : 'Feature Film'} · ${brain.genre}<br/>Generated by CineOS</div>`;

    // 1. Logline
    if (brain.selectedLogline) {
        html += `<div class="ex-bible-section"><div class="ex-section-title">Logline</div>`;
        html += `<div class="ex-section-content"><p><em>${brain.selectedLogline.text}</em></p></div></div>`;
    }

    // 2. Theme
    if (brain.hasTheme()) {
        html += `<div class="ex-bible-section"><div class="ex-section-title">Theme</div>`;
        html += `<div class="ex-section-content"><p><strong>${brain.selectedTheme.statement}</strong></p></div></div>`;
    }

    // 3. World
    if (brain.hasWorld()) {
        const w = brain.selectedWorld;
        html += `<div class="ex-bible-section"><div class="ex-section-title">World</div>`;
        html += `<div class="ex-section-content">`;
        html += `<p><strong>${w.title}</strong></p>`;
        if (w.setting) html += `<p><strong>Setting:</strong> ${w.setting}</p>`;
        if (w.rules) html += `<p><strong>Rules:</strong> ${w.rules}</p>`;
        if (w.tone) html += `<p><strong>Tone:</strong> ${w.tone}</p>`;
        if (w.atmosphere) html += `<p><strong>Atmosphere:</strong> ${w.atmosphere}</p>`;
        html += `</div></div>`;
    }

    // 4. Characters
    if (brain.characters.length > 0) {
        html += `<div class="ex-bible-section"><div class="ex-section-title">Characters</div>`;
        brain.characters.forEach(c => {
            html += `<div class="ex-char-card">`;
            html += `<div class="ex-char-name">${c.name}</div>`;
            html += `<div class="ex-char-role">${c.role}</div>`;
            if (c.externalGoal) html += `<div class="ex-char-field"><span>Goal: </span>${c.externalGoal}</div>`;
            if (c.internalConflict) html += `<div class="ex-char-field"><span>Internal Conflict: </span>${c.internalConflict}</div>`;
            if (c.flaw) html += `<div class="ex-char-field"><span>Flaw: </span>${c.flaw}</div>`;
            if (c.arc) html += `<div class="ex-char-field"><span>Arc: </span>${c.arc}</div>`;
            html += `</div>`;
        });
        html += `</div>`;
    }

    // 5. Structure
    if (brain.hasStructure()) {
        const st = brain.selectedStructure;
        html += `<div class="ex-bible-section"><div class="ex-section-title">Structure — ${st.title}</div>`;
        html += `<div class="ex-section-content"><p><strong>Approach:</strong> ${st.approach || ''}</p></div>`;
        if (st.acts) {
            st.acts.forEach(act => {
                const actCls = act.label.includes('1') ? 'act1' : act.label.includes('2') ? 'act2' : 'act3';
                html += `<div class="ex-act-block"><div class="ex-act-title ${actCls}">${act.label}</div>`;
                html += `<div class="ex-act-content">`;
                if (act.setup) html += `<p><strong>Setup:</strong> ${act.setup}</p>`;
                if (act.incitingIncident) html += `<p><strong>Inciting Incident:</strong> ${act.incitingIncident}</p>`;
                if (act.firstPlotPoint) html += `<p><strong>First Plot Point:</strong> ${act.firstPlotPoint}</p>`;
                if (act.risingConflict) html += `<p><strong>Rising Conflict:</strong> ${act.risingConflict}</p>`;
                if (act.midpoint) html += `<p><strong>Midpoint:</strong> ${act.midpoint}</p>`;
                if (act.complications) html += `<p><strong>Complications:</strong> ${act.complications}</p>`;
                if (act.climax) html += `<p><strong>Climax:</strong> ${act.climax}</p>`;
                if (act.resolution) html += `<p><strong>Resolution:</strong> ${act.resolution}</p>`;
                html += `</div></div>`;
            });
        }
        // Beat sheet
        if (st.beats && st.beats.length > 0) {
            html += `<div style="margin-top:10px"><div class="ex-section-title" style="border-bottom-color:rgba(186,112,201,0.2);color:rgba(186,112,201,0.9)">Beat Sheet</div>`;
            st.beats.forEach(b => {
                html += `<div class="ex-section-content"><p><strong>${b.label}:</strong> ${b.text}</p></div>`;
            });
            html += `</div>`;
        }
        html += `</div>`;
    }

    // 6. Treatment
    if (brain.hasTreatment()) {
        const tr = brain.selectedTreatment;
        html += `<div class="ex-bible-section"><div class="ex-section-title">Treatment — ${tr.title} (${tr.voice})</div>`;
        html += `<div class="ex-section-content">`;
        html += `<div class="ex-act-block"><div class="ex-act-title act1">Beginning</div><div class="ex-act-content"><p>${tr.beginning.replace(/\n\n/g, '</p><p>')}</p></div></div>`;
        html += `<div class="ex-act-block"><div class="ex-act-title act2">Middle</div><div class="ex-act-content"><p>${tr.middle.replace(/\n\n/g, '</p><p>')}</p></div></div>`;
        html += `<div class="ex-act-block"><div class="ex-act-title act3">End</div><div class="ex-act-content"><p>${tr.end.replace(/\n\n/g, '</p><p>')}</p></div></div>`;
        html += `</div></div>`;
    }

    // 7. Scene List
    if (brain.hasScenes()) {
        html += `<div class="ex-bible-section"><div class="ex-section-title">Scene List (${brain.scenes.length} Scenes)</div>`;
        brain.scenes.forEach(s => {
            const intExt = s.location.toLowerCase().match(/street|park|garden|rooftop|dock|porch|driveway|exterior/) ? 'EXT' : 'INT';
            html += `<div class="ex-scene-row">`;
            html += `<div class="ex-scene-num-pill">${s.num}</div>`;
            html += `<div class="ex-scene-info">`;
            html += `<div class="ex-scene-heading-sm">${intExt}. ${s.location.toUpperCase()} — ${s.time.toUpperCase()}</div>`;
            html += `<div class="ex-scene-goal-sm">${s.goal}</div>`;
            html += `</div></div>`;
        });
        html += `</div>`;
    }

    // Footer
    html += `<div style="text-align:center;padding:20px 0;border-top:1px solid var(--border);margin-top:16px;">`;
    html += `<div style="font-size:0.7rem;color:var(--text-dim);letter-spacing:0.2em;text-transform:uppercase">Generated by CineOS · Cinematic Story Operating System</div>`;
    html += `</div>`;

    html += '</div>';
    doc.innerHTML = html;
    window._exportText = doc.innerText;
}

// ── Full Screenplay Generator ────────────────────────────────
function generateFullScreenplay() {
    document.querySelectorAll('.ex-action-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('ex-script-btn').classList.add('active');
    document.getElementById('ex-doc-title').textContent = 'Full Screenplay';
    document.getElementById('ex-copy-btn').style.display = 'inline';
    document.getElementById('ex-status-text').textContent = 'Full screenplay generated.';

    const brain = StoreBrain;
    const doc = document.getElementById('ex-document');
    let html = '<div class="ex-screenplay-full">';

    // Title page
    html += `<div class="ex-sp-title-page">`;
    html += `<div class="ex-sp-title">${brain.projectTitle}</div>`;
    html += `<div class="ex-sp-by">Written by</div>`;
    html += `<div class="ex-sp-by" style="font-weight:600;color:var(--text)">[Author Name]</div>`;
    html += `<div class="ex-sp-meta" style="margin-top:12px">${brain.projectType === 'short' ? 'Short Film' : 'Feature Film'} · ${brain.genre}</div>`;
    html += `<div class="ex-sp-meta">Generated by CineOS</div>`;
    html += `</div>`;

    // Render each scripted scene
    const scenes = brain.scenes;
    scenes.forEach((s, i) => {
        const script = brain.scriptScenes[i];
        if (!script) return;

        html += `<div class="ex-sp-scene-break"></div>`;

        // Scene heading
        html += `<div class="sw-scene-heading">${script.heading}</div>`;

        // Scene elements
        if (script.elements) {
            script.elements.forEach(el => {
                if (el.type === 'action') {
                    html += `<div class="sw-action">${el.text}</div>`;
                } else if (el.type === 'dialogue') {
                    html += `<div class="sw-dialogue-block">`;
                    html += `<div class="sw-char-name">${el.char}</div>`;
                    if (el.parenthetical) html += `<div class="sw-parenthetical">(${el.parenthetical})</div>`;
                    html += `<div class="sw-dialogue">${el.line}</div>`;
                    html += `</div>`;
                } else if (el.type === 'transition') {
                    html += `<div class="sw-transition">${el.text}</div>`;
                }
            });
        }
    });

    // If no scripts stored, show message
    if (Object.keys(brain.scriptScenes).length === 0) {
        html += `<div style="text-align:center;padding:40px;color:var(--text-dim)">No scenes have been scripted yet. Complete the Script Writing stage first.</div>`;
    }

    // End card
    html += `<div style="text-align:center;padding:30px 0;margin-top:20px;border-top:1px solid var(--border)">`;
    html += `<div style="font-family:'Courier New',monospace;font-size:0.9rem;font-weight:700;color:var(--text);letter-spacing:0.1em">THE END</div>`;
    html += `<div style="font-size:0.65rem;color:var(--text-dim);margin-top:8px;letter-spacing:0.2em;text-transform:uppercase">CineOS · Cinematic Story Operating System</div>`;
    html += `</div>`;

    html += '</div>';
    doc.innerHTML = html;
    window._exportText = doc.innerText;
}

// ── Pipeline Summary ─────────────────────────────────────────
function showPipelineSummary() {
    document.querySelectorAll('.ex-action-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('ex-summary-btn').classList.add('active');
    document.getElementById('ex-doc-title').textContent = 'Pipeline Summary';
    document.getElementById('ex-copy-btn').style.display = 'inline';
    document.getElementById('ex-status-text').textContent = 'Pipeline summary generated.';

    const brain = StoreBrain;
    const doc = document.getElementById('ex-document');
    let html = '<div class="ex-bible">';

    html += `<div class="ex-bible-title">${brain.projectTitle}</div>`;
    html += `<div class="ex-bible-subtitle">Pipeline Summary</div>`;
    html += `<div class="ex-bible-meta">${brain.decisions.length} decisions recorded across 10 stages</div>`;

    // Summary of each stage
    const stageData = [
        { name: 'Idea', data: brain.selectedIdea ? brain.selectedIdea.title : '—' },
        { name: 'Logline', data: brain.selectedLogline ? brain.selectedLogline.text : '—' },
        { name: 'Characters', data: brain.characters.length > 0 ? brain.characters.map(c => `${c.name} (${c.role})`).join(', ') : '—' },
        { name: 'Theme', data: brain.hasTheme() ? brain.selectedTheme.statement : '—' },
        { name: 'World', data: brain.hasWorld() ? `${brain.selectedWorld.title} — ${brain.selectedWorld.setting || ''}` : '—' },
        { name: 'Structure', data: brain.hasStructure() ? `${brain.selectedStructure.title} · ${brain.selectedStructure.approach || ''}` : '—' },
        { name: 'Treatment', data: brain.hasTreatment() ? `${brain.selectedTreatment.title} · ${brain.selectedTreatment.voice}` : '—' },
        { name: 'Scene Cards', data: brain.hasScenes() ? `${brain.scenes.length} scenes approved` : '—' },
        { name: 'Script', data: Object.keys(brain.scriptScenes).length > 0 ? `${Object.keys(brain.scriptScenes).filter(k => brain.scriptScenes[k].approved).length} scenes scripted` : '—' },
        { name: 'Final Score', data: brain.rewriteApplied ? `${brain.rewriteScore}/10` : '—' },
    ];

    stageData.forEach((s, i) => {
        html += `<div class="ex-bible-section">`;
        html += `<div class="ex-section-title">Stage ${i + 1} · ${s.name}</div>`;
        html += `<div class="ex-section-content"><p>${s.data}</p></div>`;
        html += `</div>`;
    });

    // Decision log
    html += `<div class="ex-bible-section"><div class="ex-section-title">Decision Log (${brain.decisions.length} Total)</div>`;
    html += `<div class="ex-section-content">`;
    brain.decisions.forEach((d, i) => {
        html += `<p style="font-size:0.7rem;color:var(--text-dim)"><strong style="color:var(--gold)">#${i + 1}</strong> ${d.type} — ${JSON.stringify(d.data).substring(0, 80)}</p>`;
    });
    html += `</div></div>`;

    html += `<div style="text-align:center;padding:20px 0;border-top:1px solid var(--border);margin-top:16px;">`;
    html += `<div style="font-size:0.7rem;color:var(--text-dim);letter-spacing:0.2em;text-transform:uppercase">CineOS · Pipeline Complete</div>`;
    html += `</div>`;

    html += '</div>';
    doc.innerHTML = html;
    window._exportText = doc.innerText;
}

// ── Copy to Clipboard ────────────────────────────────────────
function copyExportToClipboard() {
    const text = window._exportText || document.getElementById('ex-document').innerText;
    navigator.clipboard.writeText(text).then(() => {
        const btn = document.getElementById('ex-copy-btn');
        btn.textContent = '✓ Copied!';
        btn.style.color = 'var(--visionary)';
        btn.style.borderColor = 'rgba(107,191,142,0.4)';
        setTimeout(() => {
            btn.textContent = 'Copy to Clipboard';
            btn.style.color = '';
            btn.style.borderColor = '';
        }, 2000);
        document.getElementById('ex-status-text').textContent = 'Copied to clipboard!';
    }).catch(() => {
        document.getElementById('ex-status-text').textContent = 'Copy failed — use Ctrl+A to select manually.';
    });
}

// Enter key wiring
document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('rw-prompt');
    if (el) el.addEventListener('keydown', e => { if (e.key === 'Enter') startDeepAnalysis(); });
});
