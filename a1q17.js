window.LESSONS = window.LESSONS || {};
window.LESSONS.a1q17 = {
title: "Why do amino groups pick up a proton in your body?",
blocks: [
{p:"Every amino acid in your proteins started out with an amino group, and lysine has a second one at the end of its side chain. In your blood, nearly all of those amino groups carry a positive charge. Why positive? And here's a practical puzzle: a local anesthetic that works fine for a dental filling can fail when injected into an infected, inflamed tooth."},

{h:"Fundamentals"},
{q:"What is an amino group, and what makes it able to grab a proton?",
 a:"It's a nitrogen bonded to hydrogens or carbons, like the NH2 at the start of an amino acid. Nitrogen has five outer electrons and uses three to bond, so it keeps two as a lone pair. That lone pair can reach out and bond to a bare proton, an H+."},
{q:"When the nitrogen bonds to an H+, why does it become positive?",
 a:"The H+ brings no electrons. When hydrogen moves, count the electrons: a bare proton has none. The nitrogen uses its own lone pair to make the new bond, so it now has four bonds and has given away a share of electrons it used to keep to itself. Count it up and the nitrogen carries a plus one charge. NH2 becomes NH3+."},
{q:"How do you predict whether a group is protonated at a given pH?",
 a:"Compare the pH with the pKa. From General Chemistry: if the pH is below the pKa, the group is mostly protonated. If the pH is above the pKa, it's mostly deprotonated. At exactly the pKa it's half and half."},
{q:"The amino group at the start of an amino acid has a pKa around 9. Lysine's side chain has a pKa around 10.5. Body pH is about 7.4. So what form are they in?",
 a:"Protonated and positive. Body pH is well below both pKa values, so the protons stay on. The tempting wrong answer is that 7.4 is neutral, so the group is neutral. Neutral pH doesn't mean every group is neutral."},
{q:"How lopsided is it? If the pKa is 10.4 and the pH is 7.4, what's the ratio?",
 a:"About a thousand protonated for every one neutral. Each pH unit is a factor of ten, and the pH is three units below the pKa, so ten times ten times ten. That small neutral fraction matters for drugs."},

{h:"Connecting the courses"},
{q:"In Organic Chemistry you learned that an amide nitrogen is not basic, even though it has a lone pair. Why doesn't the peptide backbone pick up protons in your body?",
 a:"In an amide, the nitrogen sits next to a carbonyl, and its lone pair spreads into the carbonyl by resonance. That lone pair is busy, so it isn't free to grab a proton. So only the free amino group at one end of a protein, plus side chains like lysine and arginine, are positive. Same atom, different neighbors, different behavior."},
{q:"Histidine's side chain has a pKa around 6. Why does that make histidine special in enzymes?",
 a:"At 6, it sits close to body pH, so a meaningful fraction of histidines carry a proton while most don't, and small shifts in its surroundings can tip it either way. That means it can grab a proton in one step of a reaction and hand it off in the next. Lysine, with its pKa near 10.5, is almost always protonated, so it's better at holding a steady positive charge."},
{q:"Why do positive amino groups on proteins matter for binding DNA?",
 a:"DNA's backbone is lined with negatively charged phosphates. Proteins that bind DNA, like histones, are rich in lysine and arginine, whose side chains are positive. Opposite charges attract, so the protein holds onto the DNA. It's a non covalent attraction, so the protein can still let go."},
{q:"Your cells make ammonia when they break down amino acids. Is it mostly ammonia, NH3, or ammonium, NH4+, in your blood?",
 a:"Mostly ammonium. The pKa for ammonium is about 9.2, and body pH is well below that, so almost all of it carries a proton. A small fraction is NH3, which is neutral and crosses membranes, including into the brain. That's part of why high ammonia in liver failure causes confusion. Your liver normally turns it into urea, which is safe to carry to the kidneys."},

{h:"Predicting new cases"},
{q:"Many drugs are amines. Which form, charged or neutral, crosses a cell membrane?",
 a:"The neutral form. The inside of a membrane is oily, and a charged molecule has to give up its surrounding water to enter it, which is very costly. Water always wins. So a drug crosses as the small neutral fraction, which is constantly replenished as the balance shifts."},
{q:"Lidocaine has a pKa around 8. To block a nerve, it has to cross the nerve's membrane and then act from inside. Predict why it works poorly in inflamed, infected tissue.",
 a:"Inflamed tissue is more acidic than normal. At a lower pH, an even larger fraction of lidocaine is protonated and charged, so less of it is in the neutral form that can cross into the nerve. Less drug gets where it acts. Once inside the nerve, the charged form is the one that blocks the sodium channel, so both forms matter at different steps."},
{q:"Lysosomes are acidic, around pH 5. Predict what happens to a weak base drug that enters a lysosome.",
 a:"It gets trapped. The neutral form wanders in, then at the low pH inside it picks up a proton and becomes charged. Charged molecules can't cross back out easily, so the drug piles up inside. This is ion trapping. The antimalarial chloroquine builds up in acidic compartments this way."},
{q:"Is it true everywhere that amino groups are positive? Think of a protein buried in an oily environment.",
 a:"No. A pKa depends on the surroundings. Inside a protein, far from water, a charge is less stabilized, so a lysine buried in an oily pocket can have a lower pKa and may stay neutral. Textbook pKa values are for groups in water. Real proteins tune them."},
{q:"A person is in respiratory acidosis, and blood pH drops slightly. Predict what happens to the charge on histidines in hemoglobin.",
 a:"More of them pick up a proton and become positive, because the pH has moved closer to or below their pKa. This is part of how hemoglobin acts as a buffer, soaking up extra protons. It also helps explain the Bohr effect: protonating certain groups shifts hemoglobin's shape and makes it release oxygen more easily in acidic, working tissue."},

{h:"MCAT level"},
{mcat:{passage:"A local anesthetic is a weak base with a pKa of 8. It is injected into either normal tissue at pH 7.4 or inflamed tissue at pH 6.4. The drug must cross the nerve membrane in its neutral form, and the protonated form acts from inside the nerve. In inflamed tissue, the onset of numbness is slower and the block is weaker. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What happens to the fraction of neutral drug when the tissue pH falls from 7.4 to 6.4?",
  choices:["A. It rises about tenfold","B. It falls about tenfold","C. It stays the same, since the pKa is fixed","D. It drops to zero"],
  a:"B. Each pH unit is a factor of ten. Lowering the pH by one unit moves ten times more toward the protonated form, so the neutral fraction falls about tenfold. C is the trap: the pKa is fixed, but the ratio depends on the pH. D overstates it, since some neutral drug is always present."},
 {q:"Why is the block weaker in inflamed tissue?",
  choices:["A. Less neutral drug is available to cross into the nerve","B. The drug is broken down faster","C. Protonated drug cannot block the channel","D. The nerve has no sodium channels"],
  a:"A. Fewer neutral molecules means less drug crosses. C is wrong: the passage says the protonated form does the blocking inside."},
 {q:"Which statement is true but does not explain the slower onset?",
  choices:["A. Inflamed tissue has a lower pH","B. The neutral form crosses membranes","C. The drug is a weak base","D. Sodium channels carry the nerve impulse"],
  a:"D. True, and it's why blocking sodium channels stops pain signals, but it doesn't explain why inflammation slows the drug. A, B and C combine to explain the slower onset."},
 {q:"Discrete question. An amine drug has a pKa of 9. What is the ratio of protonated to neutral forms at pH 7 and in the stomach at pH 2? Show your reasoning.",
  choices:[],
  a:"At pH 7, the pH is two units below the pKa, so the ratio is 10 times 10, or about 100 protonated to 1 neutral. At pH 2, it's seven units below, so about ten million to one. From Henderson Hasselbalch, each unit below the pKa adds another factor of ten toward the protonated form."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why amino groups are positive in your body.",
 a:"An amino group has a nitrogen with a spare pair of electrons that can grab a proton floating in water. Whether it holds onto that proton depends on the pH compared with a number called the pKa. For most amino groups the pKa is around 9 or 10, and your blood is about 7.4, much more acidic than that, so they keep the proton and stay positive. This also matters for drugs, because only the neutral form crosses membranes, which is why a numbing shot can fail in an infected tooth."},
{p:"<b>Notice what we did.</b> We stopped saying neutral pH and compared the pH with each group's own pKa. When you need a charge, ask: is the pH above or below this group's pKa, and by how many units?"}
]};
