window.LESSONS = window.LESSONS || {};
window.LESSONS.a5q13 = {
title: "How does a competitive inhibitor work?",
blocks: [
{p:"Here's something strange from the emergency room. Someone drinks antifreeze, and one old treatment was to give them alcohol. Not as a sedative. As a drug. Why would more of one alcohol protect you from another? The answer is competition for a single active site, and once you see how that works, a whole family of drugs makes sense, from antibiotics to cancer chemotherapy."},

{h:"Fundamentals"},
{q:"An active site is a pocket shaped to fit one substrate. What kind of molecule could get in the way?",
 a:"A molecule that looks enough like the substrate to fit the pocket, but doesn't react, or reacts much more slowly. Structure begets function: if it has a similar shape and similar charged or polar groups in the right places, it can make many of the same noncovalent contacts the real substrate makes. That's a competitive inhibitor."},
{q:"Can the substrate and a competitive inhibitor both sit in the same active site at the same time?",
 a:"No. It's one seat. At any instant the site holds the substrate, the inhibitor or nothing. That's what competitive means. The two are fighting over the same seat, and whoever is more plentiful, and binds better, wins more of the time."},
{q:"Most competitive inhibitors bind reversibly. What does reversibly mean here?",
 a:"They come on and fall off, held by noncovalent interactions like hydrogen bonds, ionic attractions and the hydrophobic effect. No covalent bond forms. Because they keep falling off, a substrate molecule can slip in during the moments the seat is empty. An irreversible inhibitor forms a covalent bond and stays, which is a different story."},
{q:"If you flood the tube with substrate, what happens to the inhibitor's effect?",
 a:"It fades. With huge amounts of substrate, whenever the inhibitor falls off, a substrate molecule is almost certainly the next thing to arrive. So the enzyme can still reach the same top speed, Vmax. The common wrong answer is that the inhibitor lowers Vmax. That's what a noncompetitive inhibitor does, because more substrate can't push it out."},

{q:"Does a competitive inhibitor change how fast the enzyme works once the substrate is already bound?",
 a:"No. When the substrate is in the seat, the reaction goes at its normal speed. The inhibitor only changes how often the seat is available. That's why the top speed is unchanged: the enzyme itself isn't slower, it's just busy with the wrong guest part of the time."},

{h:"Connecting the courses"},
{q:"A competitive inhibitor raises Km. Using what Km means, why?",
 a:"Km is the substrate concentration that gets you to half of Vmax. With an inhibitor competing, part of the time the site is taken, so you need more substrate to keep the enzyme busy half the time. The enzyme seems to bind substrate more weakly, so it has a higher apparent Km. The enzyme itself hasn't changed. Remove the inhibitor and the Km goes right back."},
{q:"How much does the Km go up? Think about how much inhibitor there is and how tightly it binds.",
 a:"The apparent Km equals the true Km times one plus the inhibitor concentration divided by K<sub>i</sub>, where K<sub>i</sub> is the inhibitor's dissociation constant. A low K<sub>i</sub> means it binds tightly. So more inhibitor, or a tighter binding inhibitor, raises the apparent Km more. When the inhibitor concentration equals K<sub>i</sub>, the apparent Km doubles."},
{q:"On a Lineweaver Burk plot, what does a competitive inhibitor look like, and why?",
 a:"The lines with and without inhibitor cross at the same y intercept, because that point represents infinite substrate, where Vmax is unchanged. The inhibited line is steeper and crosses the x axis closer to zero, because the x intercept is minus one over Km, and Km went up. Same y intercept, different x intercept: competitive."},
{q:"From Organic Chemistry: the Krebs cycle enzyme succinate dehydrogenase is inhibited by malonate. Compare the structures and explain why.",
 a:"Succinate has two carboxylate groups separated by two CH<sub>2</sub> carbons. Malonate has two carboxylates separated by one CH<sub>2</sub>. Both carry two negative charges at physiological pH, and the active site holds substrate by those charges, so malonate fits. But the enzyme's job is to remove two hydrogen atoms from neighboring CH<sub>2</sub> carbons to make a double bond. Malonate has only one CH<sub>2</sub>, so there's nothing to oxidize. When hydrogen moves, count the electrons: in succinate the enzyme pulls off two hydrogens with their electrons and hands them to FAD. Malonate has no such pair to give."},
{p:"Okay, so the recipe for a competitive inhibitor is simple: copy what the enzyme grabs, remove what the enzyme changes. Now watch how medicine uses that recipe."},

{h:"Predicting new cases"},
{q:"Ethylene glycol in antifreeze isn't very toxic itself, but alcohol dehydrogenase turns it into toxic acids. Why would giving ethanol, or the drug fomepizole, help?",
 a:"Both compete with ethylene glycol for alcohol dehydrogenase. Ethanol is a substrate the enzyme prefers, and fomepizole is a competitive inhibitor of the enzyme. Either way, the enzyme spends less time converting ethylene glycol into its toxic products, which buys time for the kidneys to clear the unchanged ethylene glycol. The same logic applies to methanol poisoning. Fomepizole is now generally preferred over ethanol, partly because it doesn't cause intoxication."},
{q:"Sulfonamide antibiotics resemble para aminobenzoic acid, PABA, which bacteria use to make folate. Why do these drugs hurt bacteria but not us?",
 a:"Many bacteria must make their own folate, and sulfonamides compete with PABA at a bacterial enzyme in that pathway. Humans don't make folate. We get it from our diet, so we don't have that enzyme to block. Is it true everywhere? A drug is selective when it targets something the pathogen needs and we lack. That's a theme you'll see again and again in antibiotics."},
{q:"Methotrexate is a cancer drug that resembles folate and binds dihydrofolate reductase far more tightly than the normal substrate. Why would that slow fast dividing cells most?",
 a:"Dihydrofolate reductase regenerates the folate form needed to make thymidine and purines, which are building blocks of DNA. Cells copying DNA quickly, like cancer cells, need those building blocks most, so they're hit hardest. It also explains side effects: other fast dividing cells, such as those lining the gut and in bone marrow, are affected too. Because methotrexate binds so tightly, extra substrate alone does little; clinicians use a different folate form, leucovorin, that enters the pathway past the blocked step."},
{q:"A drug company finds a competitive inhibitor that works well in a test tube, but in the body the substrate concentration rises a lot after the enzyme is blocked. Predict the problem.",
 a:"The substrate piles up behind the block, and more substrate outcompetes the inhibitor. The inhibition partly undoes itself. This is real: when you block a step, what comes before it accumulates. Designers deal with this by making inhibitors that bind far more tightly than the substrate, so it takes a very large substrate buildup to overcome them."},

{q:"Aspirin blocks the enzyme cyclooxygenase by attaching an acetyl group covalently to a serine in its active site. Can extra substrate overcome aspirin the way it overcomes a competitive inhibitor?",
 a:"No. A covalent bond doesn't fall off, so the seat is never freed for substrate to win. That makes aspirin an irreversible inhibitor. The enzyme stays blocked until the cell makes new enzyme. Platelets have no nucleus and can't make new enzyme, so aspirin's effect on them lasts for the life of the platelet."},

{h:"MCAT level"},
{mcat:{passage:"An enzyme converts substrate S to product. Researchers measure the initial rate at several concentrations of S, alone and with a fixed concentration of Compound Q, which resembles S in shape and charge. At low S, Compound Q cuts the rate sharply. At very high S, the rates with and without Q are nearly the same. A second compound, Compound R, lowers the rate by the same fraction at every concentration of S. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which description fits Compound Q?",
  choices:["A. It binds the active site and competes with S","B. It binds a separate site and lowers Vmax","C. It forms a covalent bond with the enzyme","D. It denatures the enzyme"],
  a:"A. Its effect disappears at high S, so substrate can outcompete it, which is the signature of competition for the active site. B describes Compound R. C and D would lower the top rate no matter how much S you added."},
 {q:"How would Compound Q change the apparent Km and Vmax?",
  choices:["A. Km up, Vmax unchanged","B. Km unchanged, Vmax down","C. Km down, Vmax down","D. Km up, Vmax down"],
  a:"A. More substrate is needed to reach half speed, but top speed is still reachable. D is tempting if you think any inhibitor must lower Vmax, but the high S data show the top rate is preserved."},
 {q:"Why does Compound Q resemble S in shape and charge?",
  choices:["A. Compounds with similar structures have similar molar masses","B. The active site binds molecules through specific noncovalent contacts that a look alike can also make","C. Compound Q is a product of the reaction","D. Compound Q raises the activation energy of the uncatalyzed reaction"],
  a:"B. The pocket recognizes shape and the placement of charged and polar groups, so a molecule with the same pattern fits. A is the trap: similar structures often do have similar molar masses, which is true, but that doesn't answer why Q binds the site. D is wrong because inhibitors don't change the uncatalyzed reaction."},
 {q:"Discrete question. An enzyme has a Km of 10 micromolar. A competitive inhibitor with a K<sub>i</sub> of 2 micromolar is present at 6 micromolar. What is the apparent Km?",
  choices:[],
  a:"40 micromolar. The apparent Km equals Km times one plus inhibitor over K<sub>i</sub>. Inhibitor over K<sub>i</sub> is 6 divided by 2, which is 3. One plus 3 is 4. Four times 10 micromolar is 40 micromolar. Vmax is unchanged."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how a competitive inhibitor works.",
 a:"An enzyme has a pocket shaped to grab one particular molecule. A competitive inhibitor is a look alike that fits the same pocket but doesn't get changed, so while it's sitting there, the real molecule can't get in. It's a fight over one seat, so if you add enough of the real molecule, it wins most of the time and the enzyme can still reach full speed. You just need more of it, which is why we say the Km goes up but Vmax stays the same. Many drugs work this way, including some antibiotics and cancer drugs."},
{p:"<b>Notice what we did.</b> We compared two structures side by side and asked which parts the enzyme grabs and which part it changes. Copy the first and remove the second, and you've designed a competitive inhibitor."}
]};
