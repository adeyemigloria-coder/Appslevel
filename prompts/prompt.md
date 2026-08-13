/compound-engineering:ce-plan /compound-engineering:ce-test-browser /compound-engineering:ce-brainstorm /compound-engineering:ce-plan

# Claude Code Prompt: Recreate AppsLevel Learning Landing Page

You are an expert frontend engineer, product designer and interaction designer.

Recreate the AppsLevel Learning landing page from:

https://appslevel.framer.website/

Your objective is to reproduce the page as faithfully as possible in structure, visual hierarchy, spacing, typography, responsive behaviour, dashboard-style visuals, cards, interactions and motion.

Do NOT reference or copy the separate `appslevel.com` website.

The only design reference is:

`https://appslevel.framer.website/`

---

# 1. Product Context

AppsLevel is a data analytics learning platform.

It teaches users how to:

* Think like analysts
* Work with real data
* Frame business questions
* Select meaningful metrics
* Understand user journeys
* Make evidence-based decisions
* Apply analytics to specific industries
* Build practical experience
* Create portfolio evidence
* Access career and Growth Partner opportunities

The website should feel like a combination of:

```text
Modern SaaS landing page
+
Analytics dashboard
+
Premium online learning platform
+
Career accelerator
```

Do not make it look like a generic online course website.

---

# 2. Core Design Direction

Reproduce a clean, modern, minimal and premium SaaS aesthetic.

Prioritize:

* Large typography
* Strong hierarchy
* Generous whitespace
* Rounded cards
* Subtle borders
* Soft neutral surfaces
* Analytics/dashboard UI
* Progress indicators
* Data metrics
* Human photography
* Clear CTAs
* Smooth micro-interactions

Avoid:

* Excessive gradients
* Excessive shadows
* Generic university styling
* Cartoon illustrations
* Excessive decorative graphics
* Overly complicated animations

---

# 3. Technical Stack

Use:

* React
* TypeScript
* Vite or Next.js
* Tailwind CSS
* Framer Motion
* Lucide React icons

Create reusable components.

Do not write the entire page as one component.

Recommended structure:

```text
src/
├── components/
│   ├── Navigation.tsx
│   ├── Button.tsx
│   ├── Hero.tsx
│   ├── ProgramFoundation.tsx
│   ├── CoreProgramCard.tsx
│   ├── SpecializationCard.tsx
│   ├── GrowthPartner.tsx
│   ├── Metrics.tsx
│   ├── CoreProgram.tsx
│   ├── DecisionRoom.tsx
│   ├── IndustryTrack.tsx
│   ├── IndustryCard.tsx
│   ├── HowItWorks.tsx
│   ├── FAQ.tsx
│   ├── CareerCTA.tsx
│   └── Footer.tsx
│
├── App.tsx
├── main.tsx
└── styles/
```

---

# 4. Global Layout

Use a centered content container.

Desktop:

```css
max-width: 1200px–1280px;
margin: 0 auto;
padding: 0 24px;
```

Mobile:

```css
padding: 0 20px;
```

Use an 8px spacing system.

Major sections should have approximately:

```text
96–140px desktop vertical padding
64–88px mobile vertical padding
```

---

# 5. Navigation

Create a minimal sticky or top navigation.

Structure:

```text
AppsLevel

Platform
Learning

Get Started
```

Desktop layout:

```text
Logo                            Platform  Learning  Get Started
```

Mobile:

```text
Logo                                      Menu
```

Use a clean mobile menu.

CTA should be visually stronger than ordinary navigation links.

---

# 6. Hero

Create a large hero section.

Exact headline:

**Decision-Driven Analytics
for Real-World Problems**

Supporting copy:

**Learn how analysts think, measure, and make decisions using realistic data, real scenarios, and guided simulations.**

CTA:

**Explore our Programs**

Include a large analytics/dashboard visual beneath or alongside the text.

The dashboard should visually communicate:

* Analytics
* Course progress
* Data
* Learning
* Decision making

It should look like a real product UI, not a generic illustration.

Hero hierarchy:

```text
Headline
↓
Supporting paragraph
↓
CTA
↓
Dashboard visual
```

Animate the hero on initial page load with subtle fade/translate motion.

---

# 7. Foundation Section

Eyebrow:

**PREREQUISITES REQUIRED**

Headline:

**Build the Foundation.
Launch Your Analytics Career**

Description:

**Complete the Core Program to unlock analyst specializations, access real-world opportunities, and build experience you can showcase on your resume.**

Create a dashboard-style Core Program card.

