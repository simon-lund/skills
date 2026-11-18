# Stages: five decks and the form each took

Worked examples from one portfolio (November 2026). Read this when choosing a stage. Each entry
names the topic, where its form came from (the four sources in SKILL.md, step 3), what carried it,
and what went wrong on the way.

## A room finder for a university: the deck is a map

- **Source of the form:** what the product shows.
- **The stage:** a live map behind every slide. The camera has one stop per slide: the city for
  the title, one building for the problem, one floor for the product.
- **What carried it:** the map is the product's own data (its buildings, one real floor plan), so
  nothing on it is decoration.
- **What went wrong:** the title sat across the main building and was hard to read; it moved
  beside the outline. A state class named `hidden` collided with the CSS framework's utility of
  the same name and took the stage out of the layout on one slide: name states for what they mean
  in this deck (`off`), not with a word the framework owns.
- **Fallback:** where there is no WebGL, one still per stop, taken at twice the size with map to
  spare around the framed part, so the still can be fitted to any window shape.

## A command-line tool that generates API clients: the deck is driven like the tool

- **Source of the form:** what the product shows.
- **The stage:** a bar that "calls" each slide by a path, with a completion list, the way the
  generated client completes its calls. The project's logo is the key that moves on.
- **What carried it:** every terminal on a slide is a recording of the real tool on a public
  example, imported as text. The colours are sampled from the logo.
- **What went wrong:** nothing was retyped, which is the point: a retyped terminal drifts from what
  the tool prints, and a reader who runs the tool notices.

## A data model built on a standard: the deck is a blueprint

- **Source of the form:** the owner's own word: the standard is used as "a blueprint for our own
  data structure".
- **The stage:** a drawing sheet: grid, border, drafting type. Each slide's picture is a drawing:
  one thing kept three ways (the problem), the standard's parts traced down into the product's
  records (the decision), the plan (the model), a gate with two ways out (the check).
- **What carried it:** the product is under NDA and can't be shown or named, so every picture had
  to be drawn anyway. The form turned that limit into the look.
- **What went wrong:** a bracket with "the same thing" beside two not-equal signs confused the
  reader; it became one thing fanning out into three forms. A slide about an automatic check was
  not understood until its picture was a gate. The last slide's title was about the author ("My
  call") and became a claim about the result.

## A project with a public brand: the deck speaks in the brand

- **Source of the form:** the brand's own material.
- **The stage:** the project's colours and typeface, taken from its website's tokens, and a motif
  from what the product does (rings spreading from a tap).
- **What carried it:** the project's own pictures: screens from its talks, the first page of its
  paper.
- **What went wrong:** two versions were built. One copied the project's existing slide style and
  one was a modern cut in the same colours; the modern cut stayed. A graphic of two columns of
  labelled boxes was rejected twice; what replaced it pictured the headline: lanes that cross a
  border and one that stops there.

## An assistant with a character: the deck is built as the app

- **Source of the form:** what the product shows.
- **The stage:** the app's own frame: its band, its bar, and the character as the centre key that
  moves to the next slide.
- **What carried it:** every screen is rendered from the design's own page, and one slide holds
  the working prototype: the one thing in the deck a reader can operate.

## Building a stage in an HTML deck

- The stage is one element behind the slides, fixed to the window, and it is told the current
  slide (its number or its name), nothing else. Slides stay ordinary slides.
- A deck with a stage cross-fades its slides; a slide that slides sideways over a moving stage
  reads as two motions fighting.
- A slide where the stage is the picture keeps its text in a column beside it, and on a phone the
  stage takes a band at the top with the text below.
- A slide that carries a lot of text dims the stage.
- The stage's data and pictures belong to the deck's folder like its slides, so the deck moves,
  builds and is access-controlled as one thing.
