window.LESSONS = window.LESSONS || {};
window.LESSONS.a5q03 = {
title: "Why is the peptide bond flat?",
blocks: [
{p:"Every textbook draws the peptide bond as a single line between a carbon and a nitrogen. Single bonds rotate freely. So you'd expect a protein chain to flop around like a wet noodle. But it doesn't. The peptide bond is flat and stiff, and that one fact is why proteins can form helices and sheets at all. So here's the question: how can a bond drawn as single behave like a double bond?"},

{h:"Fundamentals"},
{q:"Which atoms make up the peptide bond and the group around it?",
 a:"The peptide bond links the carbonyl carbon of one amino acid to the nitrogen of the next. Around it sit the carbonyl oxygen, the hydrogen on the nitrogen, and the two alpha carbons on either side. That group, carbon, oxygen, nitrogen and hydrogen, is an amide, the same functional group you met in Organic Chemistry."},
{q:"What does \"flat\" mean here?",
 a:"Six atoms lie in one plane: the alpha carbon of the first amino acid, the carbonyl carbon, the oxygen, the nitrogen, the hydrogen on the nitrogen, and the alpha carbon of the next amino acid. They act like a rigid card. The chain can only twist at the alpha carbons, where one card joins the next."},
{q:"So what makes the carbon to nitrogen bond refuse to rotate?",
 a:"Resonance. The nitrogen has a lone pair of electrons. Those electrons can spread into the carbon to oxygen double bond, pushing electrons onto the oxygen. You can draw two forms: one with C double bonded to O, and one with C double bonded to N, with a minus charge on oxygen and a plus on nitrogen. The real bond is a blend of the two, so the C to N bond has partial double bond character. Double bonds don't rotate, so partial double bonds don't rotate easily either."},
{q:"How would you know that's true and not just a drawing trick?",
 a:"Measure the bond length. A typical carbon to nitrogen single bond is about 1.47 angstroms, and a carbon to nitrogen double bond is about 1.27. The peptide C to N bond measures about 1.33, in between. X ray crystal structures of peptides show that, and they show the six atoms lying flat. The drawing matches what we measure."},

{p:"Okay, so the peptide bond is flat because electrons are shared across three atoms. Let's connect that to what you learned in earlier courses."},

{h:"Connecting the courses"},
{q:"In Organic Chemistry II, amides were the least reactive carboxylic acid derivative. How does that connect to this lesson?",
 a:"Same reason. The nitrogen's lone pair is busy stabilizing the carbonyl through resonance, which makes the carbonyl carbon less hungry for electrons, so it's harder for water to attack. That's why peptide bonds survive for a very long time in water without an enzyme. The resonance that makes the bond flat also makes it tough. Hydrolysis is still downhill, so water always wins eventually, but enzymes called proteases are needed to make it happen on a useful timescale."},
{q:"Is the nitrogen in a peptide bond basic like the nitrogen in an amine?",
 a:"No. An amine nitrogen holds its lone pair ready to grab a proton, so amines are basic. In an amide, that lone pair is spread into the carbonyl and isn't available. So the peptide nitrogen is essentially not basic at body pH. A common wrong answer is that every nitrogen in a protein can pick up a proton. Only the side chain nitrogens of lysine, arginine and histidine, plus the free amino end, are basic."},
{q:"If the peptide bond can't rotate, where does a protein get its flexibility?",
 a:"From the two bonds on either side of each alpha carbon. Rotation around the bond between nitrogen and the alpha carbon is called phi, and rotation around the bond between the alpha carbon and the carbonyl carbon is called psi. Each amino acid gets two adjustable angles. Not every combination is allowed, because side chains and backbone atoms would bump into each other. A map of the allowed combinations is called a Ramachandran plot, and the alpha helix and beta sheet sit in its allowed regions."},
{q:"How does the flat peptide bond help build an alpha helix and a beta sheet?",
 a:"Each flat unit points its C=O and its N to H in fixed directions. The oxygen is a good hydrogen bond acceptor because it carries partial negative charge, and the N to H is a good donor. Because the units are rigid, those groups line up in regular patterns. In a helix, each C=O bonds to the N to H four residues further along. In a sheet, they bond across neighboring strands. Structure begets function, and here a flat unit makes a predictable pattern."},

{q:"Why does it matter that the peptide oxygen carries a partial negative charge and the N to H a partial positive one?",
 a:"It makes each peptide unit a small dipole, with both a good hydrogen bond acceptor and a good donor. In an alpha helix, those dipoles all point the same way, so the helix itself has a slightly positive end and a slightly negative end. Proteins sometimes place a negative side chain or a phosphate near the positive end of a helix, where the charges can attract."},

{h:"Predicting new cases"},
{q:"A peptide bond can be cis or trans, depending on whether the two alpha carbons sit on the same side or opposite sides. Which is more common, and why?",
 a:"Trans, by a large margin. In the cis form the two alpha carbons, with their side chains, are on the same side and bump into each other. Trans keeps them apart. The exception is a bond to proline, where the ring makes both forms crowded, so cis shows up more often. Cells even have enzymes, prolyl isomerases, that flip these bonds to help proteins fold."},
{q:"Suppose a chemist built a peptide in which the nitrogen had no lone pair available, for example by locking it into a strained ring that pointed the lone pair away from the carbonyl. Predict what happens to rotation and to hydrolysis.",
 a:"Without resonance, the C to N bond would act more like a true single bond, so it would rotate more freely. And the carbonyl carbon would be more open to attack by water, so hydrolysis would be faster. Chemists have made twisted amides like this, and they're more reactive. It's a good test of the idea: take away the resonance, and both the flatness and the toughness go away."},
{q:"How does a protease like chymotrypsin break a bond that's this stable?",
 a:"It doesn't fight the resonance head on. It holds the bond in its active site, uses a serine to attack the carbonyl carbon, and stabilizes the negative charge that forms on the oxygen in a pocket called the oxyanion hole. The enzyme makes the high energy state easier to reach, so a slow reaction becomes fast. That's why your digestive system needs proteases at all."},
{q:"Is the flat peptide bond true everywhere: in a bacterium, a plant and a human neuron?",
 a:"Yes. The flatness comes from the electrons of the amide group, not from the organism. Every protein in every living thing uses the same backbone, so the same constraints apply. What varies is the side chains and how the chain folds, not the planarity of the bond."},

{q:"Polyglycine and polyproline are both simple chains. Which would you predict is more flexible, and why?",
 a:"Polyglycine. Glycine has only a hydrogen for a side chain, so its phi and psi angles have the most freedom of any amino acid. Proline's ring locks its phi angle, so polyproline is much stiffer. The peptide bonds are equally flat in both. The difference lies entirely in the bonds at the alpha carbon."},

{h:"MCAT level"},
{mcat:{passage:"Researchers compare bond lengths in a simple amide with standard values. A typical carbon to nitrogen single bond is about 1.47 angstroms, a typical carbon to nitrogen double bond is about 1.27, and the amide C to N bond measures about 1.33. The amide C=O bond is slightly longer than the C=O bond in a ketone. When the amide is warmed, rotation around the C to N bond can be detected only at high temperature. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which best explains why the amide C to N bond is shorter than a typical C to N single bond?",
  choices:["A. Nitrogen is more electronegative than carbon","B. The nitrogen lone pair is shared with the carbonyl, giving partial double bond character","C. Amides are found in proteins","D. The amide has a hydrogen bond between N to H and C=O"],
  a:"B. Resonance spreads the lone pair across nitrogen, carbon and oxygen, so the C to N bond is part single and part double, and shorter. A is a true statement but doesn't explain the shortening. C is the trap: true, but it says nothing about why the bond is short. D is wrong because those two groups in the same amide point away from each other and don't hydrogen bond."},
 {q:"Why is the amide C=O bond slightly longer than a ketone C=O bond?",
  choices:["A. Resonance puts partial single bond character into the C=O","B. Amide oxygen has more protons","C. Ketones are more polar","D. The amide oxygen is protonated at body pH"],
  a:"A. In the second resonance form, oxygen carries a minus charge with only a single bond to carbon. Blending that in lengthens the C=O a little. B is nonsense, since oxygen always has eight protons. C is wrong because the amide C=O is actually more polarized. D is wrong because amide oxygen is not protonated at body pH."},
 {q:"Why does rotation around the amide C to N bond appear only at high temperature?",
  choices:["A. Heat breaks the peptide bond","B. Rotation must break the overlap that creates partial double bond character, which needs energy","C. Heat makes nitrogen more basic","D. High temperature converts all bonds to cis"],
  a:"B. To rotate, the p orbitals must turn out of line, which breaks the resonance. That costs energy, so only at higher temperature do enough molecules have the energy to rotate. A is wrong because rotation is not hydrolysis. C and D don't follow from the passage."},
 {q:"Discrete question. A segment of a protein has 10 amino acids. How many peptide bonds does it contain, and how many water molecules were released when it formed?",
  choices:[],
  a:"Nine of each. Every peptide bond joins two neighbors, so a chain of n amino acids has n minus 1 peptide bonds. Each bond formed by condensation releases one water. A common slip is answering 10, counting amino acids instead of the links between them."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why the peptide bond is flat.",
 a:"The peptide bond joins a carbon to a nitrogen, and it's drawn as a single bond. But the nitrogen has a pair of electrons that spreads into the neighboring carbon to oxygen double bond. That sharing gives the carbon to nitrogen bond some double bond character, and double bonds don't rotate. So six atoms are locked into a flat, stiff unit, and the chain can only bend at the carbons between those units. That stiffness is what lets proteins form regular helices and sheets, and it also makes the bond tough enough that you need enzymes to digest proteins."},
{p:"<b>Notice what we did.</b> We asked where the electrons actually are, not where the drawing puts them. A drawing is a shorthand. When behavior doesn't match the drawing, follow the electrons."}
]};
