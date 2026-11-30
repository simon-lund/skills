---
name: make-a-deck
description: "Makes a slide deck that takes the form of its topic instead of a template: a map product is told on a map, a command-line tool is driven like a prompt, a brand speaks in its own colours and type. Covers the reader and the story (spine, title ladder), the stage (one layer behind all slides, modelled on the topic), the slides (one focal point, a picture that shows the headline) and the checks (cold read, squint, widths, sources). Use when the user asks for a deck, slides, a presentation, a pitch or a portfolio piece about a project, or says a deck looks generic, uniform or like a template."
license: MIT
---

# Make a deck: the deck takes the form of its topic

Origin (2026-11-11, a portfolio of eight project decks): every deck used the same layout kit,
every slide passed its checks, and the set looked like one template filled in eight times. The
author's verdict: "I wanted something like Prezi, individual decks that look good." The decks
were rebuilt so that each one looks like what it is about: the room finder became a map the camera
flies across, the command-line tool a prompt that calls its slides, the data model a blueprint.

A template answers "where does the text go". This skill answers "what does this topic look like
when it is at work", and builds the deck out of that.

Work in this order. A later step never repairs an earlier one: a good stage does not save a story
with no turn. Write each answer down.

## 1. The reader and the proof

- **Name the reader:** one person, their role, what they decide after reading (a hiring manager
  for one role, an investor, a team that has to adopt the thing).
- **Write what the deck proves to them,** in one sentence. Every slide serves that sentence or goes.
- **Collect the sources before writing:** the project's own README, papers, site, numbers, pictures.
  Copy comes from them. Never invent a number, and never round a result up into a better one.

## 2. The story, in titles only

For a deck about a project, the spine is:

1. **Cover:** the title, the project's own one-line description word for word, the link. For a
   job, the role and the stack instead of the link.
2. **Problem:** who, doing what, and one piece of evidence.
3. **Decision:** the one call that was made and what it cost. The hardest part lives here.
4. **Product:** one or two slides. The real thing: screens, a recording, the live product.
5. **Proof:** where it stands, in plain words, and which part was the author's.
6. **Craft:** at most one slide on how it was built.

This replaces the launch-deck order (problem, solution, benefit, design, build, run it), which
reports and never pulls.

Write the titles alone, in order, before any slide exists. This is the title ladder:

- Read alone, the titles tell the whole story.
- There is a stake by slide 2: what is lost if nothing changes.
- There is one turn: a place where the expected answer breaks.
- Each slide's title or last line raises what the next slide answers.

A title is a claim. It informs or it hooks; hooks sit only at the turn. Prefer the positive form of
a claim ("every new feature starts from one model") to the negative ("the team stopped
reinventing"). The last slide is about the thing, not the author.

## 3. The stage: the form of the topic

One layer sits behind all slides and knows which slide shows. The slides are stops on it. Find
the form in this order, and take the first that is there:

1. **The owner's own word for the idea.** If they say the standard is "a blueprint for our data
   model", the deck is a blueprint: a grid, a sheet border, drafting type, every picture a drawing.
2. **What the product shows.** A map product is told on its map, and the camera moves to a new
   stop per slide. A command-line tool is driven like its prompt: a bar "calls" each slide, with
   the tool's own completion list. An app with a character is built as the app, with the character
   as the key that moves on.
3. **The brand's own material.** Its colours and type, taken from its tokens, and its marks. Use
   the brand, not its old slide template: the brand, but modern.
4. **The real artefacts.** Screens of the current build, recordings, the paper's first page.

`references/stages.md` has the worked examples: the topic, the form it took, what carried it, and
what went wrong on the way.

What a stage has to hold to:

- **Text is read beside the picture, never over it.** A title set across the building it names is
  hard to read; set it next to the outline.
- **The stage moves only when the slide changes,** and the move means something: where you were,
  where you are now.
- **At most one thing in the deck a reader can operate.** A deck is read, not used.
- **It has a fallback.** Where the browser can't draw it (no WebGL, reduced motion), a still
  picture per stop that fades to the next.
- **The same spine and the same checks hold for every deck.** Only the look changes per topic:
  colours, type, the stage, the style of the pictures.

## 4. The slides

- **One focal point.** Never a second piece of display-size type beside the title. A number that
  supports the title is a quiet line under the copy, with its source in the sentence. A number
  that is the point gets a slide of its own.
- **Short copy:** at most three bullets. The small label above a title has no article ("Problem",
  not "The problem").
- **The picture shows the headline.** Find the relation in the headline (something crosses and
  something stops, a new thing joins a family, one thing is kept three ways) and draw that, with
  one focal point and about four quiet labels. Test: cover the copy, and the picture still reads.
  Two columns of labelled boxes are the paragraph again; never draw them.
- **No footnote lines.** No small line of sources, document types or credits under the copy. A fact
  that matters goes into the sentence or the picture's label. Provenance goes into the sources
  file. A short caption directly under a picture is fine.
- **Real artefacts over drawn stand-ins.** Take screens from the current build, never from an
  older design: retake them. Terminal output is recorded and imported as text, never retyped. A
  picture of a design prototype says that it is one.
- **Draw only where showing is not allowed** (a product under NDA, photos whose rights are
  unknown), and then label only what is sourced.
- **Text on one side, the showcase on the other,** about half each; on a phone they stack.

## 5. The facts

- Every claim is checked against the project as it is now: the current code, the licence, the
  status in the project's own words.
- One run throughout: numbers on different slides come from the same measurement, so they agree.
- Keep a sources file beside the deck: for every picture and number, where it came from, the date,
  the commit. That file is where provenance lives, so the slides can stay clean.

## 6. The checks, before anyone sees it

1. **Cold read.** Give a fresh reader (a subagent with no context) only the titles, then only
   contact sheets of the slides. Ask what the deck proves and where they got lost.
2. **Squint.** On every slide, blur your eyes: one thing stands out. If two do, one is wrong.
3. **Widths.** Phone (375), tablet (768), desktop (1440), and the range just above the point where
   two columns stack (for a breakpoint at 860: 861, 918, 1024, 1180). That range is where a column
   is narrowest and the faults live. On every slide: nothing reaches past the window, nothing in
   the copy reaches into the showcase, no desktop slide scrolls. Measure the overlap; the page's
   scroll width alone does not see it.
4. **Both themes,** if the deck has two.
5. **A staged deck is photographed only once the stage is at rest.**

Send a first look early: the cover and one inner slide, in both themes. Then continue. A look that
is wrong is cheaper to hear about after two slides than after twenty.

## How to report

1. What the deck proves, and to whom, in one sentence.
2. The title ladder, with the turn marked.
3. The form the stage took, and which of the four sources it came from.
4. What is not verified, and what only the user can decide: a claim, a number, a picture's rights,
   what may be shown at all.
