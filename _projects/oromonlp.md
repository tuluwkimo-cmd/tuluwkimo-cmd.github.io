---
title: OromoNLP
order: 0.5
category: Language technology · Research
resume: 'Built OromoNLP, an open language toolkit for Afaan Oromo: a corpus of 1,772 Wikipedia articles and a spelling helper that found 77% of computer-generated long-vowel and double-consonant mistakes.'
facts:
- label: Articles collected
  value: 1,772
- label: Words studied
  value: 600,000+
- label: Test mistakes found
  value: 77%
- label: Cost to students
  value: Free
links:
- label: Try OromoNLP
  url: https://tuluwkimo-cmd.github.io/oromonlp/
gallery_title: Screenshots
gallery:
- src: oromonlp-spelling.webp
  alt: Spelling helper
- src: oromonlp-practice.webp
  alt: Practice quiz
- src: oromonlp-translation.webp
  alt: Translation check
summary: Spelling help, practice and text tools for Afaan Oromo, my home language.
group: research
featured: true
cover: cover-oromonlp.webp
cover_alt: The OromoNLP spelling helper highlighting two mistakes in Afaan Oromo sentences
tags:
- Natural language processing
- Afaan Oromo
- Spelling
- Python
why: I saw students confuse long vowels and double consonants, and I had met translations that handled Afaan Oromo badly.
how:
- A spelling helper that reads the words on either side of a mistake.
- A practice quiz made from real sentences.
- A checklist for spotting problems in translations.
---
## The problem

In written Afaan Oromo, a long vowel or a double consonant can change the meaning of a word. *Lafa* means earth and *laafaa* means soft. A simple spell checker cannot help when a mistake spells another real word.

## What it does

[OromoNLP](https://tuluwkimo-cmd.github.io/oromonlp/) runs in the browser. It suggests corrections for length mistakes, offers a practice quiz, checks translations for surface problems, and splits and counts text. What you type stays on your device.

## How well it works

In tests on computer-generated mistakes, reading the neighbouring words found 77% of them, compared with 64% for counting words alone. The mistakes were not collected from real writers. Two Afaan Oromo speakers have reviewed the project, but the test figures have not been checked by speakers.
