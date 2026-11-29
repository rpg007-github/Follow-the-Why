window.LESSONS = window.LESSONS || {};
window.LESSONS.a5q17 = {
title: "What is cooperativity?",
blocks: [
{p:"Most binding curves you've seen in biology are smooth hyperbolas. Add more ligand, the protein fills up, and it gradually levels off. Hemoglobin doesn't do that. Its curve is S shaped, starting slow, then shooting up, then leveling off. Something about the first oxygen makes the next ones easier. Why would a protein be built to change its mind as it fills up, and what does that buy the body?"},

{h:"Fundamentals"},
{q:"In plain words, what does cooperativity mean?",
 a:"Binding at one site changes how well the other sites on the same protein bind. In positive cooperativity, each ligand that binds makes the next one bind more easily. In negative cooperativity, each makes the next one harder. Hemoglobin is the classic case of positive cooperativity with oxygen. The formal word for a molecule that binds a protein is ligand."},
{q:"What does a protein need in order to show cooperativity?",
 a:"More than one binding site, and some way for the sites to communicate. Hemoglobin has four chains, two alpha and two beta, each with one heme, so four oxygen binding sites. The chains touch each other at interfaces held by noncovalent interactions, and that's where the message passes. Myoglobin has one chain and one site, so it can't be cooperative. Its curve is a plain hyperbola."},
{q:"Why does cooperativity give an S shaped curve?",
 a:"At low oxygen, the first oxygen binds a low affinity protein, so binding starts slowly. That's the flat bottom. Once one or two are bound, the protein has switched toward a high affinity form, so the rest bind quickly. That's the steep middle. At high oxygen, the sites are full, so the curve levels off. Put those three regions together and you get a sigmoid."},
{q:"A hyperbola and a sigmoid can have the same P<sub>50</sub>, the pressure at half saturation. Which one releases more oxygen between 100 mmHg in the lungs and 40 mmHg in tissues?",
 a:"The sigmoid. Its steep part sits right in the range tissues use, so a modest drop in oxygen pressure releases a big fraction of what's bound. A hyperbola with the same P<sub>50</sub> changes more gradually over that range, so it unloads less. Cooperativity turns binding into something more like a switch: mostly loaded here, much less loaded there."},

{q:"Is cooperativity about oxygen molecules helping each other?",
 a:"No, and that's a common misreading of the word. The oxygen molecules never touch each other. The protein does the cooperating: binding at one site changes the protein's shape, and the shape change reaches the other sites. The ligands only communicate through the protein."},

{h:"Connecting the courses"},
{q:"Physically, how does one subunit tell the others that oxygen arrived?",
 a:"In the deoxy state, the iron sits slightly out of the plane of the heme ring. When oxygen binds, the iron moves into the plane, pulling a histidine attached to it and the helix that histidine belongs to. That shift changes the contacts at the interfaces between subunits, breaking some salt bridges that held the low affinity T state together. The other subunits are pushed toward the high affinity R state. A tiny movement at one iron becomes a shape change across the whole molecule."},
{q:"There are two classic models for this. What's the difference between the concerted model and the sequential model?",
 a:"In the concerted model, all four subunits switch together: the whole molecule is either T or R, and binding oxygen tips the balance toward R. In the sequential model, each subunit changes shape when it binds, and that makes its neighbors more likely to change. Real hemoglobin shows features of both, and neither is a perfect description. That's an honest point: models are tools for thinking, not photographs."},
{q:"The Hill coefficient measures how cooperative binding is. For myoglobin it's 1. For hemoglobin it's about 3. What do these numbers mean, and what's the maximum for hemoglobin?",
 a:"A value of 1 means no cooperativity, independent sites. Greater than 1 means positive cooperativity, less than 1 means negative. The maximum possible equals the number of sites, so 4 for hemoglobin, which would mean all four bind at once with no partly filled forms. Hemoglobin's value of about 3 means it's strongly cooperative but not perfectly so. The common wrong answer is that a Hill coefficient of 3 means three oxygens bind. It's a measure of steepness, not a count."},
{q:"How does this connect to the allosteric enzymes you've seen, like phosphofructokinase 1?",
 a:"Same logic, different job. Cooperative enzymes with several subunits also give sigmoidal curves when you plot rate against substrate. The substrate itself acts like an allosteric activator for the other sites. And allosteric regulators work by tipping the balance between low and high activity shapes, just as H+ and 2,3 BPG tip hemoglobin toward the T state. Cooperativity and allostery are two faces of one idea: a multi subunit protein whose parts communicate."},
{p:"Okay, so the key insight is that cooperativity is about sensitivity. A cooperative protein responds sharply over a narrow range, and evolution puts that range where the action is."},

{h:"Predicting new cases"},
{q:"A mutant hemoglobin is locked in the R state. Predict its curve and what it does to oxygen delivery.",
 a:"The curve becomes closer to a hyperbola and shifts far left, because all sites are high affinity from the start. Loading in the lungs is fine, but in tissues it holds on and releases little. People with high affinity hemoglobin variants often make extra red blood cells, as the body senses poor delivery to tissues and responds by making more carriers."},
{q:"Carbon monoxide binds one or two heme sites in a hemoglobin molecule. Predict what happens to the oxygen bound at the other sites.",
 a:"It's held more tightly. Carbon monoxide at some sites pushes the molecule toward the R state, just as oxygen would, so the remaining sites gain affinity. The curve shifts left and loses some of its S shape. So carbon monoxide hurts in two ways: it takes up sites, and it stops the remaining oxygen from unloading."},
{q:"Calmodulin, a calcium sensor in many cells, binds four Ca<sup>2+</sup> ions cooperatively. Why would a calcium sensor benefit from cooperativity?",
 a:"Calcium signals rise sharply when channels open. A cooperative sensor stays mostly off at resting calcium and switches mostly on over a narrow rise, so the cell gets a clear on or off decision instead of a fuzzy, graded one. Is it true everywhere? Many signaling proteins use cooperative binding for this reason: it turns a gradual change in concentration into a sharp response."},
{q:"Would negative cooperativity ever be useful?",
 a:"Yes, in a different way. Negative cooperativity makes a protein respond over a very wide range of concentrations instead of a narrow one, because the first ligand binds easily and later ones need much more. That's useful when a cell needs to respond across a big range rather than switch. Some enzymes and receptors show it, though it's less common and less well understood than positive cooperativity."},

{q:"Predict what 2,3 BPG does to the S shape of hemoglobin's curve and to its position.",
 a:"It shifts the curve to the right by stabilizing the T state, so more oxygen is needed to flip hemoglobin to R. The curve stays S shaped, because the subunits still communicate. Regulators like 2,3 BPG, H+ and carbon dioxide mostly move the curve. Cooperativity gives it the shape."},

{h:"MCAT level"},
{mcat:{passage:"Two oxygen binding proteins are compared. Protein 1 has four subunits and an S shaped binding curve with a P<sub>50</sub> of 26 mmHg. Protein 2 has one subunit and a hyperbolic curve with a P<sub>50</sub> of 3 mmHg. When Protein 1 is separated into individual subunits, each subunit gives a hyperbolic curve with a much lower P<sub>50</sub> than the intact protein. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What best explains why separated subunits of Protein 1 lose the S shaped curve?",
  choices:["A. Separated subunits can no longer bind oxygen","B. Cooperativity depends on communication across subunit interfaces","C. Each subunit loses its heme","D. Separation raises the P<sub>50</sub>"],
  a:"B. Without the interfaces, there's no way for one site to influence another, so each behaves independently and gives a hyperbola. A and C contradict the data, since the subunits still bind. D is backward: the passage says the P<sub>50</sub> got lower."},
 {q:"Why are the separated subunits higher affinity than the intact protein?",
  choices:["A. Contacts between subunits in the intact protein stabilize a low affinity state","B. Separated subunits have more heme groups","C. The intact protein is denatured","D. Protein 2 has one subunit"],
  a:"A. In the intact protein, the interfaces hold the T state, which has low affinity. Remove them, and the subunits relax into a higher affinity form. D is the trap: it's a true statement from the passage, but it describes a different protein and doesn't answer the question."},
 {q:"Which protein is better suited to deliver oxygen from blood at 100 mmHg to tissue at 30 mmHg?",
  choices:["A. Protein 2, because its affinity is higher","B. Protein 1, because its steep region lies between those pressures","C. Both equally, since both are full at 100 mmHg","D. Protein 2, because it has fewer subunits"],
  a:"B. With a P<sub>50</sub> of 26, Protein 1 drops sharply between 100 and 30 mmHg. Protein 2, with a P<sub>50</sub> of 3, would still be nearly full at 30 mmHg and release very little. C is tempting because both do load well at 100 mmHg, but delivery is the difference between loading and unloading."},
 {q:"Discrete question. A protein's Hill coefficient is 0.6. What does that tell you?",
  choices:[],
  a:"It shows negative cooperativity. A value of 1 means independent sites. Above 1 means binding at one site makes the next easier. Below 1 means binding at one site makes the next harder, so the curve rises more gradually than a simple hyperbola and spreads its response over a wider range of concentrations."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what cooperativity is.",
 a:"Some proteins have several binding sites that can talk to each other. In cooperativity, when one site grabs its molecule, the protein changes shape so the other sites grab theirs more easily. Hemoglobin works this way with oxygen, with four sites in one molecule. That makes it act like a switch: mostly full in the lungs, and quick to unload in tissues where oxygen is lower. A one site protein can't do that, because there's no one else to talk to."},
{p:"<b>Notice what we did.</b> We asked what the shape of a curve tells you about the protein behind it. A hyperbola says independent sites; a sigmoid says the sites are talking. Reading a graph that way turns data into mechanism."}
]};
