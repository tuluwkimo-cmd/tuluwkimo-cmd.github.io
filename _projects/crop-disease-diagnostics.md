---
title: Crop-Disease Leaf Diagnostics
order: 1
category: AI · Machine learning · Agriculture
resume: 'Coffee leaf disease classifier (PyTorch, MobileNetV2): 400+ annotated images, 93.5% model accuracy, tested with 15 farmers with 88% field diagnostic precision.'
facts:
- label: Images annotated
  value: 400+
- label: Model accuracy
  value: 93.5%
- label: Farmers in testing
  value: '15'
- label: Field diagnostic precision
  value: 88%
links:
- label: Code for the later Android app
  url: https://github.com/tuluwkimo-cmd/crop-disease-leaf-diagnostics
- label: Download that app
  url: https://github.com/tuluwkimo-cmd/crop-disease-leaf-diagnostics/releases/latest
gallery_title: Screenshots
gallery_note: From the later public Android app, not the original classifier.
gallery:
- src: leaf-home.webp
  alt: Home screen
- src: leaf-scan.webp
  alt: Choosing the crop and taking a photo
- src: leaf-result.webp
  alt: A result with its confidence score
- src: leaf-not-sure.webp
  alt: Not confident
  so it says to consult an expert: null
- src: leaf-refused.webp
  alt: Refusing a leaf it does not support
- src: leaf-library.webp
  alt: Disease library
summary: A coffee leaf disease classifier that learned to say "ask an agronomist" when it is not sure.
group: ai
featured: true
cover: cover-leaf.webp
cover_note: Screens from the later public app
demo: confidence
cover_alt: Three screens of the leaf diagnostics app
tags:
- PyTorch
- MobileNetV2
- Computer vision
- Responsible AI
why: A farmer can see that a coffee leaf is unwell. Knowing what it is often needs an expert who is not nearby, so I built a classifier to help with that first question.
how:
- 'I annotated more than 400 coffee leaf images and trained MobileNetV2 in PyTorch: 93.5% accuracy.'
- In testing with 15 farmers, field diagnostic precision was 88%.
- After an agronomist caught a mistake, I made it advise consulting one when it is not confident enough.
---
## The problem

A farmer can see that a coffee leaf is unwell. Knowing what it is, and what to do next, often needs an expert who is not nearby. I wanted to find out how far a small model could help with that first question from a single photograph.

## Methodology

<figure class="story-art">
<img src="{{ '/assets/img/art/code.svg' | relative_url }}?v={{ site.time | date: '%s' }}" alt="Illustration of training code and a neural network reading a coffee leaf" width="1600" height="900" loading="lazy">
<figcaption>Illustration of the approach</figcaption>
</figure>

I developed this project independently.

1. **Annotation.** I annotated more than 400 coffee leaf images.
2. **Model.** I trained a classifier in PyTorch using MobileNetV2, a compact convolutional network designed to run on modest hardware.
3. **Evaluation.** The model reached 93.5% accuracy.
4. **Field testing.** I tested the system with 15 farmers and measured 88% field diagnostic precision.
5. **Revision.** A misclassified case changed how the system answers.

## Field testing

Accuracy on a dataset and precision in the field answer different questions. The first asks how the model does on images like those it learned from. The second asks how often its diagnosis holds up where people actually use it. Testing with farmers was how I saw the difference.

## The case that changed the system

An agronomist identified a case the model had misclassified. Technical accuracy had not guaranteed real-world reliability. A wrong answer given with confidence can send someone toward the wrong action, and the person receiving it has no way to tell.

I improved the system so that when its confidence was not sufficient, it advised the user to consult an agronomist.

## Limitations and responsible use

- A confidence score is not proof. A model can be confident and wrong.
- It can only recognise conditions it has been trained on.
- A few hundred images and 15 farmers make a small study. The results are encouraging, not general.
- An agronomist's judgement comes first. The software is there to support it.

## A later public app

A later, separate Android app carries the same idea further. It covers coffee and common bean leaves, works offline, and can answer "not sure" or "cannot judge". It has its own model (MobileNetV2 features with a small trained head, run through ONNX Runtime) trained on public datasets, so the figures at the top of this page do not describe it. These are its own results, on photos not used in training:

| Test set | Photos | Accuracy if forced to answer | How often it answers | Correct when it answers | Confidently wrong |
|---|---|---|---|---|---|
| Coffee, studio (BRACOL) | 271 | 82.7% | 51.3% | 97.8% | 1.1% |
| Bean, field (iBean, Uganda) | 128 | 94.5% | 72.7% | 100.0% | 0.0% |
| Coffee, field (RoCoLe, Ecuador) | 417 | 85.9% | 58.8% | 93.5% | 3.8% |

None of its data was collected in Ethiopia. Data sources: BRACOL, JMuBEN, RoCoLe and PlantDoc (CC BY 4.0) and iBean (MIT). The small leaf picture on this site comes from BRACOL.

## Next

- Test on photographs from Ethiopian fields, with labels confirmed by agronomists.
- Give the guidance in Afaan Oromo and Amharic.
- Learn which "I am not sure" messages farmers actually act on.
