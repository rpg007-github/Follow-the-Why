window.LESSONS = window.LESSONS || {};
window.LESSONS.a3q08 = {
title: "What is oxidation, really?",
blocks: [
{p:"Ask what oxidation means and most students say \"adding oxygen,\" and then think of rust. Fair enough, that's where the word came from. But then you open a biochemistry book and see NAD+ oxidizing a molecule with no oxygen anywhere in the reaction. So either the book is sloppy, or oxidation means something deeper. It's the second one. Once you see what oxidation really is, the whole of energy metabolism reads like one story."},

{h:"Fundamentals"},
{q:"Rust forming on iron, wood burning, sugar turning to carbon dioxide. What do all of these have in common besides oxygen?",
 a:"In every one, something loses electrons to oxygen. Iron gives up electrons and becomes iron ions. Carbon in wood or sugar gives up its electron share and ends up in carbon dioxide. Chemists realized that the electron loss was the real event, and oxygen was just a very common thing to lose electrons to."},
{q:"So what's the general definition?",
 a:"Oxidation is losing electrons. Reduction is gaining electrons. A memory aid students like is OIL RIG: oxidation is loss, reduction is gain. And they always happen together. Electrons don't float around loose in a cell, so if one molecule loses them, another catches them. That paired reaction is called a redox reaction."},
{q:"Why is gaining electrons called \"reduction\"? It sounds backward.",
 a:"It's historical. When metal ores were heated to release pure metal, the ore lost oxygen and the solid got lighter, so it was \"reduced.\" There's also a charge logic: electrons are negative, so gaining them reduces the oxidation number. Once you know it means gaining electrons, the name stops being confusing."},
{q:"In a covalent bond nobody fully loses an electron. So how can a carbon be oxidized?",
 a:"By having its share of electrons pulled away. When carbon bonds to oxygen, the more electronegative oxygen pulls the shared electrons toward itself, so carbon effectively has fewer. When carbon bonds to hydrogen, carbon keeps a slightly larger share. So for carbon, gaining bonds to oxygen or losing bonds to hydrogen counts as oxidation. Losing bonds to oxygen or gaining bonds to hydrogen counts as reduction."},
{q:"Is anything oxidized without something else being reduced?",
 a:"No. That's the single most useful habit for any redox step: ask who loses electrons, who catches them, and where they end up. If you can't name the catcher, you haven't finished reading the reaction."},

{h:"Connecting the courses"},
{q:"From Organic Chemistry, put these in order from most reduced to most oxidized: methanol, carbon dioxide, methane, formic acid, formaldehyde.",
 a:"Methane, then methanol, then formaldehyde, then formic acid, then carbon dioxide. Each step adds a bond to oxygen or removes a bond to hydrogen. The carbon's oxidation number climbs from minus 4 in methane to plus 4 in carbon dioxide. Your liver walks ethanol up a similar ladder: ethanol to acetaldehyde to acetate."},
{q:"In the Krebs cycle, molecules are oxidized but oxygen isn't used. What does the oxidizing?",
 a:"NAD+ and FAD. They're electron carriers. NAD+ catches a hydride, a proton with two electrons, and becomes NADH. FAD catches two hydrogen atoms and becomes FADH<sub>2</sub>. Oxygen itself appears only at the very end, at complex IV, where it catches the electrons those carriers delivered. So most oxidation in your cells happens with no oxygen in the reaction."},
{q:"How do you tell which way electrons will flow between two molecules?",
 a:"Reduction potential, a measure of how strongly something wants electrons, in volts. Electrons flow from the more negative potential to the more positive one. At pH 7, NAD+ and NADH sit near minus 0.32 volts and oxygen and water near plus 0.82 volts. That big gap is why electrons from NADH falling to oxygen release so much energy. Energy in biology is electrons falling toward something that wants them more."},
{q:"Is oxidation the good direction and reduction the bad one?",
 a:"Neither. Breaking down fuel is mostly oxidation, which releases energy. Building things is often reduction, which costs energy. Making fatty acids uses NADPH to put electrons back onto carbons. Photosynthesis reduces carbon dioxide all the way to sugar. A rough rule: catabolism oxidizes, anabolism reduces."},
{q:"An oxidizing agent and the molecule being oxidized: which is which?",
 a:"The oxidizing agent is the one that gets reduced. It causes oxidation by taking electrons. So in the reaction where NAD+ takes electrons from malate, malate is oxidized and NAD+ is the oxidizing agent, and NAD+ itself is reduced to NADH. Students mix these up constantly, so slow down and ask who ends up holding the electrons."},

{p:"Okay. So oxidation is electron loss, measured in a covalent world by who holds the bigger share. Now let's use that to predict things."},

{h:"Predicting new cases"},
{q:"The iron in hemoglobin has to stay in its Fe2+ form to carry oxygen. What happens if it's oxidized to Fe3+?",
 a:"It can't bind oxygen. Hemoglobin with Fe3+ is called methemoglobin. Red blood cells have an enzyme system that uses NADH to keep reducing it back to Fe2+. Some chemicals and drugs can overwhelm that system, and the result is methemoglobinemia, where blood carries less oxygen and can look chocolate brown. One electron on one iron atom decides whether you can deliver oxygen."},
{q:"Some bacteria live with no oxygen at all. Can they still oxidize fuel completely?",
 a:"Many can. Instead of oxygen, they hand electrons to something else that wants them, such as nitrate or sulfate. Those catchers want electrons less strongly than oxygen does, so less energy is released, but the logic is the same. Oxidation was never really about oxygen. It's about having a catcher at the bottom."},
{q:"A cut apple turns brown. What's happening, and why does lemon juice slow it?",
 a:"An enzyme in the apple uses oxygen from the air to oxidize compounds called phenols, which then link into brown pigments. Lemon juice brings vitamin C, which readily gives up electrons itself, and acid, which slows the enzyme. Vitamin C works as an antioxidant by getting oxidized in place of something else. It sacrifices its own electrons."},
{q:"Your cells make reactive forms of oxygen, like hydrogen peroxide. Why is that dangerous, and how do cells cope?",
 a:"These molecules want electrons badly and will take them from fats in membranes, from proteins or from DNA, oxidizing and damaging them. Cells defend themselves with enzymes such as catalase, which breaks hydrogen peroxide down to water and oxygen, and with antioxidants. Oxidative damage plays a part in aging and several diseases, though how much it causes those diseases versus results from them is still being worked out."},

{h:"MCAT level"},
{mcat:{passage:"Standard reduction potentials at pH 7 for four pairs are: NAD+ to NADH, minus 0.32 V; ubiquinone to ubiquinol, plus 0.05 V; cytochrome c with iron going from Fe3+ to Fe2+, plus 0.25 V; and oxygen to water, plus 0.82 V. A more positive value means a stronger pull on electrons.",
 qs:[
 {q:"Which of these is the strongest oxidizing agent?",
  choices:["A. NAD+","B. Ubiquinone","C. Cytochrome c (Fe3+)","D. Oxygen"],
  a:"D. The strongest oxidizing agent is the one that pulls electrons hardest, which has the most positive reduction potential, oxygen at plus 0.82 V. A is the common slip: NADH is a strong electron donor, but NAD+ is the weakest catcher on this list."},
 {q:"In which direction will electrons flow between NADH and ubiquinone?",
  choices:["A. From NADH to ubiquinone","B. From ubiquinol to NAD+","C. No flow, because neither contains oxygen","D. Both directions equally"],
  a:"A. Electrons flow from the more negative potential to the more positive one. NADH gives up electrons and is oxidized. Ubiquinone catches them and is reduced. C reflects the old idea that oxidation needs oxygen, which is exactly the misconception this lesson is about."},
 {q:"Why is oxygen at the end of the electron transport chain instead of at the beginning?",
  choices:["A. Oxygen is the final electron acceptor","B. Oxygen has the most positive reduction potential, so electrons can only fall to it last","C. Oxygen is found in the mitochondrial matrix","D. Oxygen is needed to make carbon dioxide"],
  a:"B. The chain is ordered from carriers that pull weakly to carriers that pull hard, so electrons keep falling. Oxygen pulls hardest, so it has to be last. A is the trap: it's true, but it just restates the fact instead of explaining it. D is wrong because the carbon dioxide's oxygen comes from the fuel and water, not from O<sub>2</sub>."},
 {q:"Discrete question. Use ΔG°' = minus nFΔE°', with F about 96.5 kJ per volt per mole. What is ΔG°' when one NADH hands its two electrons all the way to oxygen?",
  choices:[],
  a:"ΔE°' is plus 0.82 minus minus 0.32, which is 1.14 V. n is 2. So ΔG°' is minus 2 times 96.5 times 1.14, about minus 220 kJ per mole. That's a big drop, enough to pump the protons for roughly two and a half ATP, which is why the cell steps the electrons down a chain instead of releasing it all at once."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what oxidation really is.",
 a:"Oxidation means losing electrons, and reduction means gaining them, and they always happen together. The name came from oxygen because oxygen is so good at grabbing electrons, but plenty of oxidations happen without oxygen at all. In molecules with shared electrons, a carbon is oxidized when it gains bonds to oxygen or loses bonds to hydrogen. Your cells oxidize food by handing its electrons to carriers like NAD+, which finally pass them to oxygen. Burning food, rusting iron and browning apples are all the same thing: electrons moving to something that wants them more."},
{p:"<b>Notice what we did.</b> We stripped a word back to the event underneath it. Oxidation was never really about oxygen. It was about who loses electrons and who catches them."}
]};
