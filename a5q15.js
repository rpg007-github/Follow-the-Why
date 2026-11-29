window.LESSONS = window.LESSONS || {};
window.LESSONS.a5q15 = {
title: "What is allosteric regulation?",
blocks: [
{p:"Your cells make ATP from glucose, and glycolysis is the first stretch of that road. Now imagine the cell already has plenty of ATP. If glycolysis kept running full speed, it would burn through glucose for nothing. So something has to tell the pathway to slow down. But ATP doesn't look anything like glucose. How can a molecule that doesn't fit the active site still control the enzyme? That's allosteric regulation, and it's how cells make decisions in seconds."},

{h:"Fundamentals"},
{q:"The word allosteric comes from Greek for \"other shape\" or \"other site.\" Other than what?",
 a:"Other than the active site. An allosteric regulator binds a separate pocket on the enzyme, called the allosteric site, and that binding changes the enzyme's shape in a way that changes the active site. The regulator never touches the substrate's seat. It reaches it from a distance, through the protein's structure."},
{q:"How can binding at one spot change a pocket somewhere else on the protein?",
 a:"A protein isn't a rigid rock. Its folded shape is held together by many weak noncovalent interactions, and those interactions are all connected. Binding a molecule at one site rearranges nearby contacts, which shifts a helix or a loop, which shifts the next part, until the active site is a little more or a little less able to bind substrate or do chemistry. Structure begets function, and here a change in structure is the signal."},
{q:"Can allosteric regulators turn enzymes up as well as down?",
 a:"Yes. An allosteric activator stabilizes the shape that works better. An allosteric inhibitor stabilizes the shape that works worse. The same enzyme can have both. A common way to picture it: the enzyme flips between a more active shape and a less active shape, and regulators bind one shape better than the other, so they tip the balance."},
{q:"Many allosteric enzymes are inhibited by the end product of their own pathway. Why is that a sensible design?",
 a:"It's feedback inhibition, like a thermostat. When the product piles up, it shuts off the first committed step, so the cell stops making what it already has enough of. When the product is used up, the brake comes off. Regulating the first committed step, rather than a later one, means the cell doesn't waste material building intermediates that will just sit there."},

{q:"How fast does allosteric regulation work compared with making new enzyme?",
 a:"Very fast, within seconds or less, because the regulator just binds and unbinds an enzyme that's already there. Making new enzyme takes transcription and translation, which takes hours. Cells use both: allostery for quick moment to moment control, gene expression for long term adjustment."},

{h:"Connecting the courses"},
{q:"In Biology I you met phosphofructokinase 1, the main control point of glycolysis. ATP is one of its substrates, yet high ATP inhibits it. How can both be true?",
 a:"ATP binds two different places. At the active site, ATP donates a phosphate to fructose 6 phosphate, so it's a substrate. At a separate allosteric site, ATP binds only when its concentration is high, and that stabilizes a less active shape. So at normal levels, ATP feeds the reaction. At high levels, it tells the enzyme the cell is already full of energy. AMP, which rises when the cell is low on energy, binds and relieves that inhibition."},
{q:"Do allosteric enzymes follow the hyperbolic Michaelis Menten curve you learned for simple enzymes?",
 a:"Usually not. Many are built from several subunits, and binding substrate to one subunit changes how the others bind. That gives an S shaped, sigmoidal curve instead of a hyperbola. The steep middle of that curve acts like a switch: a small change in substrate or regulator gives a big change in rate. Activators shift the curve left, toward lower substrate. Inhibitors shift it right."},
{q:"Is a noncompetitive inhibitor the same thing as an allosteric inhibitor?",
 a:"They overlap, but they aren't the same idea. Noncompetitive describes a kinetic pattern: Vmax goes down and Km stays the same. Allosteric describes a mechanism: binding at a separate site that changes the enzyme's shape. Some allosteric inhibitors give a noncompetitive pattern, but many change the apparent affinity for substrate instead, shifting a sigmoidal curve. The tempting mistake is to treat the two words as synonyms."},
{q:"Fat synthesis starts with acetyl CoA carboxylase. Citrate activates it and long chain fatty acyl CoA inhibits it. Explain both using what citrate means in the cell.",
 a:"When the Krebs cycle is backed up because energy is plentiful, citrate builds up in the mitochondria and is exported to the cytoplasm. Citrate there is a signal of plenty, so it activates the first step of storing extra carbon as fat. Fatty acyl CoA is the product of fat synthesis, so when it accumulates it inhibits the first step. Activation by a sign of plenty, inhibition by the pathway's own product: that's allosteric logic in one enzyme."},
{p:"So, notice the pattern. An allosteric regulator is usually a molecule that reports on the cell's state: energy charge, a full pathway, a fuel surplus. The enzyme reads the report and adjusts."},

{h:"Predicting new cases"},
{q:"A mutation destroys the allosteric site for ATP on phosphofructokinase 1 but leaves the active site intact. Predict what happens to glycolysis when ATP is high.",
 a:"Glycolysis keeps running when it should slow down, because the enzyme can no longer hear the \"energy is plentiful\" signal. The enzyme still catalyzes its reaction normally. What's lost is control, not catalysis. That distinction is the whole point of allosteric regulation."},
{q:"In bacteria, aspartate transcarbamoylase starts the pathway that makes pyrimidine nucleotides. CTP, a pyrimidine, inhibits it and ATP, a purine, activates it. Why would ATP activate a pyrimidine pathway?",
 a:"DNA and RNA need purines and pyrimidines in balance. High ATP signals plenty of purine and plenty of energy, so it tells the cell to make more pyrimidines to match. High CTP says pyrimidines are plentiful, so slow down. One enzyme listens to both, and that keeps the two building blocks balanced."},
{q:"Benzodiazepines bind GABA A receptors at a site different from where GABA binds, and they make the receptor respond more strongly to GABA. Is that allosteric?",
 a:"Yes, even though the receptor is a channel, not an enzyme. The drug binds a separate site and shifts the protein's shape so that GABA opens the channel more effectively. Drugs like this are called positive allosteric modulators. Allostery is a property of proteins in general. Is it true everywhere? Receptors, channels, transporters and enzymes can all be allosteric."},
{q:"Why might a drug company prefer an allosteric drug over one that competes at the active site?",
 a:"Active sites that handle the same substrate are often very similar across related enzymes, so an active site drug may hit several of them. Allosteric sites tend to differ more, so a drug aimed there can be more selective. And substrate buildup can't simply outcompete a drug that isn't sitting in the active site. The tradeoff is that allosteric sites are harder to find and harder to design for."},

{q:"Pyruvate carboxylase, which turns pyruvate into oxaloacetate, is activated by acetyl CoA. Predict why that makes sense.",
 a:"Acetyl CoA needs oxaloacetate to enter the Krebs cycle. When acetyl CoA piles up, for example during heavy fat breakdown, it signals that more oxaloacetate is needed. So acetyl CoA switches on the enzyme that makes it. The signal is the molecule waiting for a partner."},

{h:"MCAT level"},
{mcat:{passage:"An enzyme at the first committed step of an amino acid pathway is studied in a test tube. Without additions, its rate versus substrate curve is sigmoidal. Adding the pathway's final product shifts the curve to the right without changing the maximum rate. Adding Compound M, which is not part of the pathway, shifts the curve to the left. A mutant enzyme with one amino acid changed far from the active site shows the same sigmoidal curve, but the final product no longer has any effect. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What does the effect of the final product show?",
  choices:["A. It is a competitive inhibitor at the active site","B. It is an allosteric inhibitor that lowers apparent affinity for substrate","C. It denatures the enzyme","D. It lowers the amount of enzyme present"],
  a:"B. The curve shifts right with the same maximum, meaning more substrate is needed, and the mutant data show the product acts through a site away from the active site. A is tempting because a right shift with the same Vmax also happens with competitive inhibitors, but the mutation far from the active site abolished the effect. C and D would lower the maximum rate."},
 {q:"What is the best explanation for the mutant result?",
  choices:["A. The mutation removed the enzyme's catalytic activity","B. The mutation altered the allosteric site where the product binds","C. The mutation made the curve hyperbolic","D. The mutation is far from the active site"],
  a:"B. The enzyme still works normally, so catalysis is intact, but it can no longer respond to the product, which points to a damaged regulatory site. D is the trap: it's a true statement from the passage, but it doesn't explain the result. A and C contradict the data."},
 {q:"Compound M most likely",
  choices:["A. stabilizes the more active shape of the enzyme","B. is a substrate of the enzyme","C. raises the enzyme's Km","D. prevents the enzyme from reaching Vmax"],
  a:"A. A left shift means less substrate is needed for the same rate, which is what an allosteric activator does by tipping the balance toward the active shape. C is backward, since a raised apparent Km would shift the curve right."},
 {q:"Discrete question. Why does regulating the first committed step of a pathway save more resources than regulating the last step?",
  choices:[],
  a:"If the last step were blocked, the cell would keep making every intermediate up to that point, and those would pile up unused. Blocking the first committed step stops material from entering the pathway at all. Committed means that once a molecule passes this step, its only fate is this pathway, so this is the logical place for the brake."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what allosteric regulation is.",
 a:"Enzymes are proteins, and their shape decides how well they work. Allosteric regulation is when a molecule binds an enzyme somewhere other than its working pocket and changes its shape, making it work better or worse. Usually that molecule is a signal of what the cell needs, like ATP saying \"we have plenty of energy.\" This lets cells speed up or slow down a whole pathway in seconds, without making or destroying any enzyme. Many drugs also work this way, by binding these side sites."},
{p:"<b>Notice what we did.</b> We asked what the regulator was reporting about the cell. Once you see each allosteric molecule as a message, the pattern of who activates and who inhibits stops being a list and starts making sense."}
]};
