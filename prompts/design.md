# AppsLevel Learning — Landing Page Design Specification

## 01. Project Overview

**Product:** AppsLevel Learning
**Website:** `https://appslevel.framer.website/`
**Page type:** Marketing / education SaaS landing page
**Primary objective:** Explain what AppsLevel Learning offers, demonstrate how the learning experience works, communicate the progression from foundational analytics skills to industry specialization, and drive users toward exploring the programs.

### Product positioning

AppsLevel is positioned as a practical data analytics learning platform rather than a conventional video-course marketplace.

The central promise is:

> Learn data analytics. Understand business. Make better decisions.

The learning experience is built around:

* Decision-making with data
* Real business scenarios
* Practical exercises
* Guided simulations / Decision Room challenges
* Analyst specialization
* Industry-specific analytics
* Portfolio-building
* Growth Partner opportunities
* Career advancement

The landing page therefore sells an **outcome-driven learning system**, not simply access to educational content.

---

# 02. Design Philosophy

The visual and content strategy follows five principles.

### 1. Practical over theoretical

The website repeatedly reinforces real-world application.

Users should feel that they are learning how analysts actually work rather than watching disconnected tutorials.

### 2. Progression

The page communicates a clear learning journey:

**Foundation → Specialization → Real-world application → Portfolio → Career**

This progression should be visually obvious.

### 3. Data-native visual language

Analytics dashboards, progress indicators, percentages, metrics, charts, cards and structured information should reinforce the subject matter.

### 4. Human + analytical

The interface combines:

* Structured dashboard UI
* Data visualizations
* Course progress
* Human photography
* Career-oriented messaging

This prevents the site from feeling like a cold enterprise analytics dashboard.

### 5. Conversion through clarity

The page should answer:

1. What is AppsLevel?
2. What will I learn?
3. How does the program work?
4. What can I specialize in?
5. What practical experience will I get?
6. How does this help my career?
7. What should I do next?

---

# 03. Information Architecture

```text
Navigation
│
├── Platform
├── Learning
└── Get Started
│
Hero
│
├── Core Program introduction
├── Foundation → Specialization
├── Growth Partner / outcomes
├── Metrics
│
Core Program
│
├── Decision Making with Data
├── Learning outcomes
└── Decision Room
│
Decision-making visual
│
Industry Track
│
├── Gaming
├── Fintech
├── Healthcare
├── E-commerce
├── Sports
└── Mobile App
│
How It Works
│
├── Core Program
├── Industry Specialization
└── Career / Growth
│
FAQs
│
Career CTA
│
Footer
```

---

# 04. Global Visual Language

The page uses a contemporary education/SaaS aesthetic.

### Overall character

* Clean
* Minimal
* Editorial
* Data-driven
* Rounded
* Product-led
* Spacious
* Professional
* Career-focused

Avoid making the design look like a traditional university website.

Avoid excessive gradients, decorative illustrations, excessive shadows or generic education imagery.

---

# 05. Colour System

The exact source CSS should be extracted from the Framer project when available. The visual system should nevertheless be implemented as semantic tokens rather than hard-coded values.

```css
:root {
  --background: #ffffff;
  --foreground: #111111;
  --muted: #6f6f6f;
  --surface: #f5f5f3;
  --surface-dark: #111111;
  --border: #e5e5e5;
  --accent: #1f6fff;
  --accent-soft: #edf4ff;
  --success: #35a66f;
}
```

These values are implementation approximations. The final recreation should sample the actual Framer site for pixel-level colour matching.

### Colour hierarchy

**Primary**

* Dark text
* White / near-white page backgrounds

**Secondary**

* Soft neutral surfaces
* Light borders
* Muted grey text

**Accent**

* Used for CTA emphasis
* Progress indicators
* Data highlights
* Interactive states

**Success**

* Completion
* Earnings
* Positive metrics

---

# 06. Typography

The typography should feel modern, highly legible and SaaS-oriented.

### Typography hierarchy

