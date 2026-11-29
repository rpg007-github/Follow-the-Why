window.LESSONS = window.LESSONS || {};
window.LESSONS.a1q19 = {
title: "What are isomers, and why do they matter?",
blocks: [
{p:"Starch and cellulose are both long chains of glucose. You can digest a potato. You can't digest a cotton shirt, or a tree. Glucose and galactose have exactly the same atoms, yet a baby born unable to process galactose can get very sick from milk. Ethanol and dimethyl ether have exactly the same formula, and one is a liquid you can drink while the other is a gas. If the atoms are the same, what's different? The arrangement. Molecules with the same formula but different arrangements are isomers, and your body notices every difference."},

{h:"Fundamentals"},
{q:"What are isomers, in plain words?",
 a:"Molecules with the same atoms in the same numbers, so the same molecular formula, but put together differently. Because shape and functional groups decide behavior, isomers can behave very differently."},
{q:"What are the main ways two molecules can be isomers?",
 a:"Two big families. Structural isomers have their atoms connected in a different order, like a carbonyl at the end of a chain versus in the middle. Stereoisomers have the same connections but a different arrangement in space. These include cis and trans forms and mirror image forms."},
{q:"Ethanol and dimethyl ether are both C2H6O. Why is one a liquid and the other a gas at room temperature?",
 a:"They're structural isomers. Ethanol has a hydroxyl, an O and H, so its molecules hydrogen bond to each other strongly, which holds them together as a liquid. In dimethyl ether, the oxygen sits between two carbons, with no hydrogen on it, so the molecules can't donate hydrogen bonds to each other. So it boils far below room temperature."},
{q:"Glucose and fructose are both C6H12O6. What kind of isomers are they?",
 a:"Structural isomers. Glucose has its carbonyl at carbon 1, an aldehyde. Fructose has its carbonyl at carbon 2, a ketone."},
{q:"What does cis and trans mean?",
 a:"Around a double bond, which can't rotate, two groups can sit on the same side, called cis, or on opposite sides, called trans. Since the bond can't twist, the two forms can't turn into each other without breaking the pi bond."},

{h:"Connecting the courses"},
{q:"In Biology I you learned that glucose forms a ring. When the ring closes, the new hydroxyl at carbon 1 can point down or up. Those are the alpha and beta forms. How can one tiny change separate starch from cellulose?",
 a:"Starch links glucoses through the alpha form, and the chain naturally coils into a helix. Cellulose links them through the beta form, so each glucose is flipped relative to the next, and the chains lie straight, hydrogen bonding side by side into fibers. Your digestive enzymes have active sites shaped for the alpha linkage. They can't bind the beta linkage well, so cellulose passes through as fiber. Cows rely on gut microbes that can."},
{q:"Glucose and galactose differ only in which way the hydroxyl points at carbon 4. What does a one position difference mean for metabolism?",
 a:"Enzymes read that hydroxyl. The enzymes of glycolysis are built for glucose, so galactose has to be converted to a glucose form by a short series of enzymes first. In galactosemia, one of those enzymes is missing, galactose and its products build up, and infants can develop liver damage and cataracts if they're fed milk. Sugars differing at one carbon like this are called epimers."},
{q:"In the Krebs cycle, citrate is converted into isocitrate. Same atoms, the hydroxyl just moves one carbon over. Why would the cell bother?",
 a:"Look at where the hydroxyl sits. In citrate, it's on a carbon bonded to three other carbons, with no hydrogen on it. To oxidize an alcohol to a carbonyl, that carbon has to give up a hydrogen with its electrons, and citrate's carbon has none to give. In isocitrate, the hydroxyl is on a carbon that has a hydrogen. Now it can be oxidized: NAD+ catches a hydride, two electrons, and the electrons end up on NADH. The isomerization sets up the next redox step."},
{q:"Glycolysis converts glucose 6 phosphate into fructose 6 phosphate. Why switch to the ketone isomer?",
 a:"Fructose 6 phosphate has a carbon 1 with a free hydroxyl that can take a second phosphate, making fructose 1,6 bisphosphate. That molecule is nearly symmetrical, with a phosphate at each end, so when it's split in half, both halves carry a phosphate and can follow the same pathway. Isomerization is often the cell setting up the next reaction."},

{h:"Predicting new cases"},
{q:"A molecule has four chiral carbons. How many stereoisomers can it have?",
 a:"Up to two to the fourth power, which is 16. Each chiral carbon can have either of two arrangements, and the choices multiply. The open chain form of glucose has four chiral carbons, so there are 16 aldohexose stereoisomers. Glucose, galactose and mannose are three of them."},
{q:"Retinal in your eye switches from 11 cis to all trans when it absorbs light. Predict why that change is useful for vision.",
 a:"The cis form is bent and the trans form is straight. Changing shape changes how retinal fits in its protein pocket, so the protein shifts too, which starts the nerve signal. A tiny isomer flip, caused by one photon, becomes a big shape change in a protein."},
{q:"Two drugs are stereoisomers. Should you expect them to have the same boiling point, solubility and effects in the body?",
 a:"It depends on which kind. Diastereomers, stereoisomers that aren't mirror images, usually have different boiling points and solubilities. Mirror image pairs, called enantiomers, have the same boiling point and solubility in ordinary solvents, but they can behave very differently in the body, because receptors and enzymes are themselves built from mirror image specific molecules. So no, you shouldn't assume the same effects."},
{q:"Unsaturated fats in nature are mostly cis. Predict how a trans fat with the same formula would behave in a membrane.",
 a:"A trans double bond leaves the tail nearly straight, so it packs tightly like a saturated tail. That raises the melting point and makes a membrane less fluid. Trans fats in food are linked to raised LDL cholesterol and heart disease."},
{q:"Is it ever useful that an enzyme can turn one isomer into another?",
 a:"Yes, constantly. Isomerases are a whole class of enzymes. Triose phosphate isomerase in glycolysis converts one three carbon product into the other, so both halves of glucose go through the same remaining steps. Without it, half the carbon would be stuck."},

{h:"MCAT level"},
{mcat:{passage:"Amylose, a form of starch, is glucose linked through alpha 1,4 bonds. Cellulose is glucose linked through beta 1,4 bonds. A researcher incubates each with human salivary amylase and measures the release of free glucose and short sugars. Amylose is broken down quickly. Cellulose shows no breakdown. When cellulose is incubated with an enzyme from a fungus, it is broken down. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What best explains why amylase breaks down amylose but not cellulose?",
  choices:["A. Amylase's active site fits the alpha linkage but not the beta linkage","B. Cellulose contains a different sugar","C. Cellulose is too large to dissolve","D. Amylose has more glucose units"],
  a:"A. Both are glucose chains, and the only difference is the linkage. Enzymes recognize that shape difference. B is the classic error: both are glucose."},
 {q:"The two polymers have the same monomer and the same formula per unit. What kind of difference separates their linkages?",
  choices:["A. A difference in which atoms are bonded","B. A difference in the spatial arrangement at carbon 1","C. A difference in molecular formula","D. A difference in the number of hydroxyl groups"],
  a:"B. Alpha and beta differ in which way the bond points at carbon 1, so it's a stereochemical difference. A is wrong because both connect carbon 1 to carbon 4. C and D are wrong because the formula and groups are the same."},
 {q:"Which statement is true but does not explain the experiment's result?",
  choices:["A. Cellulose chains line up and hydrogen bond into fibers","B. Amylase is specific for the alpha linkage","C. The fungal enzyme can bind the beta linkage","D. Enzymes recognize the shape of the bond they break"],
  a:"A. Cellulose does form strong fibers, which matters for plant cell walls, but the experiment shows the fungal enzyme breaks it down anyway, so fiber strength isn't why amylase fails. B, C and D explain the result."},
 {q:"Discrete question. Fructose in its open chain form has three chiral carbons. How many stereoisomers of a ketohexose are possible, and why fewer than for an aldohexose?",
  choices:[],
  a:"Two to the third power, or 8. In an aldohexose, the carbonyl is at carbon 1, leaving carbons 2 through 5 as chiral centers, four in total. In a ketohexose, the carbonyl is at carbon 2, so carbon 2 is flat and not chiral, leaving only carbons 3, 4 and 5. One fewer chiral center halves the count."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what isomers are and why they matter.",
 a:"Isomers are molecules with exactly the same atoms arranged differently, like two buildings made from the same pile of bricks. The arrangement changes which groups are exposed and what shape the molecule has. Your enzymes and receptors recognize shape, so they can treat isomers as completely different molecules. That's why you can digest starch but not cellulose, even though both are chains of glucose."},
{p:"<b>Notice what we did.</b> We kept the parts list fixed and asked what changed when only the arrangement changed. Same formula is never the end of the story. Ask how it's arranged, and what has to recognize it."}
]};
