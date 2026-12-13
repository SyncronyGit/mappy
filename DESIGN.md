---
name: Mapsy
description: A monochrome atlas for practising Indian geography and history.
colors:
  ink: '#151515'
  paper: '#fff'
  muted: '#616161'
  subtle: '#f4f4f4'
  rule: '#e5e5e5'
  edge: '#d6d6d6'
  field: '#858585'
  hover: '#333'
  canvas: '#f8f8f8'
  dot: '#dadada'
  land: '#fff'
  coast: '#ddd'
  border: '#828282'
  marked: '#505050'
  compass: '#a3a3a3'
  mist: 'rgb(0 0 0 / 38%)'
typography:
  heading:
    fontFamily: Geist, "Helvetica Neue", system-ui, sans-serif
    fontSize: 2.25rem
    fontWeight: 600
    lineHeight: 1.16
    letterSpacing: -0.04em
  prompt:
    fontFamily: Geist, "Helvetica Neue", system-ui, sans-serif
    fontSize: 1.875rem
    fontWeight: 600
    lineHeight: 1.16
    letterSpacing: -0.04em
  title:
    fontFamily: Geist, "Helvetica Neue", system-ui, sans-serif
    fontSize: 1.5rem
    fontWeight: 600
    lineHeight: 1.16
    letterSpacing: -0.032em
  body:
    fontFamily: Geist, "Helvetica Neue", system-ui, sans-serif
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.012em
  chapter:
    fontFamily: Geist, "Helvetica Neue", system-ui, sans-serif
    fontSize: 1rem
    fontWeight: 570
    lineHeight: 1.3
    letterSpacing: -0.018em
  button:
    fontFamily: Geist, "Helvetica Neue", system-ui, sans-serif
    fontSize: 0.875rem
    fontWeight: 530
    lineHeight: 1.35
  detail:
    fontFamily: Geist, "Helvetica Neue", system-ui, sans-serif
    fontSize: 0.8125rem
    fontWeight: 420
    lineHeight: 1.45
  primary:
    fontFamily: Geist, "Helvetica Neue", system-ui, sans-serif
    fontSize: 0.9375rem
    fontWeight: 530
    lineHeight: 1.35
  state:
    fontFamily: Geist, "Helvetica Neue", system-ui, sans-serif
    fontSize: 9px
    fontWeight: 550
  compass:
    fontFamily: Geist, "Helvetica Neue", system-ui, sans-serif
    fontSize: 0.75rem
    fontWeight: 650
  feedback:
    fontFamily: Geist, "Helvetica Neue", system-ui, sans-serif
    fontSize: 1.25rem
    fontWeight: 600
    lineHeight: 1.16
    letterSpacing: -0.032em
  score:
    fontFamily: Geist, "Helvetica Neue", system-ui, sans-serif
    fontSize: 3.75rem
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.04em
  score-total:
    fontFamily: Geist, "Helvetica Neue", system-ui, sans-serif
    fontSize: 2rem
    fontWeight: 600
    lineHeight: 1.2
  brand-stacked:
    fontFamily: Geist, "Helvetica Neue", system-ui, sans-serif
    fontSize: 1.3125rem
    fontWeight: 660
    lineHeight: 1.16
    letterSpacing: -0.04em
  brand-small:
    fontFamily: Geist, "Helvetica Neue", system-ui, sans-serif
    fontSize: 1.125rem
    fontWeight: 660
    lineHeight: 1.16
    letterSpacing: -0.04em
rounded:
  progress: 4px
  field: 8px
  segments: 10px
  popover: 12px
  dialog: 16px
  switch: 30px
  pin: '50%'
spacing:
  icon: 8px
  tools: 10px
  section: 24px
  panel: 36px
components:
  button-primary:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper}'
    typography: '{typography.primary}'
    rounded: '{rounded.field}'
    padding: 9px 16px
  button-primary-hover:
    backgroundColor: '{colors.hover}'
  button-primary-disabled:
    backgroundColor: '{colors.subtle}'
    textColor: '{colors.muted}'
  button-secondary:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    typography: '{typography.button}'
    rounded: '{rounded.field}'
    padding: 9px 16px
  button-quiet:
    textColor: '{colors.ink}'
    typography: '{typography.button}'
    rounded: '{rounded.field}'
    padding: 9px 16px
  input:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    typography: '{typography.body}'
    rounded: '{rounded.field}'
    padding: 11px 14px
  subject:
    textColor: '{colors.muted}'
    padding: 9px 2px
  subject-selected:
    textColor: '{colors.ink}'
  segments:
    backgroundColor: '{colors.subtle}'
    rounded: '{rounded.segments}'
    padding: 3px
  chapter:
    textColor: '{colors.ink}'
    padding: 14px 0
  place:
    width: 44px
    height: 44px
    rounded: '{rounded.pin}'
    padding: '0'
  zoom:
    backgroundColor: '{colors.paper}'
    rounded: '{rounded.field}'
  dialog:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    rounded: '{rounded.dialog}'
    padding: 28px
---

# Design System: Mapsy

## Overview

**Creative North Star: "The monochrome atlas"**

A folded map marks the header. A fine dot grid surrounds India, and a plain sheet beside it holds the current task. Thin rules separate chapters so the eye can follow a place from the list to the map.

As students explore a chapter, the map shows the places they will practise. When they start, the chapter name moves into the question panel. The map stays in view.

**Key Characteristics**

- One map shared by chapter previews and questions.
- Black and white controls with a matching map in each theme.
- Line drawings for chapters and distinct shapes for answers.

## Colors

The light theme uses the tokens above. The dark theme changes the controls, map and labels together. System follows the device preference.

### Primary