```text
Display / Hero
Large
Bold / Semibold
Tight line-height

Section heading
Large
Bold / Semibold

Card heading
Medium
Semibold

Body
Regular
Comfortable line-height

Eyebrow
Small
Uppercase
Medium / Semibold
```

### Recommended scale

```css
--text-xs: 12px;
--text-sm: 14px;
--text-md: 16px;
--text-lg: 18px;
--text-xl: 24px;
--text-2xl: 32px;
--text-3xl: 44px;
--text-4xl: 56px;
--text-5xl: 72px;
```

The hero should use a large responsive display size, approximately `56–72px` on desktop and `40–48px` on mobile.

---

# 07. Spacing System

Use an 8px-based spacing system.

```text
4px
8px
12px
16px
24px
32px
40px
48px
64px
80px
96px
120px
160px
```

### Section spacing

Desktop:

```text
Section padding:
96–140px vertical
```

Mobile:

```text
Section padding:
64–88px vertical
```

The page relies heavily on whitespace, so sections should not be compressed.

---

# 08. Container & Grid

### Desktop

Recommended:

```css
max-width: 1200–1280px;
margin-inline: auto;
padding-inline: 24px;
```

Use a flexible 12-column grid for major layouts.

### Tablet

```text
8-column conceptual grid
24px side padding
```

### Mobile

```text
4-column conceptual grid
20px side padding
```

Cards should collapse naturally from multi-column layouts into vertical stacks.

---

# 09. Navigation

## Structure

The navigation contains:

* AppsLevel branding
* Platform
* Learning
* Get Started CTA

The navigation appears minimal and should remain visually lightweight.

### Behaviour

Desktop:

```text
Logo                    Platform   Learning   [Get Started]
```

Mobile:

```text
Logo                                      Menu
```

The mobile menu should reveal navigation links in a clean overlay/dropdown.

### Interaction

CTA:

* Slight scale / background transition on hover
* Fast transition
* Rounded button

Navigation links:

* Muted → foreground colour
* Approximately 150–200ms transition

---

# 10. Hero Section

## Eyebrow / primary proposition

### Headline

**Decision-Driven Analytics
for Real-World Problems**

### Supporting copy

> Learn how analysts think, measure, and make decisions using realistic data, real scenarios, and guided simulations.

### CTA

**Explore our Programs**

### Visual

The hero includes an analytics/dashboard visual identified on the source page as the **Qarin Dashboard image**.

For the recreation, this should be treated as an AppsLevel analytics-learning visual rather than a CRM dashboard.

### Layout

Recommended desktop composition:

```text
┌──────────────────────────────────────────────┐
│                                              │
│          Decision-Driven Analytics           │
│          for Real-World Problems             │
│                                              │
│  Learn how analysts think, measure...        │
│                                              │
│          [ Explore our Programs ]            │
│                                              │
│              Dashboard visual                │
│                                              │
└──────────────────────────────────────────────┘
```

The hero should feel calm and premium rather than crowded.

---

# 11. Foundation / Career Section

## Eyebrow

**PREREQUISITES REQUIRED**

## Heading

**Build the Foundation.
Launch Your Analytics Career**

### Supporting copy

> Complete the Core Program to unlock analyst specializations, access real-world opportunities, and build experience you can showcase on your resume.

This section introduces the learning progression.

---

## 11.1 Core Program Card

### Heading

**Master the fundamentals**

### Description

> Start with modules of Decision Making with Data; the core skills every analytics role runs on.

### Card information

```text
Core Program
Required first

Decision-Making with Data

6 / 9 modules

Practical exercises
Quizzes

67% complete
```

### Visual treatment

The card should resemble a real LMS dashboard:

* Course title
* Completion indicator
* Progress bar
* Module count
* Supporting metadata
* Completion percentage

The progress indicator is an important visual anchor.

---

# 12. Analyst Specialization Section

### Heading

**Specialize in what you love**

### Description

> Finish the core to unlock analyst tracks and go deep on the one that fits you.

### Tracks

**Growth Analyst**

```text
6 modules · project-based
Unlocked
```

**Monetization Analyst**

```text
Complete core to unlock
```

**Product Analyst**

