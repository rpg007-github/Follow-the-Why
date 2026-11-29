window.LESSONS = window.LESSONS || {};
window.LESSONS.a5q16 = {
title: "Why does hemoglobin let go of oxygen where muscle needs it?",
blocks: [
{p:"Hemoglobin has a job that sounds contradictory. In the lungs it has to grab oxygen tightly. In a working muscle a second later it has to let go. A protein that holds tightly doesn't usually let go easily, and one that lets go easily doesn't usually grab well. So how does one molecule do both? The answer is that hemoglobin reads its surroundings, and a hard working muscle sends exactly the signals that make it release."},

{h:"Fundamentals"},
{q:"Where in hemoglobin does oxygen actually bind?",
 a:"To an iron atom at the center of a heme group, a flat ring structure tucked inside each of the four protein chains. The iron is in the ferrous form, Fe<sup>2+</sup>. Binding oxygen doesn't normally change it to Fe<sup>3+</sup>. If the iron does get oxidized to Fe<sup>3+</sup>, the molecule is called methemoglobin and it can't carry oxygen. The protein around the heme helps keep the iron in the right state."},
{q:"An oxygen dissociation curve plots percent saturation against the partial pressure of oxygen. What does a shift of the curve to the right mean?",
 a:"At any given oxygen pressure, hemoglobin is holding less oxygen. In other words, its affinity has dropped, so it lets go more easily. A left shift means higher affinity, holding on more tightly. A useful number is P<sub>50</sub>, the oxygen pressure at which hemoglobin is half saturated. A right shift raises P<sub>50</sub>. For normal adult hemoglobin it's around 26 to 27 mmHg."},
{q:"In the lungs the oxygen pressure is about 100 mmHg. In resting tissue it's about 40, and in hard working muscle it can drop much lower. How does the shape of the curve help?",
 a:"At 100 mmHg the curve is flat and near the top, so hemoglobin loads almost fully, and even a moderate drop in lung oxygen barely changes loading. In the 20 to 40 range the curve is steep, so a small drop in oxygen pressure releases a lot of oxygen. Muscle that's using oxygen fast lowers its own oxygen pressure and pulls more off just by doing so. That steep middle comes from cooperativity between hemoglobin's four subunits."},
{q:"What does a working muscle produce that a resting one produces less of?",
 a:"More carbon dioxide, from the Krebs cycle running faster. More acid, meaning more H+, from carbon dioxide and, during intense effort, from glycolysis. And more heat. All three of these shift the hemoglobin curve to the right, so hemoglobin lets go of more oxygen exactly where those signals are strongest."},

{q:"Does a red blood cell use any of the oxygen it carries?",
 a:"No. Mature red blood cells have no mitochondria, so they make their ATP by glycolysis alone. That's a nice design: the carrier doesn't eat the cargo. It also means red blood cells make lactate, and it's where 2,3 BPG comes from, since it's made from a glycolysis intermediate."},

{h:"Connecting the courses"},
{q:"From General Chemistry: carbon dioxide reacts with water to make carbonic acid, which gives H+ and bicarbonate. Why does that matter inside a red blood cell?",
 a:"Red blood cells are packed with carbonic anhydrase, which speeds that reaction enormously. So carbon dioxide arriving from muscle is quickly turned into H+ and bicarbonate right next to the hemoglobin. Le Chatelier's principle runs it forward in the tissues where carbon dioxide is high, and backward in the lungs where carbon dioxide is breathed off. The H+ made in tissues is what lowers hemoglobin's affinity."},
{q:"How does H+ lower hemoglobin's affinity for oxygen? This is called the Bohr effect.",
 a:"Hemoglobin has two main shapes. The T state, for tense, has lower affinity and is favored without oxygen. The R state, for relaxed, has higher affinity. Certain histidine side chains have pKa values near the pH of blood, so small changes in pH change whether they carry a positive charge. When protonated, they form salt bridges, ionic attractions, that hold the T state together. More H+ means more of those bridges, more T state and more oxygen released. When hydrogen moves, count the electrons: this is H+, a bare proton with no electrons, so it's acid base chemistry, not redox."},
{q:"Carbon dioxide also binds hemoglobin directly. Where, and with what effect?",
 a:"It reacts with the free amino groups at the start of each protein chain, forming carbamino groups. That adds negative charge and also favors the T state, releasing oxygen. And the effect runs both ways: hemoglobin that has released oxygen binds H+ and carbon dioxide better. That's the Haldane effect, and it helps blood carry carbon dioxide away from tissues and dump it in the lungs."},
{q:"Red blood cells contain 2,3 bisphosphoglycerate, or 2,3 BPG, made from a glycolysis intermediate. Where does it bind and what does it do?",
 a:"It binds in a central cavity between the four chains, but only in the T state, because that cavity narrows in the R state and squeezes it out. It's very negatively charged and binds positively charged side chains lining the cavity. By stabilizing the T state, it shifts the curve right and helps unload oxygen. Hemoglobin stripped of 2,3 BPG holds oxygen so tightly that it would release very little in tissues."},
{p:"So, hemoglobin isn't choosing where to unload. The tissue changes the chemistry around it, and the protein's shape responds. Structure begets function, and here the environment changes the structure."},

{h:"Predicting new cases"},
{q:"A person moves to high altitude, where the air holds less oxygen. Over days, their red blood cells make more 2,3 BPG. Why would lowering hemoglobin's affinity help when oxygen is scarce?",
 a:"At first it sounds backward. But the flat top of the curve means loading in the lungs drops only modestly, while the right shift lets hemoglobin release more of what it carries in tissues. Over time the body also makes more red blood cells. This is a case where the obvious answer, \"hold on tighter when oxygen is scarce,\" is tempting but misses that delivery is what tissues need."},
{q:"Fetal hemoglobin binds 2,3 BPG weakly. Predict its curve compared with the mother's, and why that helps the fetus.",
 a:"Shifted left: higher affinity, because less 2,3 BPG is stabilizing the T state. In the placenta, fetal blood can pull oxygen from maternal blood, because at the same oxygen pressure the fetal hemoglobin wants it more. The fetus has its own way of unloading in its tissues, since its curve still has a steep region."},
{q:"Carbon monoxide binds the heme iron about 200 times more tightly than oxygen. Predict two separate ways it starves tissues of oxygen.",
 a:"First, sites occupied by carbon monoxide can't carry oxygen. Second, carbon monoxide bound to some subunits pushes the whole molecule toward the R state, so the oxygen still bound is held more tightly and isn't released in tissues. The curve shifts left. The second effect is the one students forget, and it's why even partial carbon monoxide poisoning is so dangerous."},
{q:"Myoglobin, the oxygen storage protein in muscle, has one subunit and a hyperbolic curve with a P<sub>50</sub> far lower than hemoglobin's. Why does that make sense for its job?",
 a:"Myoglobin sits inside muscle cells, at low oxygen pressure, and its job is to hold oxygen and pass it on to mitochondria. Its higher affinity lets it take oxygen from hemoglobin. It doesn't need to respond to H+ or 2,3 BPG, because it isn't delivering across the body. It only gives up its oxygen when muscle oxygen pressure gets very low, as in intense contraction."},

{q:"In methemoglobin, the heme iron has been oxidized from Fe<sup>2+</sup> to Fe<sup>3+</sup>. Follow the electrons and predict the effect on oxygen delivery.",
 a:"The iron has lost an electron, and something oxidizing in the cell caught it. Fe<sup>3+</sup> can't bind oxygen, so those sites carry nothing. Like carbon monoxide, it also tends to make the remaining normal sites hold oxygen more tightly, shifting the curve left. Red blood cells have an enzyme system that uses NADH to hand electrons back to the iron and keep most of it as Fe<sup>2+</sup>."},

{h:"MCAT level"},
{mcat:{passage:"Blood samples are equilibrated at several oxygen pressures under four conditions: normal pH and carbon dioxide; lower pH; higher carbon dioxide; and normal pH with blood that had been stored long enough for 2,3 BPG levels to fall. The P<sub>50</sub> rises in the low pH and high carbon dioxide samples, and falls in the stored blood sample. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which condition shifts the curve to the left?",
  choices:["A. Low pH","B. High carbon dioxide","C. Stored blood with low 2,3 BPG","D. Higher temperature"],
  a:"C. A lower P<sub>50</sub> means higher affinity, a left shift. With less 2,3 BPG, less is stabilizing the T state. A, B and D all shift the curve right. D isn't in the experiment, but temperature works the same way as acid and carbon dioxide."},
 {q:"Why does low pH raise the P<sub>50</sub>?",
  choices:["A. H+ oxidizes the heme iron","B. Protonated histidines form salt bridges that stabilize the T state","C. H+ competes with oxygen for the iron","D. Low pH denatures hemoglobin"],
  a:"B. Protonation adds positive charges that form ionic bonds holding the low affinity shape. A is wrong because H+ has no electrons to transfer; this isn't redox. C is wrong because H+ binds side chains, not the oxygen binding site."},
 {q:"A patient receives a large transfusion of stored blood. Which concern is most directly supported by the passage?",
  choices:["A. The transfused blood will load less oxygen in the lungs","B. The transfused hemoglobin will release oxygen less readily in tissues at first","C. Stored blood carries more carbon dioxide","D. Hemoglobin has four subunits"],
  a:"B. Low 2,3 BPG means a left shift, so oxygen is held more tightly and released less easily until the cells rebuild their 2,3 BPG. D is the trap: it's true, but it doesn't address the question. A is backward, since a left shift doesn't reduce loading in the lungs."},
 {q:"Discrete question. Arterial blood is about 97 percent saturated and venous blood leaving resting muscle is about 75 percent saturated. During exercise, venous saturation from that muscle drops to 40 percent. By what factor did oxygen unloading per volume of blood increase?",
  choices:[],
  a:"About 2.6 times. At rest, unloading is 97 minus 75, which is 22 percentage points. During exercise it's 97 minus 40, which is 57. Then 57 divided by 22 is about 2.6. That's before counting the increase in blood flow, which multiplies delivery further."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why hemoglobin releases oxygen where muscle needs it.",
 a:"Hemoglobin can switch between a shape that grips oxygen tightly and a shape that lets it go. In the lungs, where oxygen is plentiful, it loads up. A hard working muscle makes carbon dioxide, acid and heat, and all three push hemoglobin toward its letting go shape. The muscle also uses oxygen so fast that oxygen levels drop, which pulls more off. So hemoglobin delivers the most oxygen exactly where the work is happening, without needing any instructions."},
{p:"<b>Notice what we did.</b> We asked what's different about the place where the protein needs to act. When a protein behaves differently in two places, look at what the two environments are doing to its shape."}
]};
