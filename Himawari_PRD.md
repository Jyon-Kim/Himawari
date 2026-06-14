# Himawari — 产品需求书 (PRD)

<!-- 请在此处粘贴完整产品需求书 --># 🌻 Himawari Product Requirements Document (Final v2.0)

## Product Name

🌻 Himawari

### Brand Slogan

Just You.

### Core Sentence

Every memory blooms here.

---

# 1. Product Vision

Himawari is not a dating app.

Himawari is not a parenting simulator.

Himawari is not a productivity tool.

Himawari is a private digital home for two people.

Its purpose is to preserve:

- Love
- Daily Life
- Memories
- Growth
- Family

The feeling should be:

"Welcome Home."

instead of:

"Welcome to the system."

---

# 2. Core Philosophy

## Sunflower

The soul of Himawari.

Inspired by a sunflower artwork gifted between the couple.

Meaning:

私はあなただけを見つめる

(I only look at you.)

Sunflowers must appear throughout the website as a subtle emotional symbol.

Never overused.

Never childish.

Never cartoonish.

Elegant and warm.

---

# 3. Users

Only two permanent users exist.

Example:

M
J

The system is designed exclusively for two people.

No public profiles.

No social features.

No followers.

No sharing to outsiders.

---

# 4. Identity Principle

This is one of the most important rules.

The website must NEVER define users as:

- Father
- Mother
- Dad
- Mom
- 爸爸
- 妈妈

System UI must always use:

Display Name

Examples:

M
J

or

custom nicknames chosen by users.

Even after becoming parents, users remain themselves first.

The website records people, not roles.

---

# 5. Little One Perspective Rule

Different from system UI.

When Little One generates stories or memories:

Little One may refer to users as:

爸爸
妈妈

or

Dad
Mom

because those stories are written from the child's perspective.

Example:

Today Dad helped me build blocks.

Mom read me a bedtime story.

This is allowed only inside Little One narratives.

Never in system UI.

---

# 6. Design Language

Combination of:

- Apple Human Interface
- Notion
- Between
- Pinterest
- Modern Journal Design

Keywords:

Warm
Soft
Elegant
Premium
Emotional
Minimal

Avoid:

Dashboard
Admin Panel
Task Manager
Productivity App

---

# 7. Color System

Background:

#FFFDF7

Primary:

#E8B931

Secondary:

#AAB69B

Text:

#4A4A4A

Accent:

#F7D96A

---

# 8. Typography

Logo:

Cormorant Garamond

Body:

Pretendard

Fallback:

Noto Sans KR
Noto Sans SC

---

# 9. Motion Design

Homepage background:

Slow floating sunflower petals.

Extremely subtle.

Maximum animation priority:

Calmness.

No flashy effects.

---

# 10. Technical Stack

Frontend:

Next.js 15
TypeScript
Tailwind CSS
Framer Motion

Backend:

Supabase

Storage:

Supabase Storage

Authentication:

Supabase Auth

Deployment:

Vercel

PWA Enabled

Responsive Design Required

Mobile First

Dark Mode Support

---

# 11. Main Navigation

Home

Story

Moments

Garden

Memories

Little One

---

# 12. Home

## Hero

🌻

Himawari

Just You.

---

Random daily quote.

Examples:

Today is another day I miss you.

The sun is shining beautifully today.

A new sunflower has bloomed.

---

## Couple Section

Display:

M ♥ J

Relationship Days Counter

Automatically calculated.

---

## Today's Mood

Two cards.

My Mood

Partner Mood

Editable.

---

## Recent Stories

Latest 3 diary entries.

Journal style cards.

---

## Recent Photos

Pinterest-style masonry layout.

---

## Notes

Small sticky-note style messages.

Examples:

早点睡觉

辛苦啦

想你了

---

# 13. Story

Shared journal.

Design should feel like reading a notebook.

Support:

- Title
- Content
- Photos
- Date
- Tags

Timeline view.

Search support.

Markdown support.

---

# 14. Moments

Pinterest-style masonry gallery.

Categories:

Daily
Travel
Food
Sunflower
Screenshots

Support:

Upload
Delete
Fullscreen

Photo caption support.

---

# 15. Garden

Most emotional feature.

No points.

No XP.

No levels.

Only sunflowers.

Every sunflower represents a memory.

Sources:

Diary
Mood
Photo
Message

Clicking a sunflower opens the memory it came from.

Example:

2026.06.10

一起去吃烤肉。

Garden = Love Visualization.

---

# 16. Memories

Automatic timeline.

Grouped by year.

Examples:

First Trip

First Christmas

First New Year

First Birthday Together

Supports:

Timeline View

Album View

---

# 17. Little One

## Unlock Date

2026.10.23

Before unlock:

Only show:

🌱

Click:

"正在等待与你们相遇"

2026.10.23

No large card.

No parenting UI.

Only a quiet seed.

---

# 18. Little One Birth

On unlock date:

System randomly chooses:

50% Boy

50% Girl

Users do not know beforehand.

Gender is permanently locked.

---

# 19. Little One Growth

Formula:

Age Progress

=

Time 70%

+

Happiness 30%

Base:

90 days ≈ 1 year

Higher happiness:

Faster growth

Lower happiness:

Slightly slower growth

---

# 20. Happiness System

Diary +3

Photo +2

Message +1

Mood +1

Used internally.

Not displayed as score.

---

# 21. Hidden Personality System

Randomly generated at birth.

Traits:

Curiosity
Kindness
Creativity
Courage
Social

Hidden from users.

Only expressed through events.

---

# 22. Dynamic Event Engine

Events must not be fixed scripts.

Generate based on:

Age
Traits
Recent Photos
Recent Diaries
Season
Korean Holidays

Example:

Many sunflower photos:

"我画了一片向日葵花田。"

Many travel photos:

"我想看看更远的地方。"

---

# 23. Korean Holiday System

Default culture setting:

Korean

Supported holidays:

어린이날 (May 5)

어버이날 (May 8)

설날

추석

크리스마스

Holiday banners appear automatically.

---

# 24. Authentication

User 1 creates family.

User 2 joins using invitation code.

Family size fixed:

2 users only.

---

# 25. Database Schema

Required tables:

users

couples

mood_records

diaries

photos

messages

anniversaries

garden_stats

memories

little_one

little_one_traits

little_one_growth

little_one_events

holiday_events

---

# 26. Final Emotional Goal

The website should feel like:

A home.

A journal.

A memory box.

A sunflower garden.

Never a management system.

Whenever users open Himawari, they should feel:

🌻 Himawari

Just You.
