window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q09 = {
title: "How does RNA make protein?",
blocks: [
{p:"Here's a translation problem. An mRNA is written in an alphabet of four letters: A, U, G, C. A protein is written in an alphabet of twenty amino acids. And the two molecules have nothing in common chemically. A nucleotide can pair with a nucleotide, but no amino acid can pair with a codon. So what's the question you should be asking? Not \"what are the steps,\" but \"what molecule could possibly connect a three letter code to the right amino acid?\""},

{h:"Fundamentals"},
{q:"What is translation, in plain words?",
 a:"Reading the sequence of an mRNA and using it to build a protein, one amino acid at a time. It happens on ribosomes, in the cytoplasm or on the rough endoplasmic reticulum."},
{q:"How is an mRNA read?",
 a:"In groups of three bases, called codons. Each codon stands for one amino acid or for stop. Reading starts at a start codon, AUG, which codes for methionine, and continues three bases at a time until a stop codon."},
{q:"What is a transfer RNA, and what does it do?",
 a:"A tRNA is a small RNA folded into a shape like an L. At one end it has three bases, the anticodon, that pair with a codon on the mRNA. At the other end it carries an amino acid. So a tRNA is an adapter: one end speaks nucleic acid, the other speaks protein."},
{q:"If a tRNA can carry any amino acid, what makes sure it carries the right one?",
 a:"Enzymes called aminoacyl tRNA synthetases. There's roughly one for each amino acid. Each recognizes its amino acid and the correct tRNAs, and attaches them. The common wrong answer is that the ribosome checks the amino acid. It doesn't. The ribosome checks only that the codon and anticodon pair. So the synthetases are the true translators. If one attaches the wrong amino acid, the ribosome will put it in the protein."},
{q:"What is a ribosome made of?",
 a:"Ribosomal RNA and proteins, in two parts called the small and large subunits. The small subunit holds the mRNA and checks codon pairing. The large subunit forms the peptide bonds. Bacterial ribosomes are a bit smaller than ours and differ in structure, which matters for antibiotics."},

{h:"Connecting the courses"},
{q:"Is attaching an amino acid to its tRNA uphill or downhill, and what pays for it?",
 a:"Uphill. The cell pays with ATP. The synthetase first joins the amino acid to AMP, releasing pyrophosphate, which is then split into two phosphates. That uses up two high energy phosphate bonds. The amino acid is then moved onto the tRNA, linked by a high energy ester bond. That stored energy later pays for the peptide bond. The amino acid is charged and ready."},
{q:"The ribosome has three sites, A, P and E. What happens at each?",
 a:"The A site accepts the incoming tRNA carrying its amino acid. The P site holds the tRNA attached to the growing chain. The E site is where an empty tRNA exits. Each cycle, a new tRNA arrives at A, the chain is moved onto its amino acid, and the ribosome shifts down the mRNA by one codon. That shift, called translocation, uses GTP and an elongation factor."},
{q:"From Organic Chemistry: what reaction forms the peptide bond?",
 a:"The amino group on the amino acid in the A site acts as a nucleophile. It attacks the carbonyl carbon of the ester linking the growing chain to the tRNA in the P site. The chain transfers to the A site tRNA, and a new amide, the peptide bond, forms. The energy stored in that ester makes the reaction downhill. Here's the striking part: the catalyst at this spot is ribosomal RNA, not protein. The ribosome is a ribozyme."},
{q:"Proteins are built from the N terminus to the C terminus. How does that follow from the chemistry?",
 a:"The first amino acid, methionine, keeps its free amino group. Every new amino acid adds to the carboxyl end of the chain, because the chain is always passed onto the amino group of the newcomer. So the first amino acid stays at the N terminus, and the chain grows at the C terminus, matching the 5 prime to 3 prime reading of the mRNA."},
{q:"How does translation stop, if no tRNA matches a stop codon?",
 a:"A protein called a release factor fits into the A site when a stop codon arrives. It causes water to be added to the ester linking the chain to the last tRNA. The finished protein is released, and the ribosome comes apart. Water always wins, but here the cell decides exactly when."},

{h:"Predicting new cases"},
{q:"Tetracyclines block the A site of the bacterial small subunit. Macrolides like erythromycin block the exit tunnel of the large subunit. Why do both stop bacteria without stopping us?",
 a:"Both target parts of the bacterial ribosome that differ in structure from ours. Tetracyclines stop charged tRNAs from entering, so no new amino acids are added. Macrolides block the tunnel the growing chain must pass through. Our cytoplasmic ribosomes don't bind these drugs as well. Mitochondria have their own ribosomes that resemble bacterial ones, which may explain some side effects of certain antibiotics."},
{q:"Diphtheria toxin inactivates the human elongation factor needed for translocation. Predict what happens to an infected cell.",
 a:"The ribosome can form a peptide bond but can't move to the next codon, so protein synthesis stops. Without new proteins, the cell dies. This toxin is made by bacteria but attacks a human protein, which is why it's dangerous and why vaccination against diphtheria matters."},
{q:"A synthetase makes a mistake and attaches alanine to a tRNA whose anticodon reads a cysteine codon. What does the ribosome do?",
 a:"It puts alanine into the protein wherever that codon appears. The ribosome checks codon and anticodon pairing, not the amino acid. This was shown in a classic experiment where an amino acid already attached to its tRNA was chemically changed, and the new amino acid ended up in the protein. That's the proof that the adapter, not the amino acid, is read."},
{q:"How much energy does adding one amino acid cost the cell?",
 a:"About four high energy phosphate bonds: two from ATP when the synthetase charges the tRNA, one GTP to bring the charged tRNA into the A site, and one GTP to move the ribosome. That makes protein synthesis one of the most expensive things a cell does, which is why cells tightly control it."},

{h:"MCAT level"},
{mcat:{passage:"Researchers made bacterial extracts able to translate mRNA. Drug P blocks the peptidyl transferase site of the large subunit. Drug Q prevents the small subunit from binding charged tRNAs at the A site. In extracts with Drug P, charged tRNAs still bound the A site, but no peptide bonds formed. In extracts with Drug Q, charged tRNAs did not bind the A site. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which molecule is directly blocked by Drug P?",
  choices:["A. Ribosomal RNA that catalyzes peptide bond formation","B. Aminoacyl tRNA synthetase","C. The mRNA start codon","D. The release factor"],
  a:"A. The peptidyl transferase site is formed by ribosomal RNA. B is wrong because charged tRNAs were still available. C is wrong because tRNAs were binding, so the mRNA was being read. D acts only at stop codons."},
 {q:"What would happen to tRNA charging in Drug Q extracts?",
  choices:["A. Charging would continue, because synthetases act before the ribosome","B. Charging would stop, because the A site is blocked","C. Charging would use GTP instead of ATP","D. tRNAs would be charged with the wrong amino acid"],
  a:"A. Synthetases work on free tRNAs, separate from the ribosome. B confuses the two steps. C is wrong because charging uses ATP. D has no basis."},
 {q:"A student claims the results show that both drugs stop translation at the same step. Which response is best?",
  choices:["A. Drug Q blocks tRNA binding, while Drug P blocks the later step of peptide bond formation","B. Both drugs stop translation","C. Correct, because both target the ribosome","D. Correct, because peptide bonds form in the A site"],
  a:"A. The data separate the two steps: binding happens with Drug P, but not with Drug Q. B is the trap: true, but it doesn't address whether they act at the same step. C is true but too broad. D is not what the data show."},
 {q:"Discrete question. A protein has 150 amino acids. Using four high energy phosphate bonds per amino acid, roughly how many are needed to make it, and why is the true number a little different?",
  choices:[],
  a:"About 600, from 150 times 4. The true number differs a little because the first methionine is placed by a special start process rather than the normal elongation step, starting and ending translation use some extra energy, and any errors that get corrected cost more. So 600 is a good estimate, not an exact count."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how RNA makes protein.",
 a:"An mRNA carries a gene's message as three letter codons, but codons can't grab amino acids directly. So the cell uses adapters, tRNAs, that pair with a codon at one end and carry the matching amino acid at the other. Special enzymes load each tRNA with the right amino acid, using ATP. The ribosome reads the mRNA codon by codon, lines up the right tRNAs, and links their amino acids into a chain. When it reaches a stop codon, it releases the finished protein."},
{p:"<b>Notice what we did.</b> We asked how two unrelated alphabets could be connected, and the answer was an adapter. Once you see that the synthetases do the real translating, the ribosome's job and the antibiotic targets make sense."}
]};
