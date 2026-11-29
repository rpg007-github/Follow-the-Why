window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q13 = {
title: "How does UV light damage DNA?",
blocks: [
{p:"You can sit under a bright lamp all day and nothing happens to your skin. Sit in the summer sun for an hour and you burn, and years of that raise your risk of skin cancer. Both are light. So what is it about ultraviolet light that lets it reach into a cell and change the DNA? Okay, let's follow the energy, because the answer is physics and chemistry working together."},

{h:"Fundamentals"},
{q:"What makes UV light different from visible light?",
 a:"Shorter wavelength, and so more energy in each photon. From Physics, the energy of a photon is E equals hc divided by wavelength. Halve the wavelength and you double the energy. Visible light runs from roughly 400 to 700 nanometers. UV is shorter than 400. So each UV photon carries more energy than any photon of visible light."},
{q:"For light to do anything to a molecule, what has to happen first?",
 a:"The molecule has to absorb it. Light passing straight through does nothing. DNA bases are flat rings with alternating double bonds, and those ring systems absorb strongly in the UV, around 260 nanometers. They don't absorb visible light, which is why DNA in a tube looks clear. That's the first reason the lamp is harmless and the sun isn't: DNA can't absorb visible light."},
{q:"What's the main damage UV causes in DNA?",
 a:"It fuses neighboring bases. When two pyrimidines, usually two thymines, sit next to each other on the same strand, an absorbed UV photon can make them form new covalent bonds to each other. The result is called a pyrimidine dimer. The most common form joins the two bases through a four membered ring of carbons, called a cyclobutane ring."},
{q:"Why is a dimer a problem? The bases are still there.",
 a:"Structure begets function. The two fused bases are pulled toward each other, which kinks the helix and distorts their ability to pair. DNA polymerase and RNA polymerase need a smooth template to read. At a dimer they stall, or they put in the wrong base. So a dimer blocks copying and reading, and if it's copied wrong, it becomes a mutation."},
{q:"Which kind of UV is mostly responsible for this damage at Earth's surface?",
 a:"UVB. The shortest, most energetic band, UVC, is almost entirely absorbed by ozone and oxygen high in the atmosphere, so very little reaches you. UVB gets through in part and is absorbed directly by DNA. UVA, the longest, reaches you in the largest amount but is absorbed by DNA only weakly. It harms cells mainly indirectly, by generating reactive oxygen species."},

{h:"Connecting the courses"},
{p:"So now ask: why thymines next to each other? Take the molecule apart and look at what in it can react."},
{q:"Remind yourself from Organic Chemistry: what does absorbing a photon do to a molecule?",
 a:"It boosts an electron from a filled orbital into a higher, empty one. The molecule is now in an excited state, and its double bonds behave differently. An excited carbon to carbon double bond can react with a nearby double bond to make two new single bonds and a ring. In thymine, the reactive spot is the double bond between carbons 5 and 6. When two thymines are stacked right next to each other, those double bonds are close enough to join."},
{q:"Why does it happen between neighbors on the same strand, not across the helix?",
 a:"Because of base stacking. Bases on the same strand are stacked like a pile of coins, about a third of a nanometer apart, with their rings facing each other. That puts the reactive double bonds of neighbors almost on top of each other. Bases across the helix are paired edge to edge by hydrogen bonds, not stacked face to face, so their double bonds don't line up."},
{q:"Purines absorb UV too. Why do dimers form mainly at pyrimidines?",
 a:"Honest answer: it's a mix of their chemistry and geometry. The carbon 5 to carbon 6 double bond of thymine and cytosine sits in a good position to react with its stacked neighbor, and the excited states of pyrimidines favor this ring forming reaction. You don't need every detail. The key point is that the damage happens at runs of pyrimidines, so a mutation caused by UV tends to show up where two pyrimidines sit side by side."},
{q:"X rays also cause cancer. Is X ray damage the same as UV damage?",
 a:"No. X rays carry far more energy per photon. They're ionizing, which means they knock electrons right off molecules, often water, creating reactive radicals that break the DNA backbone and can cut both strands. UV is not ionizing. It excites electrons without removing them, so it mostly rearranges bonds between neighboring bases. Different energy, different chemistry, different damage."},

{q:"Where does UV damage happen in your body, and why there?",
 a:"In the skin, mostly in the outer layers. UV photons are absorbed within the first fraction of a millimeter of tissue, so they never reach your liver or brain. That's why UV causes skin cancers and cataracts in the eye, both tissues that light actually reaches. The damage happens where the photons are absorbed."},

{h:"Predicting new cases"},
{q:"Skin cancers from sun exposure often carry a C to T change, sometimes two side by side as CC to TT, at spots where two pyrimidines sit together. Why is that a fingerprint of UV?",
 a:"Because UV makes dimers at neighboring pyrimidines, and a cytosine inside a dimer is unstable. It tends to lose its amine group and become uracil, which pairs with adenine. When the DNA is copied, an A goes in across from it, and the next round puts in a T. So C becomes T exactly where dimers form. Finding that pattern in a tumor's DNA points to sunlight as a cause."},
{q:"People with xeroderma pigmentosum can't remove pyrimidine dimers. Predict what happens to them.",
 a:"Dimers build up in sun exposed skin. Cells either die or copy the damage into mutations, so these patients burn extremely easily and develop skin cancers at a very young age, at rates far higher than the general population. They must strictly avoid sunlight. The disease proves that the dimer, not the light itself, is what causes the cancer, because the same sun is harmless to cells that can repair it."},
{q:"Why does darker skin give more protection against UV damage?",
 a:"Melanin. It's a pigment that absorbs UV and turns much of that energy into harmless heat before it reaches DNA. Melanocytes pass melanin to skin cells, where it sits over the nucleus like a cap. More melanin means fewer photons reach the DNA. It's protection, not immunity, so people of every skin tone can still get skin cancer."},
{q:"Many bacteria and plants have an enzyme called photolyase that undoes dimers. Placental mammals, including you, don't. What does that change about your options?",
 a:"Photolyase uses visible light energy to break the ring and return the two bases to normal, a direct reversal. Without it, your cells have to cut out the damaged stretch and rebuild it, a process called nucleotide excision repair. Same goal, more work. Is it true everywhere? No: the repair tools differ across life, even though the damage is the same."},

{h:"MCAT level"},
{mcat:{passage:"Bacterial cultures were exposed to the same dose of UVC and then split into two groups. One group was kept in the dark for two hours. The other was placed under visible light for two hours. Both were then plated to count survivors. Survival was much higher in the group kept under visible light. A strain lacking the photolyase gene showed equal survival in both groups. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What best explains the higher survival under visible light?",
  choices:["A. Visible light killed competing bacteria","B. Photolyase used visible light to reverse pyrimidine dimers","C. Visible light supplied heat that sped growth","D. Visible light caused new mutations that helped survival"],
  a:"B. Photolyase captures visible light energy to split the dimer ring. The mutant result confirms it: without photolyase, light makes no difference. C sounds reasonable, but it would help the mutant too, and it didn't."},
 {q:"Why did the experimenters use UVC rather than visible light to cause the damage?",
  choices:["A. UVC is the most common light reaching Earth's surface","B. DNA bases absorb UVC strongly and visible light hardly at all","C. UVC is ionizing radiation","D. Visible light cannot pass through a culture dish"],
  a:"B. Damage requires absorption, and DNA absorbs near 260 nanometers, inside the UVC range. A is false, since ozone absorbs nearly all UVC. C is false, because UV isn't ionizing. D is false."},
 {q:"Which statement is true and also explains why the photolyase mutant's survival didn't improve under light?",
  choices:["A. Pyrimidine dimers distort the DNA helix","B. UVC photons carry more energy than visible photons","C. Without photolyase, visible light cannot be used to reverse dimers","D. Bacteria also have nucleotide excision repair"],
  a:"C. A, B and D are all true statements about DNA damage and repair, but none of them explains why light didn't help the mutant. That's the true but doesn't answer the question trap. Only C connects the missing enzyme to the missing light effect."},
 {q:"Discrete question. A photon of 250 nanometer UV and a photon of 500 nanometer green light are compared. How do their energies compare, and why does it matter for DNA?",
  choices:[],
  a:"Energy is inversely proportional to wavelength, so the 250 nanometer photon carries twice the energy of the 500 nanometer one. More important, DNA bases absorb near 250 to 260 nanometers and essentially don't absorb at 500. A photon must be both energetic enough and absorbed to cause damage."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how UV light damages DNA.",
 a:"UV light has shorter wavelengths than visible light, so each photon carries more energy. The bases in DNA absorb UV, which excites them. When two of the bases called pyrimidines sit next to each other on a strand, an excited one can bond to its neighbor, fusing them into a dimer. That kink stalls the machines that read and copy DNA, and if it's copied wrong it becomes a permanent mutation. Enough of those mutations in the right genes can lead to skin cancer, which is why sunscreen and shade matter."},
{p:"<b>Notice what we did.</b> We asked what had to happen first, absorption, and then what the absorbed energy could do to the bonds sitting nearby. When light causes harm, follow the photon to the molecule that absorbs it."}
]};