```text
Complete core to unlock
```

### Interaction concept

The tracks should visually communicate an unlocking system.

The first track is active/unlocked.

The others should appear unavailable or gated.

This creates a clear progression mechanic:

```text
Core Program
      ↓
Complete
      ↓
Unlock Specialization
```

---

# 13. Growth Partner / Practical Experience Section

### Heading

**Analyze real data. Connect. Earn.**

### Supporting copy

> Work your own dataset, connect with real businesses, and earn through the Growth Partner Program — experience you can actually show.

### Dashboard visual

The section contains an earnings-style interface.

Example content:

```text
Growth Partner earnings

$1,240

Earned

+18% MoM
```

### Design purpose

This section transitions the narrative from:

**Learning**

to:

**Doing**

to:

**Earning**

The visual should resemble a lightweight financial/product analytics dashboard.

---

# 14. Statistics Section

The page contains a metrics block communicating the scale and outcomes of the learning platform.

### Metrics shown

```text
0
Modules in Decision Making with Data

0
Analyst tracks to specialize in

0k+
Learners building analytics careers

0%
Skills you can verify and showcase
```

The zero values appear to be dynamic/count-up placeholders in the crawled page and should be implemented as animated counters if the original interaction is being recreated.

### Animation

On viewport entry:

```text
0 → target value
```

Use a smooth easing curve over approximately 1–2 seconds.

Do not animate continuously.

---

# 15. Core Program Section

## Eyebrow

**CORE PROGRAM**

## Heading

**Decision Making
with Data**

### Description

> The core course of Appslevel program designed to teach how organizations analyze information, uncover insights, and make smarter decisions.

### Learning outcomes

```text
Turn real questions into measurable data

Understand the full user journey behind the numbers

Practice in guided Decision Room challenges
```

### CTA

**Explore Starter Lessons**

The CTA should be prominent but not visually heavier than the main hero CTA.

---

# 16. Decision Room / Decision-Making Visual

### Heading

**From a real question to a decision you can defend.**

### Supporting text

> Every module ends the same way analysts works backed by the numbers, not a hunch.

The source copy contains the grammatical phrase “analysts works”; preserve it only if doing an exact content recreation. For a production version, change it to:

> Every module ends the same way: with decisions backed by the numbers, not a hunch.

### Dashboard visual

The visual communicates a decision-making workflow.

### Skills overview

```text
Skills overview

78%
Decision accuracy

Question framing
Metrics & measures
User journey
The decision
```

### Visual concept

Use a process diagram:

```text
Question
   ↓
Metrics
   ↓
User Journey
   ↓
Decision
```

This reinforces the core educational philosophy.

---

# 17. Industry Track

## Eyebrow

**INDUSTRY TRACK**

## Heading

**Apply core program to
Real Industries**

### Description

> The Industry Track builds on the Core Program, helping you apply your analytic skills to real-world challenges across industries.

### Industry cards

#### Gaming Analytics

> Understand player behaviour, track retention, and uncover opportunities to improve engagement and revenue.

#### Fintech Analytics

> Analyse customer behaviour, monitor performance, and uncover insights that drive growth and reduce risk.

#### Healthcare Analytics

> Discover trends, understand patient behaviour, and use data to improve decisions across healthcare operations.

#### E-commerce Analytics

> Track customer journeys, uncover buying patterns, and optimise your funnel to increase conversions and revenue.

#### Sport Analytics

> Analyse player and team performance, identify patterns, and make data-driven decisions that improve results.

#### Mobile App Analytics

> Track engagement, retention, and conversion to uncover opportunities that improve the product and drive growth.

### Layout

Desktop:

```text
┌──────────────┬──────────────┐
│ Gaming       │ Fintech      │
├──────────────┼──────────────┤
│ Healthcare   │ E-commerce   │
├──────────────┼──────────────┤
│ Sport        │ Mobile App   │
└──────────────┴──────────────┘
```

Mobile:

```text
Gaming
Fintech
Healthcare
E-commerce
Sport
Mobile App
```

Each card should have enough whitespace to allow the industry title and description to breathe.

