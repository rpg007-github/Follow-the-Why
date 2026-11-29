window.LESSONS = window.LESSONS || {};
window.LESSONS.a9q18 = {
title: "How does an antibody recognize one protein out of millions?",
blocks: [
{p:"Your blood is crowded with thousands of different proteins of your own, and a virus or bacterium brings hundreds more. Somehow an antibody can find one particular viral protein in that crowd, grab it tightly, and ignore everything else. In the lab you use the same trick when an antibody finds one protein band on a Western blot. How is that kind of precision possible with no eyes and no brain? The answer is shape and chemistry. Let's take it apart."},

{h:"Fundamentals"},
{q:"What is an antibody made of?",
 a:"An antibody is a protein, shaped roughly like the letter Y. It's built from four chains: two identical heavy chains and two identical light chains, held together by disulfide bonds. The two tips of the Y are the parts that grab the target. The stem of the Y is the part that talks to the rest of the immune system."},
{q:"An antibody doesn't recognize a whole protein at once. What does it actually bind?",
 a:"A small patch on the surface of the target, called an epitope. An epitope might be formed by a handful of amino acids, sometimes in a row, sometimes brought together from different parts of the chain by folding. The target molecule as a whole is called the antigen. So the antibody is really recognizing a small, specific shape and chemistry on the surface."},
{q:"What makes the two tips of the Y different from one antibody to the next?",
 a:"The tips are called variable regions, because their amino acid sequence differs from antibody to antibody. Within them are short loops, called complementarity determining regions, that form the actual binding surface. Change a few amino acids in those loops and you change what the antibody binds. The rest of the antibody, the constant region, is the same among antibodies of the same class. Structure begets function: a fixed frame with a changeable grip."},
{q:"So is it lock and key, or hand and glove?",
 a:"Closer to hand and glove. The binding surface and the epitope fit each other closely, and both can flex a little to fit better. Lock and key is a fine starting picture because it captures the specificity, but it stops working because it implies rigid parts, and real proteins move."},
{q:"Does the antibody form covalent bonds with its target?",
 a:"No. It's all noncovalent: hydrogen bonds, ionic attractions between opposite charges, van der Waals contacts and the hydrophobic effect. Each one is weak. But many of them form at once across a close fitting surface, and together they add up to tight binding. That's also why binding is reversible."},

{h:"Connecting the courses"},
{q:"If each noncovalent interaction is weak, why is the right fit so much stronger than a near miss?",
 a:"Think about Gibbs free energy from General Chemistry. Binding strength depends on the total ΔG of binding, which adds up across all the contacts. A perfect fit lines up many hydrogen bonds, charge pairs and nonpolar contacts at once. A near miss might lose several of them, or bury a charged group with no partner, which costs energy. Because binding strength depends exponentially on ΔG, a modest difference in energy becomes a large difference in how tightly the antibody holds. Small differences in fit become big differences in grip."},
{q:"Water always wins. How does water help an antibody bind?",
 a:"Nonpolar patches on the antibody surface and on the epitope force nearby water molecules into ordered arrangements. When the two surfaces come together, that water is released into the bulk, which increases entropy. That's the hydrophobic effect, and it's often a big part of why binding is favorable. The fit has to be close, or water stays trapped in the gaps and the gain is lost."},
{q:"Your body can make antibodies to millions of different shapes, yet you have only about 20,000 genes. How?",
 a:"By building antibody genes from pieces. In each developing B cell, segments called V, D and J are cut and joined in a new combination, and extra bases are added or removed at the joints. Heavy and light chains are assembled separately and then paired. This is V(D)J recombination. Mixing pieces and fuzzy joints creates an enormous number of different binding sites from a limited set of gene segments. Each B cell ends up making antibodies with just one binding site."},
{q:"If each B cell makes only one antibody, how does the body make lots of the right one when an infection starts?",
 a:"Clonal selection. The few B cells whose antibody happens to fit the invader bind it and, with help from T cells, are triggered to divide. They produce a large clone of identical cells, some of which become plasma cells that pour out antibodies. Then, in structures in lymph nodes called germinal centers, the antibody genes mutate at a high rate, and the B cells that bind most tightly are selected. This is affinity maturation. So antibodies get better over the course of a response."},
{q:"How does the immune system avoid making antibodies against your own proteins?",
 a:"Developing B cells whose antibodies bind strongly to self molecules are mostly eliminated or silenced, a process called tolerance. It's not perfect. When tolerance fails, the body can make antibodies against itself, which happens in autoimmune diseases like lupus and myasthenia gravis. In myasthenia gravis, many patients make antibodies against the acetylcholine receptor at the junction between nerve and muscle, which causes muscle weakness."},

{h:"Predicting new cases"},
{q:"In a Western blot, the proteins are denatured by heat and detergent before the antibody is added. Some antibodies work well on Western blots but fail to recognize the same protein in its native, folded form. Why?",
 a:"Some antibodies recognize a linear epitope, a short run of amino acids in a row. Unfolding exposes that run, so the antibody binds the denatured protein. In the folded protein, that run might be buried inside. The reverse happens too: an antibody that recognizes a conformational epitope, formed by folding, may fail on a Western blot because unfolding destroys the shape. Knowing which kind you have tells you which experiments the antibody will work in."},
{q:"An antibody raised against one protein also binds a different protein. How could that happen?",
 a:"The two proteins may share a similar epitope, a patch with similar shape and chemistry, even if the rest of the proteins are unrelated. That's called cross reactivity. It's a real concern in the lab, which is why controls matter. In medicine, this kind of resemblance is thought to contribute to rheumatic heart disease, where antibodies made against a streptococcal protein can also react with heart tissue."},
{q:"Trastuzumab is a lab made antibody that binds HER2, a growth factor receptor that is overproduced in some breast cancers. Why does it help patients whose tumors overproduce HER2 but not patients whose tumors don't?",
 a:"Because the antibody only works if its target is there. In tumors with lots of HER2, trastuzumab binds the receptor and interferes with its growth signals and helps the immune system attack those cells. Tumors with normal HER2 levels don't depend on that receptor in the same way. That's why tumors are tested for HER2 before this drug is chosen. Specificity is both the strength and the limit of antibody drugs."},
{q:"An antibody has two identical binding tips. Why might two tips bind a virus much more tightly than one tip alone?",
 a:"If both tips grab two epitopes on the same virus surface, one tip can briefly let go and the other still holds on, so the first tip rebinds before the antibody drifts away. The overall hold, called avidity, is much stronger than either tip alone. IgM antibodies have ten binding tips, which helps make up for the weaker grip of each tip early in a response."},

{h:"MCAT level"},
{mcat:{passage:"Two antibodies, Ab1 and Ab2, are tested for binding to Protein P. Ab1 binds folded Protein P tightly but does not bind Protein P after heat denaturation. Ab2 binds denatured Protein P on a Western blot and also binds a short synthetic peptide matching amino acids 40 to 52 of Protein P. A mutant of Protein P with one amino acid changed at position 45 is tested with both antibodies. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What type of epitope does Ab1 most likely recognize?",
  choices:["A. A linear epitope at positions 40 to 52","B. A conformational epitope formed by folding","C. A carbohydrate on Protein P","D. The disulfide bonds of Ab1 itself"],
  a:"B. Ab1 loses binding when the protein is unfolded, so its epitope depends on folded shape, likely bringing together amino acids from separate parts of the chain. A describes Ab2. C isn't supported by anything in the passage."},
 {q:"Which result is most likely for the mutant at position 45?",
  choices:["A. Ab2 binding is reduced, because position 45 is inside its linear epitope","B. Ab1 binding must be lost","C. Neither antibody's binding changes","D. Both antibodies bind more tightly"],
  a:"A. Ab2 binds the peptide covering positions 40 to 52, so a change at 45 is likely to alter its epitope. B is tempting, but there's no evidence position 45 is part of Ab1's epitope. A single change could affect folding and therefore Ab1, but that isn't required."},
 {q:"Which statement best explains why Ab1 binds folded Protein P tightly even though no covalent bonds form?",
  choices:["A. Antibodies are made of protein","B. Many noncovalent interactions across a close fitting surface add up to a large favorable free energy of binding","C. Ab1 has two heavy and two light chains","D. Heat denatures proteins"],
  a:"B. Tight binding comes from the sum of many weak contacts over a complementary surface. C is the trap: it's true, but the chain structure of the antibody doesn't explain the strength of this particular binding. A and D are true facts that also don't answer the question."},
 {q:"Discrete question. At 25 degrees Celsius, an improvement of about 5.7 kJ per mole in binding free energy makes binding about 10 times tighter. If affinity maturation improves an antibody's binding free energy by about 11.4 kJ per mole, roughly how much tighter does binding become?",
  choices:[],
  a:"About 100 times tighter. The equilibrium constant depends exponentially on ΔG, so each additional 5.7 kJ per mole multiplies the binding constant by about 10. Two such steps give 10 times 10, or about 100. This is why small improvements in fit make a big difference in grip."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how an antibody recognizes one protein out of millions.",
 a:"An antibody is a Y shaped protein whose two tips have a binding surface shaped to fit one small patch on its target. The fit is held by many weak attractions, like hydrogen bonds and charge pairs, and only a close match lines up enough of them to grip tightly. Your body makes millions of different tips by shuffling gene pieces in each immune cell, so each cell makes antibodies with one particular grip. When a germ shows up, the few cells whose antibody fits are told to multiply, and their antibodies even improve over time. So recognition comes from shape and chemistry, and the body finds the right antibody by having a huge variety and picking the winners."},
{p:"<b>Notice what we did.</b> We broke recognition into its parts: what the surface is made of, what holds it together, and how the variety is made. When biology seems almost magical, ask what noncovalent interactions are doing and how the system generates and selects variety."}
]};
