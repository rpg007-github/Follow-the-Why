window.LESSONS = window.LESSONS || {};
window.LESSONS.a6q11 = {
title: "Why do mitochondria have two membranes?",
blocks: [
{p:"Most organelles are wrapped in a single membrane: the lysosome, the Golgi, the endoplasmic reticulum. But the mitochondrion has two, an outer one and an inner one, and they're very different from each other. Why would a cell put a wall inside a wall? Part of the answer is about function, and part of it is about history, a story that goes back well over a billion years. Let's work out both."},

{h:"Fundamentals"},
{q:"What's the difference between the outer and the inner mitochondrial membrane?",
 a:"The outer membrane is leaky. It's full of large pores, made by proteins called porins, that let ions and small molecules pass freely. The inner membrane is tight. It holds the electron transport chain and ATP synthase, and it's nearly impermeable to protons and most ions, so anything crossing it needs a specific transporter. Same lipid bilayer idea, very different jobs."},
{q:"Here's the question you should be asking. Which membrane holds the proton gradient, and why does that tell you which one matters for ATP?",
 a:"The inner one. The chain pumps protons from the matrix into the intermembrane space. The outer membrane can't hold a proton gradient because its pores let small things through. So the space between the membranes ends up chemically similar to the cytosol for small molecules, and the real wall for making ATP is the inner membrane. Students often think the gradient is across the outer membrane. It isn't."},
{q:"What's special about the lipids of the inner membrane?",
 a:"It's rich in an unusual lipid called cardiolipin, which has four fatty acid tails instead of the usual two. Cardiolipin helps hold the chain's protein complexes together and helps keep the membrane tight to protons. It's also a lipid typical of bacterial membranes, which is a clue we'll come back to."},
{q:"So if the outer membrane is leaky, why have it at all?",
 a:"Honestly, part of the reason is history, and part is function. The functional reasons include creating a separate space between the membranes where certain proteins are kept, giving a surface for contact with other organelles, and serving as the entry point for proteins coming in. Let's look at the history first, because it explains the shape."},
{q:"What's the endosymbiotic theory?",
 a:"It's the idea, now very well supported, that mitochondria descend from free living bacteria that were engulfed by an ancestral cell and became permanent partners. The bacterium's own plasma membrane became the inner membrane. The outer membrane is thought to have come at least in part from the bacterium's outer layer, with later changes from the host. So the two membranes are, in large part, a fingerprint of the merger."},

{p:"So the inner membrane does the work, and the outer membrane is a mix of history and new jobs. Now let's test that against other evidence."},

{h:"Connecting the courses"},
{q:"What other evidence, besides two membranes, points to bacterial ancestors?",
 a:"Mitochondria have their own small, circular DNA, like a bacterial chromosome. They have their own ribosomes, which resemble bacterial ribosomes more than the ones in your cytosol. They divide by splitting in two, like bacteria. And their inner membrane uses cardiolipin and an electron transport chain much like those of certain bacteria. Each fact alone could be a coincidence. Together, they make a strong case."},
{q:"Chloroplasts also have two membranes. What does that suggest?",
 a:"The same kind of story: chloroplasts descend from photosynthetic bacteria, cyanobacteria, that were engulfed by an ancestral plant cell. They also have circular DNA and bacterial like ribosomes. Inside, they have a third membrane system, the thylakoids, where light driven electron transport builds a proton gradient. The rule holds: a gradient needs a tight membrane."},
{q:"Some bacteria, called Gram negative bacteria, also have two membranes. How do they compare?",
 a:"Remarkably similar. Gram negative bacteria have a tight inner plasma membrane that holds their electron transport chain and proton gradient, and a leaky outer membrane full of porins. The layout of a tight inner wall and a porous outer wall is a pattern both systems share, which fits the idea that mitochondria came from bacteria."},
{q:"Your mitochondrial DNA encodes only a handful of proteins, 13 in humans, all parts of the chain or ATP synthase. Where do the rest come from, and how do they get in?",
 a:"Most mitochondrial proteins, well over a thousand, are encoded in the nucleus, made in the cytosol and imported. They carry an address tag, often at the front of the protein, that is recognized by import machinery. A complex in the outer membrane, called TOM, brings them through the outer membrane, and a separate complex, called TIM, threads them through the inner one. Two walls need two sets of doors."},
{q:"Why is mitochondrial DNA inherited only from your mother?",
 a:"Mitochondria in the egg are passed to the embryo. Sperm mitochondria that enter at fertilization are usually destroyed. So mitochondrial DNA, and diseases caused by mutations in it, pass down the maternal line. That's why mitochondrial DNA is useful for tracing ancestry through mothers."},

{h:"Predicting new cases"},
{q:"Cytochrome c is a small protein that carries electrons from complex III to complex IV. It lives in the intermembrane space. Predict what happens if the outer membrane is punctured and cytochrome c escapes into the cytosol.",
 a:"The cell begins apoptosis, programmed cell death. In the cytosol, cytochrome c helps assemble a complex that activates caspases, enzymes that take the cell apart in an orderly way. Proteins of the Bcl 2 family control whether the outer membrane gets permeabilized. So the space between the two membranes is a holding room for a signal of life and death, which gives the outer membrane a real job beyond history."},
{q:"Some antibiotics work by blocking bacterial ribosomes. Predict a possible side effect if a drug like that is taken for a long time.",
 a:"It might also slow protein synthesis in mitochondria, because mitochondrial ribosomes resemble bacterial ones. That could weaken the electron transport chain and make cells lean more on glycolysis, which raises lactate. Long courses of linezolid, an antibiotic that targets bacterial ribosomes, have been linked to lactic acidosis, and this mechanism is thought to be part of the reason."},
{q:"A mutation makes the inner membrane leaky to protons. Predict what happens to ATP and heat.",
 a:"ATP production falls, because protons leak back without passing through ATP synthase. The chain keeps running and burning fuel, so the energy comes out as heat. The cell's fuel use rises while ATP output drops. A leaky outer membrane wouldn't do this, but a leaky inner membrane does. That tells you again where the important wall is."},
{q:"Is it true everywhere? A red blood cell has no mitochondria at all. What does it give up and what does it gain?",
 a:"It gives up most of its ATP making power, since glycolysis alone yields only 2 ATP per glucose. It gains space for hemoglobin and doesn't use the oxygen it carries. It also can't undergo apoptosis through the mitochondrial pathway, so aging red cells are removed mostly by the spleen instead."},

{h:"MCAT level"},
{mcat:{passage:"Mitochondria are treated with a mild detergent that disrupts the outer membrane but leaves the inner membrane intact. Afterward, cytochrome c is found in the surrounding solution. Oxygen use with NADH linked fuel falls, but adding cytochrome c back to the solution restores it. The inner membrane still holds a proton gradient. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does oxygen use fall after the detergent treatment?",
  choices:["A. Cytochrome c, needed to carry electrons from complex III to IV, has escaped","B. The proton gradient has collapsed","C. Complex IV has been destroyed","D. NADH can no longer reach complex I"],
  a:"A. Cytochrome c sits in the intermembrane space, so losing the outer membrane lets it diffuse away, and electrons stall at complex III. B contradicts the passage, which says the inner membrane still holds a gradient. C is ruled out, because adding cytochrome c back restores oxygen use."},
 {q:"What does the experiment show about the role of the outer membrane?",
  choices:["A. It keeps intermembrane space proteins close to the inner membrane","B. It holds the proton gradient","C. It contains the electron transport chain","D. It is impermeable to small ions"],
  a:"A. The outer membrane encloses a space where proteins like cytochrome c are kept. B and C describe the inner membrane. D is false, since the outer membrane is porous."},
 {q:"A student says, \"Mitochondria descend from engulfed bacteria.\" How does this relate to the experiment?",
  choices:["A. True, but it doesn't explain why oxygen use fell","B. False, because mitochondria arose from the nucleus","C. It is the best explanation of the results","D. False, because mitochondria have only one membrane"],
  a:"A. The statement is well supported and explains why mitochondria have two membranes, but the result here is explained by losing cytochrome c. True, but doesn't answer the question. B and D are false."},
 {q:"Discrete question. A woman carries a mitochondrial DNA mutation in all her mitochondria, and her husband does not. What fraction of their children would be expected to inherit the mutation, and what if the father carried it instead?",
  choices:[],
  a:"Essentially all of their children would inherit it from her, because mitochondria pass through the egg. If only the father carried it, essentially none would, because sperm mitochondria are usually destroyed. Real cases are messier: when a mother has a mix of normal and mutant mitochondria, the fraction passed to each child varies, and how severe a disease is can vary too."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why mitochondria have two membranes.",
 a:"Mitochondria came from bacteria that moved into an ancestral cell long ago, and the two membranes are partly a leftover of that merger. The inner membrane is tight and holds the proton gradient that powers ATP synthase, so it's where the energy work happens. The outer membrane is leaky, full of pores, so it can't hold a gradient. But it creates a separate space between the two membranes that holds proteins like cytochrome c, which can trigger cell death if released. So the inner wall does the energy job, and the outer wall guards a room with its own important contents."},
{p:"<b>Notice what we did.</b> We asked two kinds of why: what the structure does now, and where it came from. In biology, some features are explained by function, some by history, and many by both."}
]};
