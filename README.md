# Follow the Why

A free study site for biology majors. 200 core ideas in biology, each taught the way Professor Guttmann teaches in class: he asks a question, the student thinks about it, then opens his answer. Every topic climbs from the fundamentals to MCAT level.

Live site: https://rpg007-github.github.io/Follow-the-Why/

Part of the College Success Hub: https://rpg007-github.github.io/College-Success-Hub/

## How it works for a student

1. Open the page. There's no sign up and nothing to set up.
2. Pick one of the six Start here topics, or open any of the ten areas, or search all 200.
3. Read the lesson. At every question, think first, then open the answer.
4. Each lesson has five levels: Fundamentals, Connecting the courses, Predicting new cases, MCAT level, and Explain it in 60 seconds. It ends with a short note on the thinking move that unlocked the topic.

Nothing is scored, saved or sent anywhere. Everything runs in the student's browser.

## Files

```
index.html        The page and all of its code
questions.js      The 200 topics, grouped into ten areas
lessons/          One file per topic, such as lessons/eat.js
README.md         This file
```

There's no build step. GitHub Pages serves the files as they are. The page looks for each lesson in the lessons folder first and then in the main folder, so it works either way.

## Editing a lesson

Open its file in the lessons folder. Each lesson is a list of blocks:

```js
window.LESSONS = window.LESSONS || {};
window.LESSONS.eat = {
title: "Why do we eat?",
blocks: [
 {p:"A paragraph in my voice."},
 {h:"Fundamentals"},
 {q:"A question the student thinks about.", a:"My answer, with the reasoning."},
 {h:"MCAT level"},
 {mcat:{passage:"A short passage.", qs:[
   {q:"A question.", choices:["A. ...","B. ...","C. ...","D. ..."], a:"The answer, and why each tempting choice is wrong."}
 ]}}
]};
```

To find a topic's file, search questions.js for its title. The id next to it is the file name.

## Adding a new topic

Write a new file in the lessons folder following any existing one. Then add the topic to questions.js with a matching id, for example {t:"Why do we sweat?",id:"sweat"} for lessons/sweat.js.

## Writing rules

* Plain words first, then the formal term.
* Remind the student of the prerequisite fact before asking why it matters.
* At every redox step, say where the electrons go.
* Use only real disease connections, and never give medical advice.
* Write everything originally. Never copy textbook text.
* No dashes of any kind, and no course numbers.
* Professor Guttmann reviews every lesson.

## Accessibility and privacy

Built to WCAG 2.1 AA. Every control works by keyboard, focus is always visible, and the layout works on a phone and in light or dark mode. No accounts, no cookies, no trackers and no outside fonts.

## Notice

A free supplement to class, not a replacement for it, and not exam preparation. Written with AI assistance and reviewed by the author, but it may contain errors. Check it against your textbook and instructor. Disease connections are for learning only, and nothing here is medical advice. MCAT style practice only; not affiliated with or endorsed by the AAMC, any university, testing organization or publisher.
