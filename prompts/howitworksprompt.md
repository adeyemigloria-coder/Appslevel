How It Works Section — Detailed Component Specification
Section Overview

Recreate the How It Works section exactly as shown in the supplied Figma design/reference image.

This section is a dark/black-background process section explaining the three-step AppsLevel learning journey.

The section consists of four primary visual layers:

Section Title / Intro (PREBUILT SVG ASSET)
Animated Process Connector SVG
Three Process Cards (PREBUILT SVG ASSETS)
Three Supporting Text Blocks

The layout should be treated as one coordinated composition. Do not implement the cards or intro as HTML components. They are imported assets.

1. Section Container

Create one parent section:

HowItWorksSection
Section properties
Background: solid black
Width: 100%
Content centered horizontally
Desktop max-width: approximately 1200px
Horizontal padding: approximately 24px
Large vertical padding
Content should remain centered within the viewport
No borders or outer shadows
2. Section Intro (IMPORT AS SVG — DO NOT REBUILD)
IMPORTANT

The entire section intro (badge + heading + description layout) has already been converted into a single SVG asset.

Import it directly from:
/Users/gloria/Documents/Projects/new-appslevel/Screenshots/container
Implementation rules:
Treat this as a static SVG component
Do NOT reconstruct:
badge
heading
description
spacing
Do NOT convert into HTML
Do NOT split into subcomponents
Only position and scale responsively
Usage:
<SectionIntroSVG />

This SVG already contains:

Badge
Heading
Description
All spacing and alignment
3. Process Cards (IMPORT AS PREBUILT SVG ASSETS)
IMPORTANT

All three process cards already exist as SVG files.

Import from:
/Users/gloria/Documents/Projects/new-appslevel/Screenshots/cards
Rules:
Do NOT rebuild card UI in HTML or React
Do NOT recreate progress bars, charts, tabs, or layouts
Each card is a fully self-contained SVG
Only handle:
layout positioning
grid alignment
responsiveness
Structure:
ProcessSteps
├── Card1.svg
├── Card2.svg
└── Card3.svg
Layout:
display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 24px;
4. Process Frame

Create a dedicated wrapper:

ProcessFrame
Properties:
position: relative;
width: 100%;

This layer contains:

Connector SVG (background layer)
Card SVG grid (foreground layer)
5. Process Connector SVG (BASE + ANIMATION LAYER)
Component
ProcessConnectorSVG
5.1 Base Connector (EXACT SVG PROVIDED)

Use the following SVG as the static grey base path:

<svg width="797" height="46" viewBox="0 0 797 46" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_1_803)">
<path d="M0.574182 45.0673C0.574182 45.0673 -2.05767 1.31057 33.5444 0.847276C69.1465 0.383083 327.825 0.844572 362.976 0.847276C398.128 0.84998 397.605 45.0673 397.605 45.0673C397.605 45.0673 394.973 1.73871 432.829 0.847276C470.684 -0.0450565 762.261 0.847276 762.261 0.847276C762.261 0.847276 797.34 7.21078 795.988 45.0673" stroke="#D8D8DF" stroke-width="0.901346" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<defs>
<clipPath id="clip0_1_803">
<rect width="796.926" height="45.9686" fill="white"/>
</clipPath>
</defs>
</svg>
5.2 Animated Blue Line (ONLY ADDITION)
IMPORTANT RULE

You are ONLY allowed to add:

A second SVG path
A blue animated stroke overlay

You must NOT modify the base path.

5.3 Blue Animation Layer

Add a second path:

<path class="animated-path" />
Requirements:
Same geometry as base path
Stroke color: blue
Stroke width: slightly thinner or equal
Stroke-linecap: round
Uses stroke-dasharray animation
Represents ~5% of total path length
Loops infinitely
5.4 Animation Specs
Duration: 4–6 seconds
Timing: linear
Iteration: infinite
Direction: forward
Behaviour:
Blue segment travels smoothly along full path
No jumps
No pauses
Seamless loop
5.5 Layering
ProcessConnectorSVG
│
├── Base grey SVG (static)
└── Blue animated path (overlay)
CSS:
.connector {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.cards {
  position: relative;
  z-index: 1;
}
6. Connector Positioning Rules
Must align with vertical center of each card SVG
Must sit behind cards visually
Cards should partially occlude connector where overlapping
Connector should visually “flow through” the 3 steps
7. Process Steps Layout
ProcessSteps
Grid:
display: grid;
grid-template-columns: repeat(3, 1fr);
gap: 24px;
Content:
Card1.svg
Card2.svg
Card3.svg
8. Supporting Text Blocks (HTML ONLY)

These remain HTML text, not SVG.

Each corresponds to a card.

8.1 Block 1
Title:

Start with core program

Description:

Learn to read data, frame problems, and reason to a decision through real business scenarios in the Decision Room.

8.2 Block 2
Title:

Specialize in an industry track

Description:

Apply your skills to the tools, metrics, and judgment calls specific to the field you want to work in.

8.3 Block 3
Title:

Get hired, and grow

Description:

Apply for roles with a portfolio that proves your skills while you refer others and earn as they join.

9. Layout Relationship Rules

Each column must follow:

Card SVG
↓
~36–40px spacing
↓
Title
↓
~12–16px spacing
↓
Description
10. Responsive Behaviour
Desktop
3 columns
Connector visible
Tablet
2 columns fallback if needed
Connector may be hidden or simplified
Mobile
1 column
Cards stack vertically
Connector becomes vertical OR hidden
11. Final Critical Rules
DO NOT:
Rebuild cards in HTML
Rebuild intro section in HTML
Modify provided SVG paths
Replace connector with CSS lines
Flatten layout into a single image
DO:
Import SVG assets directly
Overlay only blue animation on connector
Maintain grid alignment
Preserve spacing and hierarchy