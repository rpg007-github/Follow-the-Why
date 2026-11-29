window.LESSONS = window.LESSONS || {};
window.LESSONS.a9q07 = {
title: "Why is cancer a disease of the cell cycle?",
blocks: [
{p:"Your body makes billions of new cells every day, in your gut lining, skin and bone marrow. Almost every one of those divisions happens at the right time, in the right place, and then stops. Cancer is what happens when that stopping fails. You'll hear \"cancer is uncontrolled cell division,\" and that's a good start. But the question you should be asking is: what normally controls division, and which controls have to break for a cell to keep going?"},

{h:"Fundamentals"},
{q:"Remind yourself of the cell cycle from Biology I. What are its phases?",
 a:"G1, a growth phase where the cell decides whether to divide. S, where DNA is copied. G2, more growth and a check before division. And M, mitosis, where the copies are split into two cells. Cells that have stopped dividing, like most mature neurons, sit in a resting state called G0."},
{q:"What drives a cell from one phase to the next?",
 a:"Pairs of proteins called cyclins and cyclin dependent kinases, or CDKs. The kinase does the work, adding phosphates to target proteins. The cyclin is the on switch: a CDK is inactive without its cyclin partner. Cyclin levels rise and fall through the cycle, and that's what gives the cycle its direction."},
{q:"What is a checkpoint?",
 a:"A place in the cycle where the cell pauses until a condition is met. At the end of G1, it asks whether there are growth signals and whether the DNA is undamaged. At the end of G2, it asks whether DNA copying is complete and correct. During mitosis, it asks whether every chromosome is attached to the spindle before the copies are pulled apart. A checkpoint is a question the cell must answer yes to."},
{q:"Normal cells in a dish stop dividing when they touch each other and when growth factors are removed. Cancer cells often don't. What does that tell you?",
 a:"Normal division depends on permission from outside: growth factors, and space. Cancer cells have often stopped asking for permission. They make their own growth signals, or their signaling pathways are stuck on, or their brakes are missing."},
{q:"Is a single mutation usually enough to cause cancer?",
 a:"No. Most cancers need several changes that pile up over years: a stuck gas pedal, a missing brake, broken DNA repair, and the ability to avoid dying. That's a big reason cancer risk rises with age. The common wrong answer is that one bad gene causes it. An inherited mutation can give a head start, but more changes are still needed."},

{p:"Okay, so we have a gas pedal, the growth signals, and brakes, the checkpoints. Cancer genes come in two kinds, depending on which one they break."},

{h:"Connecting the courses"},
{q:"At the G1 checkpoint, a protein called Rb holds back a transcription factor called E2F, which turns on the genes needed for S phase. How does a growth signal release that hold?",
 a:"Growth signals raise cyclin D, which pairs with CDK4 or CDK6. That kinase adds phosphates to Rb. Phosphorylated Rb changes shape and lets go of E2F, and E2F turns on genes for DNA copying. Structure begets function: a few phosphates change Rb's shape, and its grip lets go. Once enough E2F is free, the cell is committed to divide."},
{q:"Genes that push the cycle forward when they're overactive are called oncogenes. Genes whose loss lets the cycle run are called tumor suppressors. Classify a mutation that keeps Ras stuck on and a mutation that deletes Rb.",
 a:"Ras stuck on is an oncogene, a gain of function: the gas pedal is jammed down. Losing Rb is a tumor suppressor loss: the brake is gone. Both lead to the same place, a cell that enters S phase without proper permission."},
{q:"Why does a cell with damaged DNA usually stop dividing, and what protein is central to that?",
 a:"Copying damaged DNA would lock mistakes into both daughter cells. The protein p53 rises when DNA is damaged, and it turns on genes that halt the cycle, such as a CDK inhibitor called p21. If the damage can't be repaired, p53 can push the cell into apoptosis, a planned self destruction. Losing p53 removes both the pause and the self destruction, which is why it's lost in so many cancers."},
{q:"Normal human cells can divide only a limited number of times. Why, and how do cancer cells get around it?",
 a:"Each time DNA is copied, the very ends of chromosomes, called telomeres, get a little shorter, because the copying machinery can't finish the ends. When telomeres get too short, cells stop dividing. Many cancer cells turn on telomerase, an enzyme that rebuilds telomeres, so the clock never runs out."},
{q:"Is cancer only a disease of the cell cycle?",
 a:"Not entirely, and it's honest to say so. Dividing too much makes a growth. To become deadly, cancer cells usually also invade nearby tissue, spread to distant organs, recruit blood vessels, change their metabolism and hide from the immune system. Cell cycle control is the core, but it isn't the whole story."},

{h:"Predicting new cases"},
{q:"Many chemotherapy drugs damage DNA or block mitosis. Why do they cause hair loss, mouth sores and low blood counts?",
 a:"They hit dividing cells, and they can't tell a cancer cell from a normal fast dividing cell. Hair follicles, the gut lining and bone marrow divide constantly, so they're damaged too. That's the trade off that targeted drugs try to improve."},
{q:"Paclitaxel binds microtubules and stops them from taking apart. Vincristine stops them from forming. Both stop cells in mitosis. Why would opposite effects give the same result?",
 a:"The spindle has to grow, shrink and pull to separate chromosomes. Freeze it either way and chromosomes can't be attached and pulled correctly, so the mitotic checkpoint holds the cell and it often dies. A working machine needs both directions of motion, not just one."},
{q:"Brain tumors in adults rarely come from mature neurons. Using the cell cycle, why might that be?",
 a:"Mature neurons sit in G0 and essentially don't divide. Cancer needs repeated division to accumulate mutations and grow. Most adult brain tumors arise from cells that can still divide, such as glial cells or their precursors. Test the rule on a cell that doesn't cycle and the rule explains the exception."},
{q:"Drugs like palbociclib block CDK4 and CDK6. Which tumors would you predict they'd fail in?",
 a:"Tumors that have lost Rb. The drug works by keeping Rb unphosphorylated so it keeps holding E2F. If Rb is gone, there's nothing for the drug to protect, and E2F is already free. Always ask what the drug needs downstream in order to work."},

{h:"MCAT level"},
{mcat:{passage:"Researchers compare two cell lines. Line 1 has normal Rb and normal p53. Line 2 has normal Rb but no functional p53. Both are exposed to X rays that damage DNA. Line 1 stops in G1 for many hours, and a fraction of cells undergo apoptosis. Line 2 continues into S phase, and many cells later show abnormal chromosomes. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does Line 2 continue into S phase after DNA damage?",
  choices:["A. Line 2 lacks Rb","B. Without p53, the cell doesn't make the CDK inhibitor that halts G1","C. X rays don't damage Line 2's DNA","D. Line 2 has no cyclins"],
  a:"B. p53 normally turns on a CDK inhibitor, so CDKs stay inactive and Rb keeps holding E2F. Without p53 that pause doesn't happen. A contradicts the passage. D would stop the cycle, not let it continue."},
 {q:"Why do abnormal chromosomes appear in Line 2?",
  choices:["A. p53 builds chromosomes","B. Damaged DNA is copied and divided without repair, so errors are passed on","C. Line 2 divides more slowly","D. Apoptosis causes chromosome breaks"],
  a:"B. Skipping the pause means damage is locked in during copying and carried through mitosis. D is backward: apoptosis removes damaged cells rather than making them."},
 {q:"Which statement best explains why loss of p53 promotes cancer?",
  choices:["A. p53 is a transcription factor","B. Cells without p53 neither pause to repair damage nor die when damage is severe, so mutations accumulate","C. p53 is found in the nucleus","D. p53 binds DNA"],
  a:"B. That's the consequence that matters. A, C and D are all true, but they don't answer the question: they describe what p53 is, not why losing it lets mutations pile up."},
 {q:"Discrete question. A cell has 46 chromosomes in G1. How many chromosomes and how many DNA molecules does it have in G2?",
  choices:[],
  a:"Still 46 chromosomes, but 92 DNA molecules, because each chromosome now has two identical sister chromatids joined together. Students often double the chromosome count. The count doesn't double until the sisters are separated in anaphase."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why cancer is a disease of the cell cycle.",
 a:"Your cells divide only when they get permission and pass a series of checkpoints that ask whether the DNA is intact and whether division is needed. Some genes act like a gas pedal for division, and others act like brakes or call for self destruction when DNA is damaged. Cancer starts when mutations jam the gas pedal on and break the brakes, so a cell keeps dividing when it shouldn't. Each extra division makes more mistakes possible, so the cells keep getting worse. Many cancer drugs work by stopping division, which is also why they harm other fast dividing cells like hair and gut lining."},
{p:"<b>Notice what we did.</b> We asked what normally stops division, and then every cancer gene and every drug fit as either a pedal, a brake or a checkpoint."}
]};
