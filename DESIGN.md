---
name: Mapsy
description: A glass atlas for practising Indian geography and history.
colors:
  accent-fill: '#205ebf'
  accent-text: '#154e99'
  label: '#15263c'
  label-2: '#374a61'
  bg-grouped: '#e4eef7'
  bg-cell: '#f8fbff'
  success: '#095538'
  error: '#962d27'
typography:
  heading:
    fontFamily: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "Segoe UI", system-ui, sans-serif
    fontSize: 2.375rem
    fontWeight: 700
    lineHeight: 1.14
    letterSpacing: -0.036em
  title:
    fontFamily: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "Segoe UI", system-ui, sans-serif
    fontSize: 1.65rem
    fontWeight: 660
    lineHeight: 1.14
    letterSpacing: -0.036em
  body:
    fontFamily: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "Segoe UI", system-ui, sans-serif
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.44
    letterSpacing: -0.012em
  button:
    fontFamily: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "Segoe UI", system-ui, sans-serif
    fontSize: 0.9375rem
    fontWeight: 570
    lineHeight: 1.3
rounded:
  field: 16px
  panel: 34px
  segments: 36px
  pill: 100px
spacing:
  tools: 10px
  panel: 28px
components:
  button-primary:
    backgroundColor: '{colors.accent-fill}'
    textColor: '#ffffff'
    rounded: '{rounded.pill}'
    padding: 9px 18px
  button-secondary:
    textColor: '{colors.label}'
    typography: '{typography.button}'
    rounded: '{rounded.pill}'
    padding: 9px 18px
  button-quiet:
    textColor: '{colors.accent-text}'
    rounded: '{rounded.pill}'
    padding: 9px 18px
  input:
    backgroundColor: '{colors.bg-cell}'
    textColor: '{colors.label}'
    rounded: '{rounded.field}'
    padding: 12px 15px
  segments:
    rounded: '{rounded.segments}'
    padding: 4px
  place:
    width: 44px
    padding: '0'
---

# Mapsy design system

## Overview

Misty ridges sit behind a translucent map of India. Blue pins and fine state boundaries keep the geography legible as the landscape shifts from daylight to night.

The chapter list shares one sheet. Each row pairs a landscape thumbnail with the chapter name and progress. A stronger frost behind questions and dialogs gives longer text a steadier background.

**Key Characteristics**

- One continuous landscape behind the map and controls.
- Inset highlights on curved edges.
- Deep blue for the main action.

## Colors

### Primary

Use action blue for filled buttons and progress. Link blue carries quiet actions and focus rings.

### Secondary

Pine confirms a correct answer. Brick marks errors and urgent timers. On the map, orange identifies the question and green locates the target.

### Neutral

Ink and slate distinguish names from supporting text. Mist sits beneath the scenery and ice fills fields. Night mode reverses the text contrast, darkens the ridges and lightens map markers.

## Typography

Use the platform interface font throughout. Set chapter names slightly heavier than body copy (605) and details smaller (0.84375rem). Use tabular figures for timers, XP and zoom.

## Layout

Centre the workspace within 1200px. The map sits on the left. The chapter and quiz panels on the right take 40% with a 406px minimum. At 860px and below, place the home map above the chapters. During practice the prompt leads, followed by the map and answer controls.

## Elevation & Depth

Combine an inset rim with a short shadow on controls and a broader shadow on sheets. Frost the backdrop with `blur(22px) saturate(145%)`. Use opaque surfaces when the user requests reduced transparency or more contrast.

## Shapes

Round the outer sheets more generously than the fields inside them. At 540px and below, reduce sheet corners to 27px. Keep utility buttons circular and text actions pill-shaped.

## Components

- **Actions** use a blue fill for the next step, a translucent face for alternatives and plain blue text for “I’ll do it later”. Disabled primary actions lose the shadow.
- **Fields** show a blue focus outline and a brick border with an error message for invalid nicknames.
- **Subject switch** places a raised selection inside a shared glass track.
- **Chapter rows** separate the copy with fine rules that start after the thumbnails.
- **Place pins** lift 4px on hover. Pressing a pin keeps its label visible.

## Do's and Don'ts

- Keep a 44px minimum button height for touch.
- Reveal place names on keyboard focus as well as hover.

- Keep chapter rows on one shared surface.
- Outline the selected subject in high contrast mode.