---

# 18. How It Works

## Eyebrow

**HOW IT WORKS**

## Heading

**A smarter way to manage your work**

### Source copy

> Everything flows through one connected workspace. Qarin captures leads, organizes conversations, automates follow-ups, and guides your team.

### Important correction

This paragraph is clearly inconsistent with the AppsLevel Learning product and appears to be leftover template copy.

For an accurate AppsLevel implementation, use:

> Everything flows through one connected learning experience, helping you build foundational skills, specialize in an industry, and turn what you learn into practical experience.

---

# 19. How It Works — Step 1

### Label

**Start with core program**

### Description

> Learn to read data, frame problems, and reason to a decision through real business scenarios in the Decision Room.

### UI content

```text
Core Program

Analytical foundations

68%

Reading data             Done
Framing the problem      Done
Structuring analysis     In progress
Present your recommendation
```

### Design

Create an LMS progress card.

The card should feel like a real product interface rather than decorative marketing artwork.

---

# 20. How It Works — Step 2

### Label

**Specialize in an industry track**

### Description

> Apply your skills to the tools, metrics, and judgment calls specific to the field you want to work in.

### Industry filters

```text
Fintech
Health
E-commerce
Sports
```

### Course card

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

This demonstrates how a user progresses from general analytics into a focused career path.

---

# 21. How It Works — Step 3

### Label

**Get hired, and grow**

### Description

> Apply for roles with a portfolio that proves your skills while you refer others and earn as they join.

### Metrics UI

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

The purpose is to communicate tangible career outcomes.

---

# 22. Career Narrative

The entire “How It Works” sequence should visually communicate:

```text
01
Learn
↓
02
Specialize
↓
03
Build proof
↓
04
Get hired / earn
```

This is one of the most important structural concepts on the page.

---

# 23. FAQ Section

## Eyebrow

**FAQs**

## Heading

**Got Questions?**

### Source supporting copy

> Everything you need to know about using Qarin, from plans and integrations to AI-powered features.

Again, this is template residue.

Recommended AppsLevel copy:

> Everything you need to know about the AppsLevel Learning Program, from course structure and prerequisites to practical projects and career opportunities.

### Questions

```text
What is the AppsLevel Learning Program?

Who is this program designed for?

Do I need any prior analytics or coding experience?

How long does the program take?

How is the content structured?

What makes AppsLevel different from other online learning platforms?
```

### Interaction

Accordion behaviour:

```text
Question
    ↓ click
Answer expands
    ↓
Other answers remain collapsed
```

Use smooth height/opacity animation.

---

# 24. Support / FAQ CTA

The source page includes:

**View all FAQs**

and:

**Contact us**

Supporting text:

> Still have questions or need help setting up? Our support team is always ready to help you set up, learn, and grow with Qarin.

For AppsLevel production copy:

> Still have questions? Our support team is here to help you understand the program, get started, and make the most of your learning experience.

---

# 25. Final Career CTA

## Heading

**Ready to Advance
Your Career?**

### Supporting copy

> Build the analytics skills that companies value most through real projects, real data, and a clear, practical learning system.

### CTA

**Explore our Programs**

### Visual

The section contains a large decorative grid / image visual.

The visual should feel like a culmination of the analytics-learning experience.

---

# 26. Footer

### Primary tagline

**Learn data analytics. Understand business. Make better decisions.**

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

### Footer structure

```text
------------------------------------------------
Learn data analytics.
Understand business.
Make better decisions.

Company              Support
About                Privacy Policy
Growth Partner       Terms of Service
Contact
FAQs
------------------------------------------------
```

Keep the footer minimal.

---

# 27. Components

## Button

Variants:

```text
Primary
Secondary
Text
```

Primary CTA:

* Rounded
* Solid background
* High contrast
* Medium/bold label
* Comfortable horizontal padding

---

## Course Card

Properties:

```text
title
category
progress
moduleCount
status
metadata
```

---

## Industry Card

Properties:

```text
industry
title
description
icon/image
```

---

## Progress Bar

Properties:

