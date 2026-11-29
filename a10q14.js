window.LESSONS = window.LESSONS || {};
window.LESSONS.a10q14 = {
title: "How does a spectrophotometer tell you how much protein you have?",
blocks: [
{p:"You can't see a protein. You can't weigh a few micrograms of it dissolved in a drop of buffer. Yet in lab you put a tube in a machine, it shines a light, and a number comes out that tells you how much protein is there. How can light count molecules? The answer is that molecules steal light, and the more of them there are, the more they steal. Let's see why that works, and when it stops working."},

{h:"Fundamentals"},
{q:"What does a spectrophotometer actually measure?",
 a:"How much light of one chosen color gets through a sample. It shines a beam of a single wavelength through a small container called a cuvette and measures the light that comes out the other side. It compares that with the light that went in. It never sees the protein. It sees the light the protein didn't take."},
{q:"Why would a molecule absorb light at all?",
 a:"Light comes in packets of energy called photons, and each wavelength has its own energy. Electrons in a molecule sit in orbitals with specific energy levels. If a photon's energy matches the gap between an occupied orbital and an empty one, an electron can absorb the photon and jump up. You met this in General Chemistry I with atomic spectra. A molecule absorbs only the wavelengths that match its energy gaps, which is why each substance has its own absorbance pattern."},
{q:"Why does a solution look a certain color?",
 a:"You see the light it doesn't absorb. A solution that absorbs orange and red light looks blue, because blue light passes through to your eye. That's why the Bradford dye looks brown when free and blue when bound to protein: binding changes which wavelengths it absorbs."},
{q:"What are absorbance and transmittance, and how are they related?",
 a:"Transmittance is the fraction of light that gets through. If half gets through, transmittance is 0.5. Absorbance is defined as the logarithm of the light going in divided by the light coming out. An absorbance of 1 means one tenth of the light gets through. An absorbance of 2 means one hundredth. The log scale is chosen because it makes absorbance rise in a straight line with concentration."},
{q:"Why do you measure a blank before your sample?",
 a:"The buffer, the cuvette and even dust absorb or scatter a little light. A blank is the same cuvette and the same buffer with no protein. Setting it to zero means any absorbance you then read comes from what you added. Skip the blank and you count the buffer as protein."},

{p:"Okay, so molecules absorb photons that match their energy gaps. Now, why does more protein mean more absorbance in such a tidy way?"},

{h:"Connecting the courses"},
{q:"The Beer Lambert law says absorbance equals a constant times path length times concentration. Why should absorbance rise in proportion to concentration?",
 a:"Think about one thin slice of the sample. It absorbs a fixed fraction of whatever light reaches it, and the fraction depends on how many molecules are in that slice. Stack many slices and the light gets reduced by the same fraction again and again, which makes transmitted light fall exponentially. Taking the logarithm turns that exponential into a straight line. Double the concentration and you double the absorbance. Double the path length and you double it again, since the light passes twice as many molecules. The constant, called the extinction coefficient, measures how strongly each molecule absorbs at that wavelength."},
{q:"Proteins absorb ultraviolet light at 280 nanometers. Which part of a protein does that, and why?",
 a:"Mostly the aromatic side chains, tryptophan and tyrosine, with a small contribution from phenylalanine. You met aromatic rings in Organic Chemistry: their pi electrons are spread over the ring, which brings the gap between occupied and empty orbitals down into the ultraviolet near 280. Peptide bonds absorb too, but farther into the ultraviolet. So a protein with no tryptophan or tyrosine barely absorbs at 280, and two proteins at the same concentration can give different readings. That's why each protein has its own extinction coefficient."},
{q:"DNA absorbs most strongly at 260 nanometers. Why, and how is that used to check purity?",
 a:"The bases of DNA and RNA are aromatic rings with nitrogen in them, and their energy gaps sit near 260. Labs compare absorbance at 260 with absorbance at 280. Pure DNA gives a ratio near 1.8. Protein contamination raises the 280 reading and pulls the ratio down. Same physics, two different molecules, two different peaks."},
{q:"Why do you use a quartz cuvette at 280 nanometers but a plastic one in the Bradford assay?",
 a:"Ordinary glass and most plastics absorb ultraviolet light, so at 280 they would swamp your reading. Quartz lets ultraviolet light through. The Bradford assay reads at 595, in the visible range, where plastic is clear. Always ask what the container absorbs, not just the sample."},
{q:"The Bradford assay uses a dye called Coomassie blue. Why measure a dye at all, instead of just reading the protein at 280?",
 a:"Sensitivity and fewer surprises. The dye binds proteins mostly through their positively charged side chains, especially arginine, and aromatic side chains, using ionic and nonpolar interactions. Bound, it shifts its absorbance peak toward 595, so the blue color grows with protein. It doesn't depend on tryptophan, and it isn't fooled by DNA absorbing at 280. But the dye binds different proteins somewhat differently, so you compare your sample with a standard curve made from a known protein, often bovine serum albumin."},

{h:"Predicting new cases"},
{q:"Your sample reads an absorbance of 2.5, far above your highest standard. Why shouldn't you just extend the line?",
 a:"At an absorbance of 2.5, less than one percent of the light gets through. The detector is trying to measure a tiny signal, and stray light that sneaks around the sample becomes a big part of what it sees. The reading stops rising in a straight line, so it underestimates the concentration. Dilute the sample until it falls inside your standards, measure, then multiply back by the dilution. The common wrong move is to trust any number the machine prints."},
{q:"A purified enzyme contains no tryptophan and only one tyrosine. What happens if you measure its concentration at 280?",
 a:"You get a very low reading and may badly underestimate it, or the reading may be swamped by small contaminants. A protein's absorbance at 280 depends on what it's made of. Structure begets function, and here composition begets the signal. A dye assay or reading peptide bonds at a lower ultraviolet wavelength would be a better choice."},
{q:"A pulse oximeter clips on your finger and estimates how much of your hemoglobin is carrying oxygen. How could it do that with light?",
 a:"Oxygenated and deoxygenated hemoglobin absorb red and infrared light differently, because oxygen binding changes the electrons around the heme iron. The device shines both colors through the finger and compares the absorbance, using the pulsing part of the signal to focus on arterial blood. It's Beer Lambert applied to a living tissue. Its accuracy can be lower in some situations, such as poor circulation, and some studies have reported less accuracy in people with darker skin, which is an active area of work."},
{q:"You forget to mix your Bradford tubes, and the dye is concentrated near the bottom. Predict what the reading does.",
 a:"It becomes unreliable. The beam passes through only one band of the cuvette, so it samples whatever concentration happens to sit there. Beer Lambert assumes the molecules are spread evenly along the light path. If they aren't, the number no longer reflects the true concentration."},

{h:"MCAT level"},
{mcat:{passage:"A student makes Bradford standards from bovine serum albumin at 0, 0.25, 0.5, 0.75 and 1.0 mg per mL and reads absorbance at 595 nanometers. The readings rise in a nearly straight line. An unknown sample read directly gives an absorbance higher than the 1.0 standard. Diluted fivefold, it gives an absorbance that matches the 0.5 standard. A second unknown is a different protein rich in arginine. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What is the protein concentration of the first unknown before dilution?",
  choices:["A. 0.1 mg per mL","B. 0.5 mg per mL","C. 2.5 mg per mL","D. 5.0 mg per mL"],
  a:"C. The diluted sample matches 0.5 mg per mL, and it was diluted fivefold, so the original is 0.5 times 5, or 2.5. B is the trap of forgetting to multiply back. A comes from dividing instead of multiplying."},
 {q:"Why did the student dilute the first unknown instead of using its first reading?",
  choices:["A. Absorbance above the standards may not fall on the straight line","B. Dilution increases the extinction coefficient","C. Concentrated protein doesn't bind dye","D. The blank was wrong"],
  a:"A. Outside the range of standards, the response may bend, and an extended line can give the wrong value. B is wrong because the extinction coefficient is a property of the molecule and wavelength, not of dilution."},
 {q:"The arginine rich protein gives a high Bradford reading relative to its actual mass. Why?",
  choices:["A. Arginine absorbs light at 595 nanometers","B. The dye binds mainly to positively charged side chains like arginine, so more dye binds per microgram","C. Arginine is aromatic","D. Bradford dye is blue"],
  a:"B. More binding sites per microgram means more dye shifts to its bound form. A is wrong: arginine itself doesn't absorb visible light. D is the trap: true, the dye looks blue when bound, but that doesn't explain why this protein gives a higher reading per microgram."},
 {q:"Discrete question. A protein has an extinction coefficient at 280 nanometers of 0.8 mL per mg per cm. In a 1 cm cuvette, its absorbance is 0.40. What is its concentration?",
  choices:[],
  a:"0.5 mg per mL. Beer Lambert says absorbance equals extinction coefficient times path length times concentration, so concentration equals 0.40 divided by 0.8 times 1, which is 0.5."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how a spectrophotometer tells you how much protein you have.",
 a:"A spectrophotometer shines one color of light through a sample and measures how much comes out the other side. Molecules absorb light when the light's energy matches a jump their electrons can make, and in proteins that's mostly the ring shaped side chains, or a dye that sticks to the protein. The more molecules the light passes, the more light gets absorbed, and absorbance rises in a straight line with concentration. So you measure some samples with known amounts, draw the line, and read your unknown off it. You just have to stay within the range where that line holds."},
{p:"<b>Notice what we did.</b> We asked what the machine actually sees, which is missing light, not protein. Once you know what an instrument really measures, you can predict when its numbers will mislead you."}
]};
