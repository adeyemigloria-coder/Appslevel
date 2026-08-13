Footer Section — Detailed AI Agent Implementation Specification
1. Footer Section Overview

Recreate the footer exactly as shown in the Figma reference.

The footer consists of two visually overlapping layers:

A large light-grey background container that forms the overall footer surface.
A blue CTA panel positioned above the grey background and partially overlapping/bleeding outside of it.

The most important implementation detail is that the grey background is a background layer, not a content container.

It must sit behind the blue CTA panel.

Visual hierarchy
PAGE
│
└── FooterSection
    │
    ├── FooterBackground       ← BACKGROUND LAYER
    │
    ├── BlueCTA                 ← SITS ABOVE BACKGROUND
    │
    └── FooterContent           ← SITS ABOVE BACKGROUND
        ├── BrandColumn
        ├── CompanyLinks
        └── SupportLinks
2. Footer Background

Create a large background layer:

FooterBackground
Background colour
#FAFBFA

This is a very subtle off-white/light-grey.

Do not use pure white (#FFFFFF).

The grey background should be clearly distinguishable from the white page background.

3. Footer Background Geometry

The grey background should behave as a large rounded container spanning almost the entire page width.

At a desktop viewport of:

1920 × 1080

the background should have approximately:

Left margin: 24px
Right margin: 24px

Therefore:

width: calc(100% - 48px)
margin-left: 24px
margin-right: 24px

Do not make the grey background full-bleed to the viewport edges.

It should visibly leave approximately 24px of white space on both the left and right edges.

4. Footer Background Vertical Position

The grey background begins before the blue CTA ends.

This is extremely important.

The blue CTA is positioned partially inside / above the grey footer background.

Conceptually:

                 BLUE CTA
        ┌─────────────────────────┐
        │                         │
        │      CTA CONTENT        │
        │                         │
        └─────────────────────────┘
        ╭─────────────────────────╮
        │                         │
        │   GREY FOOTER BACKGROUND│
        │                         │
        │  Logo       Links       │
        │                         │
        ╰─────────────────────────╯

The grey background should bleed upward behind the blue CTA.

It should NOT begin below the blue CTA.

5. Grey Background / Blue CTA Relationship

The blue CTA must visually sit above the grey background.

Use positioning/layering similar to:

footer {
  position: relative;
}

.footer-background {
  position: absolute;
  left: 24px;
  right: 24px;
  top: 0;
  bottom: 0;
  background: #FAFBFA;
  border-radius: 24px;
  z-index: 0;
}

.footer-content {
  position: relative;
  z-index: 1;
}

.footer-cta {
  position: relative;
  z-index: 2;
}

The exact implementation can differ, but the visual result must remain the same.

6. Grey Background Must Extend Behind CTA

Do NOT create this:

❌ WRONG

┌───────────────────────────┐
│       BLUE CTA            │
└───────────────────────────┘

        grey footer
┌───────────────────────────┐
│                           │
│       footer content      │
└───────────────────────────┘

Instead create:

✅ CORRECT

        ┌───────────────────────────┐
        │         BLUE CTA          │
        │                           │
        └───────────────────────────┘
      ╭───────────────────────────────╮
      │                               │
      │         FOOTER CONTENT        │
      │                               │
      ╰───────────────────────────────╯

The grey background is one continuous background layer.

The blue CTA is simply placed on top of it.

7. Grey Background Border Radius

The grey background has rounded corners.

Use approximately:

border-radius: 24px;

The bottom-left and bottom-right corners are particularly important.

The bottom corners should remain visibly rounded.

Do not allow the grey background to become square at the bottom.

Important

The radius belongs to the grey background itself, not the footer content.

8. Grey Background Height

The grey background should encompass:

The blue CTA overlap area
The footer brand/content area
The footer navigation
The bottom whitespace

It should extend substantially below the footer links.

The background should feel like one large rounded surface rather than a small box around the footer text.

9. Blue CTA Panel

The blue CTA is a separate component.

It should sit above the grey background.

Approximate desktop dimensions

At 1920px viewport:

Left/right margin: ~104px
Width: ~1712px
Height: ~530px

Use responsive sizing rather than hard-coded dimensions.

Suggested:

width: calc(100% - 208px);
max-width: 1712px;
margin: 0 auto;

Adjust the exact values based on the Figma reference.

10. Blue CTA Background

The CTA uses a strong AppsLevel blue.

Approximate:

background: #2860D0;

Use the exact Figma colour if available.

The CTA has large rounded corners.

Approximately:

border-radius: 24px;
11. CTA Background Grid Texture

The blue CTA contains a subtle grid pattern.

This is NOT a standard CSS border around the CTA.

It is a low-opacity grid texture layered over the blue background.

The grid consists of:

Vertical lines
Horizontal lines
Very subtle blue-on-blue contrast
Large rectangular cells
Low opacity

The pattern should be barely visible.

Conceptually:

┌────┬────┬────┬────┬────┐
│    │    │    │    │    │
├────┼────┼────┼────┼────┤
│    │    │    │    │    │
├────┼────┼────┼────┼────┤
│    │    │    │    │    │
└────┴────┴────┴────┴────┘

The grid should remain clipped within the rounded blue CTA.

Use:

overflow: hidden;

on the CTA.

12. CTA Content

All CTA content is centered horizontally and vertically.

Structure:

BlueCTA
│
├── Heading
├── Description
└── CTA Button
13. CTA Heading

Text:

Ready to Advance
Your Career?

The heading is centered and wraps into exactly two lines on desktop.

Typography:

Font: Inter
Weight: 600 / Semibold
Size: approximately 48px
Line-height: approximately 1.1
Colour: #FFFFFF
Text-align: center

Do not allow the heading to become a single line on desktop.

Constrain the heading width so that it naturally wraps into two lines.

14. CTA Description

Text:

Build the analytics skills that companies value most through real projects, real data, and a clear, practical learning system.

Position it beneath the heading.

Typography:

Font: Inter
Weight: 400
Size: approximately 18px
Line-height: approximately 1.5
Colour: white
Text-align: center

Constrain the width to approximately:

600–700px

This creates the two-line layout shown in the design.

15. CTA Button

Button:

Explore our Programs

Position directly below the description.

Appearance
Background: #FFFFFF
Text: dark navy
Border-radius: ~12px
Height: ~52px
Horizontal padding: ~24px

Typography:

Font: Inter
Size: 16px
Weight: 600

The button should have a subtle border/shadow if present in the Figma design.

16. CTA Vertical Spacing

Maintain the following hierarchy:

Heading
↓
~48px
↓
Description
↓
~44px
↓
Button

The entire CTA content group should be vertically centred within the blue panel.

17. Footer Content Area

Below/behind the CTA is the main footer content.

The footer content should be positioned inside the grey background.

Desktop structure:

┌──────────────────────────────────────────────────┐
│                                                  │
│  AppsLevel                              Company  │
│  Description                              About  │
│                                           Growth │
│  ●  ●  ●                                  Contact│
│                                           FAQs   │
│                                                  │
│                                      Support     │
│                                      Privacy     │
│                                      Terms       │
│                                                  │
└──────────────────────────────────────────────────┘
18. Footer Content Grid

Use a two-part layout:

Left

Brand section.

Right

Navigation section containing two columns:

Company
Support

Suggested structure:

FooterContent
│
├── FooterBrand
│   ├── Logo
│   ├── Description
│   └── SocialLinks
│
└── FooterNavigation
    ├── CompanyColumn
    └── SupportColumn
19. Footer Brand

Place the AppsLevel logo toward the left side.

The logo should be approximately the same size as the reference.

Below the logo:

Learn data analytics. Understand business. Make better decisions.

Typography:

Font: Inter
Size: ~16px
Weight: 400
Colour: muted grey
Line-height: 1.5

Constrain the description width to approximately:

320px

so it wraps into multiple lines.

20. Social Icons

Below the description, create three circular social buttons.

Icons:

LinkedIn
Instagram
X

Each icon sits inside a dark navy circular background.

Approximate:

width: 34–36px
height: 34–36px
border-radius: 50%;

Spacing between icons:

8–12px

Icons should be white.

21. Company Navigation

Heading:

Company

Links:

About
Growth Partner
Contact
FAQs

Heading typography:

Inter
16px
600

Link typography:

Inter
15–16px
400
Muted grey

Vertical spacing between links should be generous.

22. Support Navigation

Heading:

Support

Links:

Privacy Policy
Terms of Service

Use the same typography as the Company column.

23. Footer Navigation Layout

The navigation columns should sit beside each other.

Desktop:

                Company       Support
                About         Privacy Policy
                Growth        Terms of Service
                Contact
                FAQs

Maintain approximately:

64–100px

between the Company and Support columns depending on viewport width.

24. Footer Horizontal Padding

The footer content should align with the overall page content system.

Do NOT align the content directly to the browser edge.

At desktop, maintain approximately:

80px

or the equivalent page grid padding inside the grey background.

The grey background itself has:

24px

external page margin.

Therefore there are two separate spacing systems:

Viewport
│
├── 24px
│
└── Grey Background
    │
    ├── ~80px internal padding
    │
    └── Footer Content

Do not confuse the 24px outer margin with the internal footer padding.

25. Layering Model

Implement the footer using three visual layers:

Layer 0
Footer Background
#FAFBFA
z-index: 0

Layer 1
Footer Content
z-index: 1

Layer 2
Blue CTA
z-index: 2

The CTA must visually sit above the grey background.

The grey background must remain visible around and underneath the CTA.

26. Recommended DOM Structure

Use a structure similar to:

<footer class="footer">

  <div class="footer-background"></div>

  <div class="footer-inner">

    <section class="footer-cta">
      <div class="cta-grid"></div>

      <div class="cta-content">
        <h2>Ready to Advance<br />Your Career?</h2>

        <p>
          Build the analytics skills that companies value most
          through real projects, real data, and a clear,
          practical learning system.
        </p>

        <a href="#">
          Explore our Programs
        </a>
      </div>
    </section>

    <div class="footer-content">

      <div class="footer-brand">
        ...
      </div>

      <nav class="footer-navigation">
        ...
      </nav>

    </div>

  </div>

</footer>
27. Critical Implementation Rule

Do not make the grey background a child of the CTA.

Do not make the grey background stop at the bottom of the CTA.

Do not put the grey background behind only the navigation.

Instead:

                 BLUE CTA
              ┌────────────┐
              │            │
              │            │
              └────────────┘
        ╭────────────────────────╮
        │                        │
        │   FOOTER CONTENT       │
        │                        │
        │                        │
        ╰────────────────────────╯

The grey background is a single continuous rounded surface extending behind the entire footer composition.

28. Responsive Behaviour
Desktop — 1200px+

Maintain:

24px outer grey-background margin
Large blue CTA
Footer brand on left
Company/Support on right
CTA remains centred
Tablet — 768–1199px

Reduce:

CTA horizontal margins
Footer internal padding
Navigation spacing

Maintain the grey background.

Mobile — <768px

The grey background should remain:

margin-left: 16px;
margin-right: 16px;

The CTA becomes nearly full width within the grey background.

Footer layout becomes:

Logo
Description
Social icons

Company
About
Growth Partner
Contact
FAQs

Support
Privacy Policy
Terms of Service

The navigation columns should stack vertically.

The CTA heading should reduce to approximately:

32–36px

The CTA description should reduce to:

16px
29. Visual Relationship to Page Background

The page background is white:

#FFFFFF

The footer background is:

#FAFBFA

These colours are intentionally very close.

The 24px white margin around the grey footer background must remain visible.

This subtle contrast is important to reproducing the design.

Do not make the footer background darker than #FAFBFA.

30. Most Important Details to Preserve

When implementing this design, prioritize these details:

The #FAFBFA background is a separate background layer.
It has approximately 24px horizontal margin from the viewport.
It has rounded corners, especially the bottom corners.
The grey background extends behind the blue CTA.
The blue CTA sits above the grey background.
The CTA is not contained by a separate grey box.
The CTA has its own rounded corners.
The CTA contains a subtle grid texture.
The footer content sits within the same grey background.
The grey background continues beneath the footer content to its rounded bottom edge.
The layout must remain responsive.
The visual model to follow
                         PAGE
─────────────────────────────────────────────────────

        24px                24px
          ↓                  ↓

      ╭──────────────────────────────────────╮
      │                                      │
      │       ┌────────────────────────┐     │
      │       │                        │     │
      │       │      BLUE CTA          │     │
      │       │                        │     │
      │       │  Ready to Advance      │     │
      │       │  Your Career?          │     │
      │       │                        │     │
      │       │  Description           │     │
      │       │                        │     │
      │       │  [ Explore Programs ]  │     │
      │       └────────────────────────┘     │
      │                                      │
      │                                      │
      │  AppsLevel                 Company   │
      │  Description               About     │
      │  ● ● ●                     Growth    │
      │                            Contact   │
      │                            FAQs      │
      │                                      │
      │                           Support    │
      │                           Privacy    │
      │                           Terms      │
      │                                      │
      ╰──────────────────────────────────────╯

                 #FAFBFA BACKGROUND