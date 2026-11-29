window.LESSONS = window.LESSONS || {};
window.LESSONS.a1q12 = {
title: "Why does shape matter so much for a molecule?",
blocks: [
{p:"Water and carbon dioxide are both small molecules with an atom bonded to two others by polar bonds. Yet water is a polar liquid that dissolves salt, and carbon dioxide is a nonpolar gas. In sickle cell disease, one amino acid out of about 146 in a hemoglobin chain is changed, and a person's red blood cells bend into crescents. Same idea both times: the atoms are almost the same, the shape is different, and the behavior changes completely. So what is it about shape?"},

{h:"Fundamentals"},
{q:"What decides the shape of a small molecule in the first place?",
 a:"Electron pairs pushing each other apart. From General Chemistry, this is VSEPR: the bonding pairs and lone pairs around a central atom spread out as far from each other as they can. Four groups around a carbon point to the corners of a tetrahedron, about 109.5 degrees apart. Shape comes straight from where the electrons are."},
{q:"Water and carbon dioxide both have polar bonds. Why is one polar and the other not?",
 a:"Carbon dioxide is straight, with oxygens on opposite sides of the carbon. The two bond dipoles point in opposite directions and cancel. Water has two lone pairs on oxygen that bend the molecule. Its two bond dipoles both lean the same way, so they add up, and water has a positive end and a negative end. The tempting wrong answer is that polar bonds always make a polar molecule. The shape decides whether they cancel."},
{q:"What's the question you should be asking when a textbook says structure determines function?",
 a:"Ask: what does this molecule have to touch, and what shape lets it touch that? Most biological work happens by molecules fitting together with many weak attractions that only form when shapes match closely."},
{q:"Can a single bond rotate? Can a double bond?",
 a:"A single bond can spin, so the two ends can twist into many arrangements. A double bond can't, because its second bond, the pi bond, depends on the orbitals staying lined up side by side. That's why cis and trans versions of a double bond are different molecules with different shapes."},
{q:"Why is ice less dense than liquid water, and why does that matter for life?",
 a:"Water's bent shape and its two hydrogens and two lone pairs let each molecule hydrogen bond to four neighbors in a fixed, open lattice in ice. That lattice holds molecules farther apart than in the liquid, so ice floats. Lakes freeze from the top down, and the ice insulates the water below."},

{h:"Connecting the courses"},
{q:"In Biology I you learned that peptide bonds link amino acids. Organic Chemistry tells you the peptide bond has partial double bond character. Why does that matter for protein shape?",
 a:"The lone pair on the nitrogen spreads into the carbonyl so the carbon nitrogen bond behaves partly like a double bond. It can't rotate, and the six atoms around it lie flat in a plane. A protein chain is a series of flat plates joined at hinges. That makes regular structures like the alpha helix and beta sheet possible."},
{q:"An enzyme speeds up only one reaction among thousands of similar molecules. How does shape make that possible?",
 a:"The active site is a pocket with a particular shape and particular groups lining it: a positive charge here, a hydrogen bond donor there, an oily patch over there. Only a molecule with matching shape and matching groups in the right places gets enough contacts to bind well. Hand and glove is close, except the enzyme shifts a little to fit as the molecule binds, which is induced fit."},
{q:"In sickle cell disease, a glutamate in the beta chain of hemoglobin is replaced with valine. Why does one change matter so much?",
 a:"Glutamate is charged and likes water. Valine is oily. The change puts a hydrophobic patch on the outside of the protein. When hemoglobin lets go of oxygen, its shape shifts, and the oily patch on one molecule can fit into a matching pocket on another. The molecules stick together in long fibers that stretch the red blood cell into a sickle. Water always wins: it pushes the oily patches together."},
{q:"How does your eye turn light into a signal using shape?",
 a:"Rhodopsin in your retina holds a small molecule called retinal, which starts in a bent form, 11 cis retinal. Light flips the cis double bond to trans, retinal straightens, and the protein around it changes shape, which starts the signal. A photon changes one bond, which changes one shape, which changes one protein."},

{h:"Predicting new cases"},
{q:"Two molecules have exactly the same atoms connected in the same order, but one has a cis double bond and the other trans. Would you expect them to bind the same receptor equally?",
 a:"No. Cis and trans can't interconvert without breaking the pi bond, so they're stuck in different shapes. A receptor pocket built for the bent form won't make the same contacts with the straight form."},
{q:"Morphine is a plant molecule. Your body makes small peptides called endorphins. Both reduce pain by binding opioid receptors. Why would two such different molecules activate the same receptor?",
 a:"Because the receptor reads shape and the arrangement of key groups, not where the molecule came from. Morphine happens to place a few important groups in roughly the same positions as part of the endorphin peptide. The receptor sees a match."},
{q:"A prion disease, such as Creutzfeldt Jakob disease, involves a protein with the normal amino acid sequence that has folded into the wrong shape. Why would a misfolded protein cause disease if the sequence is fine?",
 a:"Because function comes from the folded shape, not from the sequence alone. The misfolded form loses its normal job and, worse, can push normal copies into the same wrong shape, which builds up into aggregates that damage neurons."},
{q:"Ammonia, NH3, and boron trifluoride, BF3, each have three atoms bonded to a central atom. Predict which is polar.",
 a:"Ammonia. Nitrogen has three bonds plus a lone pair, four groups total, so the molecule is a short pyramid. The bond dipoles don't cancel. Boron has three bonds and no lone pair, so BF3 is flat, with fluorines 120 degrees apart, and the three dipoles cancel."},
{q:"Is shape fixed forever, or can a protein change shape on purpose?",
 a:"Many proteins are built to switch shape. Hemoglobin shifts shape as it binds oxygen. Receptors change shape when a hormone binds. Enzymes change shape when a phosphate is added. A shape change is a signal."},

{h:"MCAT level"},
{mcat:{passage:"Dihydrofolate reductase is an enzyme cells need to make the building blocks of DNA. Its normal substrate is dihydrofolate. Methotrexate, a drug used in some cancers and in rheumatoid arthritis, has a shape very similar to folate and binds the same active site. In a test, adding methotrexate slowed the enzyme at low substrate concentration, and much higher substrate concentrations were needed to restore the normal rate. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What best explains why methotrexate binds this enzyme?",
  choices:["A. Its shape and groups match the active site closely, so it makes many of the same contacts as the substrate","B. It forms a covalent bond with every protein it meets","C. It is a larger molecule than the substrate","D. It changes the enzyme's amino acid sequence"],
  a:"A. Binding depends on shape match and matching contact points. B is wrong because the passage describes reversible competition. C doesn't explain the fit. D is wrong because drugs don't rewrite a sequence."},
 {q:"Why does methotrexate harm rapidly dividing cancer cells more than most normal cells?",
  choices:["A. Cancer cells lack the enzyme","B. Dividing cells must make DNA quickly and depend heavily on this enzyme's product","C. Methotrexate is a nutrient for normal cells","D. Methotrexate is a protein"],
  a:"B. Cells copying DNA need a steady supply of DNA building blocks. A is backward, since the drug works by blocking the enzyme these cells have. D is false: methotrexate is a small molecule. Note that fast dividing normal cells, like gut lining and bone marrow, are affected too, which explains common side effects."},
 {q:"Which statement about methotrexate is true but does not explain how it inhibits the enzyme?",
  choices:["A. It resembles folate in shape","B. It is used in rheumatoid arthritis","C. It competes with the substrate for the active site","D. Excess substrate can overcome its effect"],
  a:"B. It's a true use of the drug, but it says nothing about the mechanism. A, C and D each describe part of how shape mimicry produces competitive inhibition."},
 {q:"Discrete question. A carbon is bonded to four atoms with no lone pairs. A nitrogen is bonded to three atoms with one lone pair. Predict the approximate bond angles and explain the difference.",
  choices:[],
  a:"The carbon is tetrahedral at about 109.5 degrees. The nitrogen also has four electron groups, so its electron pairs point roughly to a tetrahedron, but the lone pair takes up more room than a bonding pair and squeezes the three bonds a little closer, to about 107 degrees. The shape you see, a pyramid, comes from where the atoms sit, while the angle reflects all four electron groups."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why shape matters so much for a molecule.",
 a:"Molecules in your body mostly do their jobs by fitting against other molecules, like a hand into a glove. A molecule's shape comes from where its electrons sit, so even small changes, like flipping one double bond or swapping one amino acid, can change the fit. That's how your eye detects light, how many drugs work, and why one changed amino acid causes sickle cell disease. Same atoms, different shape, different job."},
{p:"<b>Notice what we did.</b> We kept asking what the molecule has to touch. When you're stuck on why a molecule does what it does, picture its shape and ask what it fits against."}
]};
