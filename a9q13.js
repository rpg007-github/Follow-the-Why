window.LESSONS = window.LESSONS || {};
window.LESSONS.a9q13 = {
title: "Why do you get one copy of each chromosome from each parent?",
blocks: [
{p:"You have two copies of chromosome 1, two of chromosome 2, all the way to 22, plus a pair of sex chromosomes. One of each pair came from your mother and one from your father. Not two from mom, not three from dad. Exactly one each. That seems almost too tidy. So what's the machinery that guarantees it, and why would biology care so much about getting the count exactly right? Let's take it apart."},

{h:"Fundamentals"},
{q:"Remind yourself: how many chromosomes does a human egg carry, and how many does a sperm carry?",
 a:"23 each, one of every kind. An egg has one chromosome 1, one chromosome 2, and so on, plus one X. A sperm has the same 22 plus either an X or a Y. When they fuse at fertilization, you get 23 pairs, 46 total."},
{q:"So the real question is: how does an egg end up with one of each kind, rather than a random 23?",
 a:"Meiosis. In meiosis I, the two matching chromosomes of each pair, called homologs, find each other and line up side by side. Then the cell pulls the partners to opposite poles. Because they're paired before they're separated, each daughter cell gets exactly one of each kind. A random 23 could give two chromosome 5s and no chromosome 9. Pairing first is what prevents that."},
{q:"Wait. Your mother had two copies of chromosome 7, one from each of her parents. Which one did you get?",
 a:"Either, by chance, and usually a mix of both. During meiosis I the homologs swap segments, called crossing over, so the chromosome 7 in her egg was a patchwork of your grandmother's and grandfather's versions. Then which patchwork went into the egg was random. So you got one copy from your mother, but it's not identical to either of hers."},
{q:"What does it mean that the two copies are homologous? Are they identical?",
 a:"Homologous means they carry the same genes in the same order. They are not identical, because each gene can come in different versions, called alleles. Your mother's copy might carry one allele of a gene for eye color and your father's another. Same genes, possibly different versions. That's why two copies matter: you have a backup, and your two versions can differ."},
{q:"Why is having two copies useful in the first place?",
 a:"A backup. If one copy of a gene is broken, the other copy often makes enough working protein. That's why many genetic diseases are recessive: you need both copies broken to be sick. A carrier, with one broken and one working copy, is usually healthy. Having two copies is like having a spare tire."},

{h:"Connecting the courses"},
{q:"Why does the exact count matter so much? Isn't one extra copy of a gene just more of a good thing?",
 a:"No, and here's where biochemistry comes in. Many proteins work in complexes with fixed ratios, and many pathways are tuned to a certain amount of each enzyme. An extra chromosome raises the dose of hundreds of genes by about 50 percent at once and throws those balances off. That's why trisomy 21, Down syndrome, has wide effects, and why trisomies of most larger chromosomes don't survive pregnancy. Gene dosage is a real thing."},
{q:"If both copies carry the same genes, does it ever matter which parent a copy came from?",
 a:"Sometimes, yes. For a small number of genes, a chemical mark called imprinting silences either the mother's or the father's copy. The marks are mostly methyl groups added to the DNA, a change on top of the sequence rather than in it. For those genes, you depend on just one parent's copy. Prader Willi syndrome and Angelman syndrome both involve the same region of chromosome 15. Losing the father's working copy gives Prader Willi, and losing the mother's gives Angelman. Same region, different parent, different disease."},
{q:"Is it true that you get everything genetic equally from both parents?",
 a:"Not quite. Your mitochondria have their own small circle of DNA, and you got your mitochondria from the egg, so mitochondrial DNA comes from your mother. And a son's Y chromosome comes only from his father. So the nuclear autosomes are one from each parent, but there are exceptions worth knowing."},
{q:"How do the homologs actually find each other and stay together long enough to separate correctly?",
 a:"They pair up in prophase I and are held together along their length by a protein structure called the synaptonemal complex. Crossovers then act as physical links, called chiasmata, that keep each pair connected until anaphase I. In many organisms, a pair that fails to form at least one crossover is more likely to separate wrongly. So crossing over isn't only about variety. It also helps get the count right."},
{q:"Remind yourself from Biology II: how did Mendel's law of segregation predict all this before anyone knew about chromosomes?",
 a:"Mendel saw that each parent passes on only one of its two factors for a trait, and that each gamete gets one or the other with equal chance. That's segregation. Decades later, people watching chromosomes in meiosis realized the chromosomes behave exactly the way Mendel's factors did. Homologs separating in meiosis I is segregation, seen under a microscope."},

{h:"Predicting new cases"},
{q:"A woman's egg forms with both copies of chromosome 21 because they failed to separate. A normal sperm fertilizes it. Predict the outcome.",
 a:"The embryo has three copies of chromosome 21, trisomy 21. Failure to separate is called nondisjunction. The risk of nondisjunction in eggs rises with maternal age. One leading explanation is that eggs start meiosis before birth and pause for decades, and the proteins holding homologs together may weaken over that time, though the full explanation is still being worked out."},
{q:"Rarely, a child inherits both copies of a chromosome from one parent and none from the other. Would the child necessarily be sick?",
 a:"Not necessarily. This is called uniparental disomy. The total count is normal, so dosage is fine for most genes. Trouble comes in two cases: if the chromosome carries imprinted genes, like the chromosome 15 region, or if the one parent was a carrier and passed two copies of the same recessive allele. That second route can produce a recessive disease even though only one parent was a carrier."},
{q:"A bacterium has just one circular chromosome. Does it have the backup protection we talked about?",
 a:"No. With one copy of each gene, any mutation that breaks a gene shows up right away. That's one reason bacteria evolve quickly under antibiotic pressure: a useful mutation is visible immediately. Bacteria do get new genes from other bacteria through processes like conjugation, but that's not the same as inheriting one full set from each of two parents."},
{q:"A plant breeder crosses two plants and gets a fertile offspring with four sets of chromosomes. How can that happen and still work?",
 a:"Plants tolerate extra whole sets far better than animals do. This is called polyploidy, and many crops, like wheat, are polyploid. The key is that every chromosome is increased equally, so the ratios between genes stay balanced. A single extra chromosome throws ratios off. A whole extra set doesn't, at least not in the same way. Balance matters more than the total."},

{h:"MCAT level"},
{mcat:{passage:"A gene on chromosome 15 is imprinted so that only the copy inherited from the father is expressed. A child has a deletion of this region on the chromosome 15 inherited from the father. A second child has two copies of chromosome 15, both inherited from the mother, and no copy from the father. A third child has a deletion of this region on the chromosome 15 inherited from the mother.",
 qs:[
 {q:"Which children are expected to lack expression of the gene?",
  choices:["A. Child 1 only","B. Children 1 and 2","C. Children 1, 2 and 3","D. Child 3 only"],
  a:"B. Only the father's copy is expressed. Child 1 lost the father's copy by deletion. Child 2 has no father's copy at all, because both came from the mother. Child 3 lost the mother's copy, which was silent anyway, so the father's working copy is still there. D is tempting if you forget which parent's copy is the active one."},
 {q:"Which statement best explains why child 2 has a normal chromosome count but still has a problem?",
  choices:["A. Child 2 has a trisomy","B. The two maternal copies carry the imprinting marks that silence the gene","C. The maternal chromosome 15 is smaller than the paternal one","D. Mitochondrial DNA comes from the mother"],
  a:"B. Both copies carry the mother's silencing marks, so neither is expressed. D is the trap: it's a true statement, but mitochondrial inheritance has nothing to do with a nuclear gene on chromosome 15, so it doesn't answer the question. A is wrong because the count is normal."},
 {q:"Imprinting marks are mostly DNA methylation. What does this tell you about the DNA sequence of the silenced copy?",
  choices:["A. It carries a mutation","B. It is usually normal in sequence","C. It has been deleted","D. It has been translated into a different protein"],
  a:"B. Methylation adds a chemical group on top of the DNA without changing the base sequence. That's why imprinting is called epigenetic. A is the common wrong answer, because silencing sounds like damage, but the sequence is usually intact."},
 {q:"Discrete question. A man is a carrier for a recessive disease allele on chromosome 4, and his partner is not a carrier. What is the chance their child has the disease, assuming normal meiosis? What would change with uniparental disomy for chromosome 4 from the father?",
  choices:[],
  a:"With normal meiosis, essentially zero, because the child gets one copy from the mother, which is normal, so at most the child is a carrier. With uniparental disomy where both copies came from the father, the child could receive two copies of his disease allele and have the disease, even though only one parent is a carrier."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why you get one copy of each chromosome from each parent.",
 a:"Your cells carry 23 pairs of chromosomes, and to make an egg or sperm, a cell has to cut that down to one of each. It does this by having the matching chromosomes from each pair find each other, line up, and then get pulled apart, so every egg or sperm gets exactly one of each kind. When an egg and sperm combine, you end up with one copy from mom and one from dad for every pair. Getting the count exactly right matters, because an extra or missing chromosome throws off the balance of hundreds of genes. Having two copies also gives you a backup if one copy of a gene is broken."},
{p:"<b>Notice what we did.</b> We asked why the count had to be exact, and that led us from meiosis to gene dosage, imprinting and real diseases. When something in biology looks too tidy, ask what goes wrong when it isn't."}
]};
