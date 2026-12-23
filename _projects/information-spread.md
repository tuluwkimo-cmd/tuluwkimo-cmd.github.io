---
title: Academic Information Spread and Network Analysis
order: 6
category: Mathematical modelling · Research
resume: Surveyed 50 students at Ifa Boru, applied logistic-growth modelling with least-squares fitting, and designed a three-level notification plan.
facts:
- label: Students surveyed
  value: '50'
- label: Model
  value: Logistic growth
- label: Fitting
  value: Least squares
- label: Outcome
  value: Three-level plan
summary: How do Telegram alerts change the way students study? A survey, a model and a plan.
group: research
cover: art/network.svg
cover_note: Illustration
cover_alt: Illustration of a message spreading through a network
demo: logistic
tags:
- Mathematical modelling
- Least squares
- Survey
why: I wanted to know how Telegram notifications affect the way students study.
how:
- Surveyed 50 students.
- Modelled the spread with logistic growth, fitted by least squares.
- Designed a three-level notification plan for study periods.
---
## The question

At Ifa Boru Special Boarding School I studied how Telegram notifications affected students' study habits.

## Method

1. **Survey.** I surveyed 50 students.
2. **Model.** I described the spread with logistic growth.
3. **Fit.** I fitted the model using least squares.
4. **Design.** I designed a three-level notification plan for study periods.

## The model

Information moves quickly while many people have not yet heard it, and slows as fewer are left to reach. Logistic growth captures that shape:

<div class="equation">
<math display="block" aria-label="d P by d t equals r P times the quantity 1 minus P over K"><mrow><mfrac><mrow><mi>d</mi><mi>P</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mo>=</mo><mi>r</mi><mi>P</mi><mrow><mo>(</mo><mn>1</mn><mo>&#8722;</mo><mfrac><mi>P</mi><mi>K</mi></mfrac><mo>)</mo></mrow></mrow></math>
</div>

Here *P(t)* is the number reached by time *t*, *r* is how fast the information spreads, and *K* is the ceiling it approaches. Solving the equation gives:

<div class="equation">
<math display="block" aria-label="P of t equals K divided by 1 plus A times e to the minus r t, where A equals K minus P zero, over P zero"><mrow><mi>P</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><mfrac><mi>K</mi><mrow><mn>1</mn><mo>+</mo><mi>A</mi><msup><mi>e</mi><mrow><mo>&#8722;</mo><mi>r</mi><mi>t</mi></mrow></msup></mrow></mfrac><mo>,</mo><mspace width="1em"></mspace><mi>A</mi><mo>=</mo><mfrac><mrow><mi>K</mi><mo>&#8722;</mo><msub><mi>P</mi><mn>0</mn></msub></mrow><msub><mi>P</mi><mn>0</mn></msub></mfrac></mrow></math>
</div>

## Fitting it to observations

Least squares chooses the parameters that make the gap between the observations and the curve as small as possible, by minimising:

<div class="equation">
<math display="block" aria-label="S equals the sum over i of the square of P i minus P of t i"><mrow><mi>S</mi><mo>=</mo><munder><mo>&#8721;</mo><mi>i</mi></munder><msup><mrow><mo>[</mo><msub><mi>P</mi><mi>i</mi></msub><mo>&#8722;</mo><mi>P</mi><mo>(</mo><msub><mi>t</mi><mi>i</mi></msub><mo>)</mo><mo>]</mo></mrow><mn>2</mn></msup></mrow></math>
</div>

<figure class="curve">
<svg viewBox="0 0 600 260" role="img" aria-label="An S-shaped curve that starts slowly, rises steeply and levels off below a ceiling K">
<path class="axis" d="M50 20V220H585"/>
<path class="ceiling" d="M50 50H585"/>
<path class="line" d="M50 214.5L76.5 211.2L103 205.9L129.5 197.9L156 186.4L182.5 170.9L209 151.8L235.5 130.8L262 110.3L288.5 92.5L315 78.6L341.5 68.6L368 61.8L394.5 57.3L421 54.5L447.5 52.8L474 51.7L527 50.6L580 50.2"/>
<text x="58" y="42">K, the ceiling</text>
<text x="8" y="28">P(t)</text>
<text x="530" y="244">time t</text>
</svg>
<figcaption>The shape of a logistic curve. An illustration of the model, not survey data.</figcaption>
</figure>

## Limits

A survey of 50 students at one school describes that group. It is a starting point, not a general law, and a smooth curve can fit a small dataset and still tell the wrong story.

## Open questions

- Would study habits measurably change if the notification plan were followed?
- Which notices are urgent enough to interrupt study?
- Does the same shape appear in other schools?