```text
percentage
status
label
```

Use rounded progress tracks.

---

## Metric Card

Properties:

```text
value
label
trend
supportingText
```

---

## FAQ Accordion

States:

```text
closed
hover
open
focus
```

---

# 28. Motion & Animation

Motion should feel subtle and purposeful.

### Hero

On load:

```text
Headline:
fade + translateY

Supporting copy:
fade + translateY

CTA:
fade + translateY

Dashboard:
fade + slight scale
```

Use staggered timing.

### Cards

On scroll:

```text
opacity: 0 → 1
transform: translateY(20px) → translateY(0)
```

### Statistics

Use count-up animation.

### Progress indicators

Animate from:

```text
0%
→
actual percentage
```

### FAQ

Use:

```text
height animation
opacity animation
icon rotation
```

### Hover

Cards:

```text
translateY(-2px)
border/background transition
```

Avoid dramatic 3D effects.

---

# 29. Responsive Behaviour

## Desktop: 1200px+

Use:

* Full navigation
* Two-column hero / visual composition
* Multi-column industry cards
* Dashboard cards displayed at full scale
* Large section spacing

## Tablet: 768–1199px

Use:

* Reduced typography
* 2-column cards
* Reduced horizontal spacing
* Navigation may remain desktop-style until breakpoint

## Mobile: <768px

Use:

* Hamburger navigation
* Hero stacked vertically
* Dashboard visuals scaled down
* Single-column industry cards
* Single-column learning journey
* Smaller display typography
* Reduced section padding
* Full-width CTA buttons where appropriate

---

# 30. Accessibility

### Contrast

All body text should meet WCAG AA contrast requirements.

### Keyboard

Every interactive:

* Button
* Link
* Accordion
* Navigation item

must have a visible focus state.

### Images

Use descriptive alt text.

Examples:

```text
Analytics dashboard showing course progress
```

```text
Learner working through analytics exercises
```

### Motion

Respect:

```css
prefers-reduced-motion: reduce;
```

Disable non-essential entrance and counter animations for users who request reduced motion.

---

# 31. Developer Architecture

Recommended component structure:

```text
App
│
├── Navigation
├── Hero
├── FoundationSection
│   ├── CoreProgramCard
│   └── SpecializationCards
├── GrowthPartnerSection
├── MetricsSection
├── CoreProgramSection
├── DecisionRoomSection
├── IndustryTrackSection
│   └── IndustryCard
├── HowItWorksSection
│   ├── CoreStep
│   ├── IndustryStep
│   └── CareerStep
├── FAQSection
│   └── FAQItem
├── CareerCTA
└── Footer
```

---

# 32. Content Integrity Notes

The current Framer page contains several apparent template remnants:

* “Qarin Dashboard”
* “Qarin captures leads...”
* “using Qarin”
* “sales process”
* “plans and integrations”
* “AI-powered features”

These should **not** be reproduced in the final AppsLevel production implementation unless intentionally required.

The underlying layout and interaction patterns can remain.

---

# 33. Core UX Journey

The landing page should make the user's journey immediately understandable:

```text
Discover AppsLevel
        ↓
Understand the Core Program
        ↓
Learn foundational analytics
        ↓
Unlock specialization
        ↓
Apply skills to real industries
        ↓
Build portfolio / experience
        ↓
Access career opportunities
        ↓
Advance your career
```

This progression is the central UX concept of the page.

---

# 34. Primary Conversion Goal

The primary CTA throughout the landing page is:

**Explore our Programs**

Secondary conversion paths:

* Explore Starter Lessons
* View all FAQs
* Contact us
* Growth Partner

The page should never overwhelm the user with competing CTAs.

---

# 35. Design Summary

AppsLevel should feel like:

> **A modern analytics career accelerator disguised as a clean SaaS learning platform.**

The strongest visual idea is the combination of:

**Education + Analytics UI + Real-world Projects + Career Outcomes**

The landing page should make visitors believe that AppsLevel doesn't simply teach analytics — it teaches them **how to think, apply, demonstrate and monetize analytical skills.**
