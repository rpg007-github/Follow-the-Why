window.LESSONS = window.LESSONS || {};
window.LESSONS.a5q18 = {
title: "Why do heat and acid change enzyme activity?",
blocks: [
{p:"Fry an egg and the clear white turns solid and opaque. You can't unfry it. Squeeze lemon onto milk and it curdles. Both are proteins changing shape, and both tell you something about enzymes. Every enzyme has a temperature and a pH where it works best, and it slows down on either side. But the two sides aren't the same story. Let's figure out why warming an enzyme first speeds it up and then kills it, and why a stomach enzyme loves acid that would wreck most others."},

{h:"Fundamentals"},
{q:"Why does a little extra heat make most reactions go faster, with or without an enzyme?",
 a:"Heat means molecules move faster. They collide more often and, more importantly, more of the collisions have enough energy to get over the activation energy hill. From General Chemistry, that's the Arrhenius relationship: rate rises with temperature. A rough rule of thumb is that many reactions in cells go about twice as fast for every 10 °C, though that varies."},
{q:"So why doesn't an enzyme just keep getting faster as you heat it?",
 a:"Because the enzyme itself is a folded protein, held in shape mostly by weak noncovalent interactions: hydrogen bonds, ionic attractions, van der Waals contacts and the hydrophobic effect. Heat shakes the protein, and past a certain point those weak interactions break faster than they reform. The protein unfolds, which is called denaturation. Structure begets function, so the active site falls apart and activity drops sharply. The curve rises, peaks and then crashes."},
{q:"Does denaturation break the peptide bonds that link amino acids together?",
 a:"No. Denaturation unfolds the protein but leaves its primary structure, the sequence of amino acids, intact. Peptide bonds are covalent and much stronger. The common wrong answer is that denaturing a protein breaks it into amino acids. That's hydrolysis, which is digestion, not denaturation. Disulfide bonds between cysteines are also covalent and usually survive mild heat."},
{q:"Why does pH matter to an enzyme?",
 a:"Many amino acid side chains can gain or lose a proton. Aspartate and glutamate carry a negative charge when they've lost their proton. Lysine, arginine and histidine carry a positive charge when they've gained one. Which form you have depends on pH compared with each group's pKa. Change the pH, and you change the charges. That can break the ionic attractions that hold the fold, and it can change the charges on catalytic groups in the active site that need to be in a particular form to do their job."},

{q:"Does cold denature most enzymes the way heat does?",
 a:"Usually not. Cold mostly slows enzymes, because fewer molecules have enough energy to react, but the fold generally stays intact. Warm them back up and they work again. That's why we store enzymes in the freezer or on ice. Heat is the one that tends to destroy them."},

{h:"Connecting the courses"},
{q:"From General Chemistry: at a pH equal to a group's pKa, what fraction is protonated? Why does that matter for histidine?",
 a:"Half. Below the pKa, the protonated form dominates; above it, the deprotonated form dominates. Histidine's side chain has a pKa around 6, close to the pH inside cells. That means small pH changes flip it between charged and uncharged, which is why histidine so often sits in active sites, where it can pass protons back and forth during catalysis. It also means histidine is sensitive to pH. When hydrogen moves here, count the electrons: it's H+, a bare proton, so this is acid base chemistry, not redox."},
{q:"The hydrophobic effect helps fold proteins. Why does heat disrupt it?",
 a:"Water always wins. Water molecules are most comfortable hydrogen bonding with each other, so they push greasy side chains together into the protein's core, out of the way. That's the hydrophobic effect. It's partly driven by entropy from freeing ordered water. As temperature rises, the unfolded protein gains a lot of disorder of its own, its chain can flop around in many ways, and that entropy gain favors unfolding. In Gibbs free energy terms, the TΔS term grows with temperature and eventually tips ΔG toward the unfolded state."},
{q:"Pepsin works best near pH 2 in the stomach. Trypsin works best near pH 8 in the small intestine. Why would evolution tune them so differently?",
 a:"Each one works where it lives. The stomach is very acidic, so pepsin's structure and active site evolved to function there; it's activated in acid and slows down in neutral conditions. The small intestine is made less acidic by bicarbonate from the pancreas, and trypsin is tuned for that. So there's no single best pH for enzymes. Is it true everywhere? Lysosomal enzymes work best near pH 5, inside the acidic lysosome."},
{q:"Many proteins that are unfolded in urea can refold on their own when the urea is removed. What does that tell you?",
 a:"The information for the fold is in the amino acid sequence. That's the lesson of the classic experiments on ribonuclease: the sequence alone, with the right conditions, leads the chain back to its working shape. But a cooked egg doesn't unfold back to normal. When many unfolded proteins are crowded together, their exposed greasy parts stick to each other and they clump, which is called aggregation. Clumped proteins can't easily refold. That's why cooking is effectively irreversible."},
{p:"So, two different mechanisms. Heat mostly works by shaking apart the weak interactions. Acid and base mostly work by changing charges on side chains. Both end with the same result: the active site loses its shape or its chemistry."},

{h:"Predicting new cases"},
{q:"PCR heats DNA to about 95 °C over and over to separate the strands. Why can't you use a human DNA polymerase?",
 a:"It would denature at those temperatures. PCR uses Taq polymerase, from a bacterium, Thermus aquaticus, that lives in hot springs. Its enzymes evolved to hold their fold at high temperatures, with more ionic interactions, a tightly packed hydrophobic core and other stabilizing features. Taq works best around 72 °C. That's a real case of organisms tuning protein stability to where they live."},
{q:"Siamese cats are dark on their ears, paws and tail but pale on their bodies. They carry a temperature sensitive version of an enzyme needed to make pigment. Predict why the pattern looks like that.",
 a:"The mutant enzyme works at cooler temperatures but loses activity at normal body core temperature, probably because it partly unfolds. Ears, paws and tail are the coolest parts of the body, so the enzyme stays active there and makes dark pigment. The warm body stays pale. You can test this idea: the coat pattern should depend on temperature, not on the location itself."},
{q:"Lysosomes hold digestive enzymes that work best near pH 5. If a lysosome leaks into the cytoplasm, at about pH 7.2, why is the damage limited?",
 a:"At cytoplasmic pH, those enzymes are much less active, because their key side chains aren't in the right protonation state. That's a built in safety system. A few leaky lysosomes don't digest the cell. Large scale lysosome damage can still harm a cell, so the protection has limits."},
{q:"A patient has a fever of 39 °C. Why does that usually not denature the body's enzymes, when a sustained temperature well above 41 °C can be dangerous?",
 a:"Most human enzymes are stable a few degrees above 37 °C, so a moderate fever mostly just speeds reactions slightly. As temperature climbs higher, more proteins begin to unfold, especially less stable ones, and cells in sensitive tissues like the brain can be damaged. Cells also respond to heat by making heat shock proteins, chaperones that help refold damaged proteins. This is general biology, not medical advice: anyone with a high fever should talk with a clinician."},

{q:"Why does lemon juice curdle milk?",
 a:"The main milk proteins, the caseins, carry a net negative charge at milk's normal pH, so they repel each other and stay spread out. Acid adds protons, which neutralizes some of those negative charges. Without the repulsion, the proteins stick together and clump into curds. It's the same pH logic as enzymes: change the charges and you change how proteins behave."},

{h:"MCAT level"},
{mcat:{passage:"Researchers measure the activity of an enzyme from a hot spring bacterium and a similar enzyme from a human cell at several temperatures. The human enzyme's activity rises to a peak near 40 °C and drops steeply above 45 °C. The bacterial enzyme's activity rises to a peak near 75 °C. When both enzymes are held at 60 °C for ten minutes and then returned to 37 °C, the bacterial enzyme regains its full activity, but the human enzyme regains almost none. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does the human enzyme fail to recover after being held at 60 °C?",
  choices:["A. Its peptide bonds were hydrolyzed","B. It unfolded and likely aggregated, so it couldn't refold","C. Its active site amino acids were deleted","D. The temperature lowered its activation energy"],
  a:"B. Heat unfolds proteins by breaking noncovalent interactions, and unfolded proteins in a crowded solution tend to clump, preventing refolding. A is the classic wrong answer: denaturation doesn't break peptide bonds. C makes no sense, because heat doesn't delete amino acids. D is wrong because temperature doesn't change the activation energy; it changes how many molecules can get over it."},
 {q:"Why does activity of both enzymes rise as temperature increases at first?",
  choices:["A. More molecules have enough energy to get over the activation energy","B. The enzymes become more folded","C. Heat makes ΔG of the reaction more negative","D. Both enzymes come from living things"],
  a:"A. Before unfolding sets in, higher temperature means more energetic collisions. D is the trap: it's true, but it doesn't explain the rise. C confuses speed with how downhill a reaction is; enzymes and temperature both change rate, and rate and ΔG are different things."},
 {q:"Which feature would most likely explain the bacterial enzyme's greater heat stability?",
  choices:["A. Fewer amino acids in total","B. More stabilizing interactions, such as additional ion pairs and a tightly packed hydrophobic core","C. A different genetic code","D. No active site"],
  a:"B. More weak interactions, or stronger ones, hold the fold together at higher temperatures. Size alone doesn't decide stability, so A isn't the best answer. C is false, because bacteria use the same genetic code. D would mean it isn't an enzyme."},
 {q:"Discrete question. An aspartate in an active site must be negatively charged for catalysis, and its pKa is about 4. Estimate the fraction of aspartate in the active, charged form at pH 3 and at pH 5.",
  choices:[],
  a:"At pH 3, about 9 percent is charged. At pH 5, about 91 percent. From the Henderson Hasselbalch equation, each pH unit away from the pKa changes the ratio of charged to uncharged tenfold. At pH 3, one unit below the pKa, the ratio is 1 to 10, so 1 out of 11 is charged. At pH 5, it's 10 to 1, so 10 out of 11. So this enzyme would be far more active at pH 5."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why heat and acid change enzyme activity.",
 a:"An enzyme is a protein folded into a precise shape held by lots of weak attractions. A little heat speeds it up, because molecules move faster and react more often. Too much heat shakes the protein apart, so it unfolds and stops working, like an egg white turning solid. Acid or base changes the electrical charges on the protein's building blocks, which can break the attractions holding it together or disable the parts that do the chemistry. Each enzyme is tuned to the temperature and acidity of the place where it works."},
{p:"<b>Notice what we did.</b> We asked what holds the enzyme's shape together, and then asked what heat and acid do to those specific forces. When something stops working, figure out what was holding it together first."}
]};