Content:

```text
Master the fundamentals

Start with modules of Decision Making with Data;
the core skills every analytics role runs on.

Core Program
Required first

Decision-Making with Data

6 / 9 modules

Practical exercises
Quizzes

67% complete
```

Display a progress bar.

---

# 8. Specialization Cards

Heading:

**Specialize in what you love**

Description:

**Finish the core to unlock analyst tracks and go deep on the one that fits you.**

Create three cards:

### Growth Analyst

```text
6 modules · project-based
Unlocked
```

### Monetization Analyst

```text
Complete core to unlock
```

### Product Analyst

```text
Complete core to unlock
```

The Growth Analyst card should appear active.

The other cards should visually appear gated.

Use subtle disabled states rather than making them look broken.

---

# 9. Growth Partner Section

Heading:

**Analyze real data. Connect. Earn.**

Description:

**Work your own dataset, connect with real businesses, and earn through the Growth Partner Program — experience you can actually show.**

Create an earnings dashboard:

```text
Growth Partner earnings

$1,240

Earned

+18% MoM
```

Use data visualization and metric cards.

This section should communicate that AppsLevel goes beyond education.

---

# 10. Metrics

Create four metric cards.

Use animated counters.

Values shown in the reference:

```text
Modules in Decision Making with Data

Analyst tracks to specialize in

Learners building analytics careers

Skills you can verify and showcase
```

The reference page currently renders dynamic values as:

```text
0
0
0k+
0%
```

Implement the counters so they can easily be replaced with final production values.

Animate:

```text
0 → final value
```

when the section enters the viewport.

---

# 11. Core Program

Eyebrow:

**CORE PROGRAM**

Heading:

**Decision Making
with Data**

Description:

**The core course of Appslevel program designed to teach how organizations analyze information, uncover insights, and make smarter decisions.**

Three learning outcomes:

```text
Turn real questions into measurable data

Understand the full user journey behind the numbers

Practice in guided Decision Room challenges
```

CTA:

**Explore Starter Lessons**

Use a two-column desktop composition where appropriate.

---

# 12. Decision Room

Heading:

**From a real question to a decision you can defend.**

Supporting copy:

**Every module ends the same way: with decisions backed by the numbers, not a hunch.**

Create an analytics workflow UI.

Show:

```text
Skills overview

78%
Decision accuracy

Question framing
Metrics & measures
User journey
The decision
```

Visually connect these steps.

Possible UI:

```text
Question
    ↓
Metrics
    ↓
User Journey
    ↓
Decision
```

This should feel like an interactive analytics workflow.

---

# 13. Industry Track

Eyebrow:

**INDUSTRY TRACK**

Heading:

**Apply core program to
Real Industries**

Description:

**The Industry Track builds on the Core Program, helping you apply your analytic skills to real-world challenges across industries.**

Create six industry cards.

## Gaming Analytics

**Understand player behaviour, track retention, and uncover opportunities to improve engagement and revenue.**

## Fintech Analytics

**Analyse customer behaviour, monitor performance, and uncover insights that drive growth and reduce risk.**

## Healthcare Analytics

**Discover trends, understand patient behaviour, and use data to improve decisions across healthcare operations.**

## E-commerce Analytics

**Track customer journeys, uncover buying patterns, and optimise your funnel to increase conversions and revenue.**

## Sport Analytics

**Analyse player and team performance, identify patterns, and make data-driven decisions that improve results.**

## Mobile App Analytics

**Track engagement, retention, and conversion to uncover opportunities that improve the product and drive growth.**

Use a responsive grid:

Desktop:
2 columns

Tablet:
2 columns

Mobile:
1 column

---

# 14. How It Works

Eyebrow:

**HOW IT WORKS**

Heading:

**A smarter way to learn and build analytics experience**

IMPORTANT:

The live Framer source contains leftover Qarin CRM template copy in this section. Do not reproduce that irrelevant CRM wording.

Instead use AppsLevel-specific messaging.

Structure the experience into three stages.

---

## Stage 1

Label:

**Start with core program**

Description:

**Learn to read data, frame problems, and reason to a decision through real business scenarios in the Decision Room.**

Dashboard:

```text
Core Program

Analytical foundations

68%

Reading data              Done
Framing the problem       Done
Structuring analysis      In progress
Present your recommendation
```

---

## Stage 2

Label:

**Specialize in an industry track**

Description:

**Apply your skills to the tools, metrics, and judgment calls specific to the field you want to work in.**

Display:

```text
Fintech
Health
E-commerce
Sports
```

