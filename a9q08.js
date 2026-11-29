window.LESSONS = window.LESSONS || {};
window.LESSONS.a9q08 = {
title: "What is a tumor suppressor?",
blocks: [
{p:"Some families have a striking pattern: cancer in a mother, an aunt, a grandmother, often at young ages. Yet the gene they inherited isn't a cancer gene in the usual sense. It's a gene that protects against cancer, and they inherited one broken copy. So why would losing a protective gene be enough to raise risk, and why doesn't everyone with that broken copy get cancer right away? That puzzle is what a tumor suppressor is all about."},

{h:"Fundamentals"},
{q:"In plain words, what is a tumor suppressor?",
 a:"A gene whose normal job is to restrain cell division, repair DNA, or make a damaged cell die. Think of it as a brake or a safety inspector. Cancer happens when the brake is lost, so the danger comes from losing its function."},
{q:"You have two copies of most genes, one from each parent. If one copy of a tumor suppressor is broken, is the cell still protected?",
 a:"Usually yes. One working copy often makes enough protein to do the job. So for most tumor suppressors, both copies must be lost in a cell before that cell loses the brake. At the level of a single cell, that makes the loss recessive."},
{q:"Then why do families with one inherited broken copy have high cancer risk?",
 a:"Every cell in their body starts with only one good copy. It takes just one more hit, a mutation or deletion in that remaining copy, in any one of billions of cells, to lose the brake. People without the inherited mutation need two separate hits in the same cell, which is much less likely. So the trait looks dominant in the family tree even though it's recessive in the cell. This is called the two hit hypothesis."},
{q:"Where did that idea come from?",
 a:"From retinoblastoma, an eye tumor in children. Children who inherited one broken copy of the Rb gene often got tumors in both eyes, at younger ages. Children without the inherited mutation usually got a single tumor in one eye, later. Inherited cases need one more hit; sporadic cases need two, so they're rarer and later."},
{q:"How is that different from an oncogene?",
 a:"An oncogene is a gas pedal stuck on, a gain of function. One mutated copy is enough, because the overactive protein acts regardless of the normal copy. A tumor suppressor is a lost brake, a loss of function, and usually both copies have to go."},

{h:"Connecting the courses"},
{q:"Rb is one tumor suppressor. What does it actually do in the cell cycle?",
 a:"Rb holds a transcription factor called E2F, which turns on genes needed to copy DNA. As long as Rb grips E2F, the cell stays in G1. Growth signals activate kinases that phosphorylate Rb, and it lets go. Lose Rb and E2F is always free, so the cell can enter S phase without permission."},
{q:"p53 is often called the guardian of the genome. Why?",
 a:"p53 is a transcription factor that rises when DNA is damaged. It turns on genes that pause the cycle, such as the CDK inhibitor p21, genes that help repair DNA, and, if the damage is too great, genes that trigger apoptosis. Normally a protein called MDM2 keeps p53 low by tagging it for destruction. Damage stops that, so p53 builds up. p53 is mutated in a large share of human cancers, often estimated at around half."},
{q:"BRCA1 and BRCA2 don't directly control the cell cycle. Why are they still tumor suppressors?",
 a:"They help repair a dangerous kind of damage, breaks through both strands of DNA, using a careful method called homologous recombination that copies the matching sequence from a sister chromatid. Without them, breaks get patched sloppily, and mutations pile up in other genes. They're sometimes called caretakers: they don't stop division themselves, they keep the genome clean. Inherited mutations raise the risk of breast, ovarian and some other cancers."},
{q:"Human papillomavirus causes most cervical cancers. Its proteins E6 and E7 don't mutate the cell's genes. How do they cause cancer?",
 a:"They disable the brakes as proteins. E6 helps target p53 for destruction, and E7 binds Rb and frees E2F. The genes are fine, but the proteins they make are neutralized. That's a nice test of the idea: what matters is losing the function, by any route. It's also why the HPV vaccine prevents cancer."},
{q:"p53 works as a group of four identical proteins. Why could one mutated copy act worse than a simple loss?",
 a:"If mutant p53 joins normal p53 in the group of four, the whole group can fail. So one bad copy can poison the good ones, called a dominant negative effect. That's an honest exception to the both copies rule. Some tumor suppressors also cause trouble when only one copy is lost, because half the protein isn't quite enough."},

{h:"Predicting new cases"},
{q:"People with Li Fraumeni syndrome inherit one broken copy of the p53 gene. Predict their cancer pattern.",
 a:"High lifetime risk of many different cancers, often starting young, because p53 guards DNA in nearly every tissue. Contrast that with Rb, whose inherited loss most famously shows up in the eye. A broad job predicts a broad pattern."},
{q:"Familial adenomatous polyposis comes from an inherited broken copy of the APC gene. Patients grow hundreds of colon polyps. Why so many?",
 a:"The colon lining divides constantly, so there are huge numbers of cells, each needing only one more hit to lose APC entirely. Each cell that loses it can start a polyp. APC normally helps destroy a growth signal protein called beta catenin, so losing it leaves beta catenin active and drives division. Without treatment, colon cancer is nearly certain, which is why preventive surgery is often recommended."},
{q:"PARP is an enzyme that helps repair single strand breaks in DNA. PARP inhibitors such as olaparib are used in some cancers with BRCA mutations. Why do they hurt the tumor more than normal cells?",
 a:"Unrepaired single strand breaks turn into double strand breaks when the DNA is copied. Normal cells still have BRCA and can fix those. Tumor cells that lost BRCA can't. Block PARP, and the tumor cells drown in breaks they can't repair, while normal cells survive. Losing either repair route alone is survivable; losing both is lethal. That's called synthetic lethality."},
{q:"A drug that blocks MDM2 is tested in two tumors, one with normal p53 and one with mutant p53. Which would respond?",
 a:"The one with normal p53. Blocking MDM2 lets p53 build up, but only working p53 can pause the cycle or trigger apoptosis. If p53 itself is broken, saving it from destruction doesn't help. Always ask whether the drug's target needs a working partner downstream."},

{h:"MCAT level"},
{mcat:{passage:"Tumors from patients with an inherited mutation in one copy of a tumor suppressor gene are analyzed. In nearly every tumor, the remaining normal copy is also lost, often by deletion of the chromosome region containing it. Normal tissue from the same patients still has one normal copy. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What best explains why the normal copy is lost in tumors?",
  choices:["A. Losing both copies removes the gene's protective function, giving those cells a growth advantage","B. The normal copy causes cancer","C. Deletions only happen in tumor cells","D. The inherited mutation is dominant in each cell"],
  a:"A. Cells that lose the second copy lose the brake and outgrow their neighbors, so tumors are full of them. D is the trap: the trait looks dominant in families, but at the level of a cell, one good copy is usually enough. B is backward."},
 {q:"Why does normal tissue keep one normal copy?",
  choices:["A. Normal cells can't lose genes","B. Most cells never get the second hit, and those that keep one copy remain protected","C. The normal copy is repaired from the mutant copy","D. Normal tissue lacks the gene"],
  a:"B. The second hit is a rare event in any one cell. A is false; deletions can happen anywhere, but they only expand into a tumor when they help the cell grow."},
 {q:"A student says these patients get cancer because \"the gene encodes a protein.\" Why is this a weak answer?",
  choices:["A. The gene doesn't encode a protein","B. It's true, but it doesn't explain why losing both copies leads to cancer","C. Tumor suppressors are RNA only","D. Proteins can't control division"],
  a:"B. Almost every gene encodes a protein, so the statement is true but doesn't answer the question. The point is that the protein restrains growth, and losing both copies removes that restraint."},
 {q:"Discrete question. In a sporadic tumor, a cell must lose both copies of a tumor suppressor by two independent events. If each event occurs in a given cell with a chance of one in a million, roughly what is the chance a cell gets both? And for a person who inherited one broken copy?",
  choices:[],
  a:"Sporadic: one in a million times one in a million, or one in a trillion, per cell. Inherited: only one more event is needed, so one in a million per cell. That millionfold difference, spread across billions of cells, is why inherited mutations make cancer so much more likely and earlier. The numbers here are chosen for the arithmetic, not real rates."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what a tumor suppressor is.",
 a:"A tumor suppressor is a gene that acts like a brake on cell division or a repair crew for DNA. You have two copies, and usually one working copy is enough to keep a cell safe. Cancer can start when a cell loses both copies, so the brake is gone. People who inherit one broken copy have higher cancer risk because each of their cells is already halfway there. Famous examples are p53, which stops cells with damaged DNA, and BRCA1 and BRCA2, which repair broken DNA."},
{p:"<b>Notice what we did.</b> We solved a puzzle that seemed contradictory, a recessive gene that runs in families like a dominant one, by asking what happens in one cell versus the whole body."}
]};