Ink carries text, progress, selected controls and primary actions. Paper fills the workspace and reverses the text on solid buttons. In dark mode, ink becomes near white (`#fafafa`) and paper becomes charcoal (`#151515`). Primary hover shifts to `#dedede`.

### Neutral

| Role | Light | Dark |
| --- | --- | --- |
| Supporting text | `#616161` | `#afafaf` |
| Hovered rows and segmented tracks | `#f4f4f4` | `#232323` |
| Dividers and control edges | `#e5e5e5` / `#d6d6d6` | `#303030` / `#404040` |
| Field border | `#858585` | `#858585` |
| Map canvas and grid dots | `#f8f8f8` / `#dadada` | `#0c0c0c` / `#2a2a2a` |
| Land and coastline | `#fff` / `#ddd` | `#212121` / `#303030` |
| State borders and selected states | `#828282` / `#505050` | `#898989` / `#bababa` |
| Compass shade | `#a3a3a3` | `#858585` |

**The Answer Rule.** Pair a written verdict with a filled check, an outlined cross or an information icon. For a missed point, draw a dashed line from the student's pin to the target ring.

## Typography

Geist is embedded for offline use, with Helvetica Neue and the system sans serif as fallbacks. Use tabular figures for timers, XP and zoom.

### Hierarchy

- **Headings** use weight 600. The library heading shrinks to 2rem on short desktops. At 860px and below, use 1.875rem for the main heading and 1.5rem for the question.
- **Chapter rows** pair a medium name with a smaller, muted progress line. The name shrinks to 0.9375rem on stacked layouts.
- **Actions** use 0.875rem labels. Primary labels step up to 0.9375rem at the same weight.
- **Map labels** use 9px text inside the SVG so names scale with the geography. A 2px land-coloured stroke keeps them distinct from state boundaries. In forced colours, use the system highlight for marked states and preview dots.
- **Scores** use 3.75rem at weight 600 with a muted 2rem denominator.

## Layout

The header spans the viewport with a 68px minimum height plus the safe area. A sticky map takes the space left by the right column (`clamp(438px,40%,700px)`). Centre the task within 640px, or 550px for the welcome form. Allow 36px above and below it and `clamp(24px,4vw,76px)` on each side. Keep 10px between tools and 24px between major groups.

On desktops up to 805px tall, the header drops to 60px and library and practice padding drops to 24px vertically. At 1080px wide and below, side padding becomes 28px.

At 860px and below, move subjects to the second header row. Stack the home map above the library. During practice, put the prompt and timer before the map and the answers below it. Move zoom controls to the right edge. Side padding becomes 20px, then 14px at 365px and below.

## Elevation & Depth

Keep the map and task panels flat. A 1px divider separates them. Use the following shadows only where controls or labels sit above another surface.

- **Controls** use `0 2px 4px rgb(0 0 0 / 5%)` for map tools, the 1v1 button and selected segments. Raise opacity to 15% in dark mode.
- **Overlays** use `0 12px 36px rgb(0 0 0 / 15%)` for dialogs, About and expanded place labels. Raise opacity to 40% in dark mode.
- **Pins** use a `0 2px 2px` drop shadow. Pins and dialog backdrops share black at 38% in light mode and 65% in dark mode.

## Shapes

Use 8px corners on buttons, inputs and zoom controls, 10px on segmented tracks, 12px on About and 16px on dialogs. Keep the full-height 1v1 drawer square. Settings switches have a 42 × 24px track with a 30px radius and an 18px circular thumb. Use rounded strokes on 18px line icons. Place pins have circular 44px hit areas.

## Components

- **Actions** use a solid fill for the next step, a fine border for alternatives and a transparent face for quiet actions. The default minimum height is 44px, rising to 46px for standalone primary buttons and 48px for Zen Mode. Disabled primary actions use muted text on a subtle fill. Keyboard focus has a 2px ink outline with a 3px offset.
- **Fields** use a 1px border and an ink caret. Pair an inset ink line with an error message for invalid nicknames.
- **Subjects** sit directly in the header. The current subject has a 2px underline and weight 580. Use inset segmented controls for appearance, question mode and match timing.
- **Chapters** share one surface. Pair a 48 × 44px line drawing with the chapter name, question count or progress, and a trailing chevron. Hover or keyboard focus previews dots and shaded states without changing zoom. At 860px and below or with a coarse pointer, a separate 44px button pins the preview. Escape clears it.
- **Map controls** sit over a 17px dot grid. Keep state boundaries 1px wide through zoom. Show keyboard instructions when the map gains keyboard focus. Place pins narrow from 31px to 22px on stacked layouts. They lift 3px on hover. At 570px and below, reveal the name on hover, focus or press.
- **Subject tabs** share one 2px underline that slides and resizes over 290ms. Align it immediately on first load or resize.
- **Content lists** fade in and rise 8px over 380ms with ease-out. Space row starts 70ms apart and cap the delay at 280ms. Keep focused rows visible and avoid replaying entrances on background refresh. Skip both list and tab motion for reduced motion.
- **Quiz entry** moves the selected chapter name into the desktop question panel over 310ms. Fade the other parts in over 280ms, moving 16px horizontally on desktop or 8px vertically on small screens. Stagger starts by 24ms up to 72ms. Skip these animations for reduced motion.
- **Dialogs** use 28px padding, reduced to 22px on stacked layouts. The standard width caps at 440px and the leaderboard at 510px. The 1v1 drawer opens from the right at up to 460px wide.

## Do's and Don'ts

### Do

- **Do** keep touch buttons at least 44px tall.
- **Do** reveal place details on keyboard focus as well as hover.
- **Do** retain the subject underline and outline selected segments when more contrast is requested.

### Don't

- **Don't** give individual chapter rows their own shadows.
- **Don't** rely on colour alone to distinguish correct answers from misses.
- **Don't** move the map with the incoming question panel.