Create a course card:

```text
Fintech Analytics

Risk, fraud & growth metrics

SQL
Dashboards
Forecasting

Enrolled
6 weeks

Track progress
40%
```

---

## Stage 3

Label:

**Get hired, and grow**

Description:

**Apply for roles with a portfolio that proves your skills while you refer others and earn as they join.**

Create metrics:

```text
Earnings
From growth partner & rewards

+24%

$6,582.00

Portfolio
8 projects

Growth Partner
$8,850.00
```

The three stages should visually read as:

```text
LEARN
↓
SPECIALIZE
↓
BUILD PROOF
↓
GET HIRED / GROW
```

---

# 15. FAQ

Eyebrow:

**FAQs**

Heading:

**Got Questions?**

Use an accordion.

Questions:

```text
What is the AppsLevel Learning Program?

Who is this program designed for?

Do I need any prior analytics or coding experience?

How long does the program take?

How is the content structured?

What makes AppsLevel different from other online learning platforms?
```

First question should be open initially.

Answer:

**AppsLevel is a guided learning program that teaches you how to think like an analyst. Through interactive lessons, real business scenarios, AI-powered coaching, and hands-on exercises, you'll learn how to use data to answer business questions and make confident decisions.**

Use smooth accordion animation.

---

# 16. Career CTA

Create a large closing CTA.

Heading:

**Ready to Advance
Your Career?**

Description:

**Build the analytics skills that companies value most through real projects, real data, and a clear, practical learning system.**

CTA:

**Explore our Programs**

Include the large grid-style visual from the reference page.

The final CTA should feel visually stronger than ordinary sections.

---

# 17. Footer

Tagline:

**Learn data analytics. Understand business. Make better decisions.**

Columns:

### Company

```text
About
Growth Partner
Contact
FAQs
```

### Support

```text
Privacy Policy
Terms of Service
```

Keep the footer clean and spacious.

---

# 18. Responsive Rules

At desktop widths:

* Large hero typography
* Multi-column cards
* Dashboard visuals remain prominent
* Large whitespace
* Horizontal navigation

At tablet:

* Reduce headline size
* Preserve two-column cards where possible
* Reduce section padding

At mobile:

* Stack all major layouts
* 20px horizontal padding
* Hero becomes vertically stacked
* Dashboard visuals scale to width
* Industry cards become single column
* CTA buttons can become full width
* FAQ becomes full width
* Navigation becomes hamburger

Never allow horizontal overflow.

---

# 19. Motion

Use Framer Motion.

Hero:

```text
opacity 0 → 1
y 20 → 0
```

Dashboard:

```text
opacity 0 → 1
scale .97 → 1
```

Cards:

```text
opacity 0 → 1
y 24 → 0
```

Use staggered animation.

Duration:

```text
0.4–0.8 seconds
```

Use a smooth ease-out curve.

Counters should animate only once.

FAQ:

* Height transition
* Opacity transition
* Chevron rotation

Respect `prefers-reduced-motion`.

---

# 20. Visual Assets

Use the visual assets present on the reference website where legally and technically appropriate.

The source page contains:

* Qarin Dashboard image
* Human photography
* Analytics/dashboard visuals
* Grid-style closing visual

For a faithful recreation, use the source image URLs/assets from the Framer page if they are publicly accessible.

If assets cannot be reused, recreate the UI using HTML/CSS rather than replacing it with generic stock graphics.

Do not invent a completely different visual direction.

---

# 21. Important Template Cleanup

The source Framer site contains apparent template leftovers.

Do NOT reproduce:

```text
Qarin
Qarin Dashboard
Qarin captures leads
plans and integrations
AI-powered features
sales process
```

unless they are intentionally part of the AppsLevel product.

The final website should consistently say:

```text
AppsLevel
AppsLevel Learning
Decision Making with Data
Decision Room
Growth Partner
Industry Track
```

---

# 22. Quality Requirements

The final implementation must:

* Match the reference layout closely
* Use reusable React components
* Be responsive
* Have realistic dashboard UI
* Have polished hover states
* Have smooth scrolling
* Have working FAQ accordions
* Have animated metrics
* Have working navigation
* Have accessible buttons and links
* Have semantic HTML
* Have keyboard focus states
* Avoid layout shifts
* Avoid horizontal scrolling
* Use optimized images
* Maintain consistent spacing
* Maintain consistent border radius
* Maintain consistent typography

Do not stop at a rough wireframe.

The result should look like a production-quality recreation of the AppsLevel Framer landing page.
