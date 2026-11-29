window.LESSONS = window.LESSONS || {};
window.LESSONS.a10q17 = {
title: "Why does antibiotic resistance spread?",
blocks: [
{p:"Penicillin was introduced as a medicine in the 1940s, and resistant bacteria were being reported within a few years. Today some infections resist nearly every drug we have. How can bacteria adapt so fast to drugs designed by chemists? People often say bacteria \"get used to\" antibiotics, like a body getting used to coffee. That's not what's happening. Let's take apart what is, because it explains why resistance spreads and what slows it."},

{h:"Fundamentals"},
{q:"What does an antibiotic do?",
 a:"It kills bacteria or stops them from growing by hitting something bacteria need that your cells either lack or make differently. Penicillin blocks the building of the bacterial cell wall, made of peptidoglycan, which human cells don't have. Other antibiotics block bacterial ribosomes, which differ in structure from the ribosomes in your cytoplasm. A good antibiotic is a targeted difference."},
{q:"Do antibiotics work against viruses?",
 a:"No. Viruses have no cell wall, no ribosomes of their own and no metabolism to block. They use your cell's machinery. That's why antibiotics don't help a cold or the flu, and why using them for viral infections only gives bacteria in your body more chances to become resistant without any benefit."},
{q:"What does it mean for a bacterium to be resistant?",
 a:"It can survive and grow at a drug concentration that would kill or stop a normal, susceptible bacterium. Resistance belongs to the bacterium, not to you. Your body doesn't become resistant to antibiotics. The bacteria living in or on you do."},
{q:"Where does resistance come from in the first place?",
 a:"From genes. Some arise by random mutation, a change in DNA that happens to alter the drug's target or how the cell handles the drug. Others already existed in nature, because many antibiotics come from soil microbes that use them against each other, and resistance genes evolved alongside them long before medicine. The drug doesn't create the resistance gene. It reveals and rewards it."},
{q:"Why do bacteria adapt so much faster than we do?",
 a:"Numbers and speed. Some bacteria can divide as often as every 20 minutes under ideal conditions, and an infection can contain billions of cells. Even a rare mutation will be present in some cell somewhere. With so many generations so quickly, selection has lots of material and lots of rounds to work with."},

{p:"So resistance is natural selection acting on huge, fast populations. But bacteria have one more trick that animals mostly don't."},

{h:"Connecting the courses"},
{q:"Bacteria can pass genes to each other, even across species. What are the three main ways?",
 a:"Conjugation, where one cell passes a small circle of DNA called a plasmid to another through a direct connection. Transformation, where a cell takes up loose DNA from its surroundings, often from a dead cell. Transduction, where a virus that infects bacteria accidentally carries bacterial genes from one cell to the next. Together these are called horizontal gene transfer, as opposed to vertical transfer from parent to offspring. This is the big reason resistance spreads so fast: a gene doesn't have to arise again. It can be shared."},
{q:"How does a beta lactamase protect a bacterium from penicillin?",
 a:"Penicillin has a four membered ring called the beta lactam ring, a strained amide that you can picture from Organic Chemistry. That strained ring is what lets penicillin react with and block the enzymes that build the cell wall. Beta lactamase is an enzyme that breaks open the ring by hydrolysis, adding water across the amide bond. Opened, penicillin can no longer block anything. Water always wins, and here the bacterium uses an enzyme to make sure it wins fast."},
{q:"Besides destroying the drug, what other strategies can a bacterium use?",
 a:"Change the target, so the drug no longer binds. MRSA, for example, carries a gene for a cell wall building enzyme that penicillin type drugs bind poorly. Pump the drug out, using efflux pumps in the membrane that push it out faster than it gets in. Or keep it from getting in by changing the pores in the outer membrane. Destroy it, avoid it, ignore it or eject it."},
{q:"Why are some infections treated with amoxicillin combined with clavulanic acid?",
 a:"Clavulanic acid has little antibacterial power on its own, but it binds and blocks many beta lactamases. With the enzyme tied up, amoxicillin survives long enough to reach its target. It's a competitive strategy you can explain with enzyme kinetics: occupy the active site so the real substrate, in this case the drug, is spared."},
{q:"Why are infections with many gram negative bacteria often harder to treat?",
 a:"Gram negative bacteria have an extra outer membrane outside their thin cell wall, and that membrane is a barrier many drugs cross poorly. Drugs have to slip through protein pores, and the bacteria can change or reduce those pores and pump out what gets in. Structure begets function, and here an extra layer of structure means an extra layer of protection."},

{h:"Predicting new cases"},
{q:"Many resistance genes travel on plasmids that carry several resistance genes together. Predict what happens when a patient takes just one antibiotic.",
 a:"That one drug selects for the whole plasmid, so the bacteria that survive are also resistant to the other drugs whose genes ride along. That's how multidrug resistance can increase even when only one antibiotic is used. Selecting for one trait drags along whatever is physically linked to it."},
{q:"If you stop using an antibiotic for years, should resistance to it disappear?",
 a:"Sometimes it declines, but often slowly or not much. Carrying a resistance gene can cost a bacterium some growth speed, so without the drug, susceptible bacteria may outgrow resistant ones. But bacteria often pick up second mutations that reduce that cost, and resistance genes can be linked to other useful genes. The common wrong assumption is that resistance always fades once the drug is gone."},
{q:"Antibiotics are also used in livestock. Why might that affect resistance in human infections?",
 a:"Every use selects for resistant bacteria wherever the drug is, including in animal guts. Those bacteria and their resistance genes can reach people through food, water and contact, and horizontal gene transfer can pass the genes into bacteria that infect humans. That's why many health agencies push to reduce routine antibiotic use in animals."},
{q:"Why is a hospital a hot spot for resistant bacteria?",
 a:"Heavy antibiotic use selects for resistance, and many patients are very sick, have catheters or wounds and stay close together. Resistant bacteria can spread from person to person on hands and equipment. That's why handwashing, cleaning and careful choice of antibiotics are central to infection control. Selection plus spread is the whole story."},

{h:"MCAT level"},
{mcat:{passage:"Two strains of a bacterium are mixed. Strain A carries a plasmid with a beta lactamase gene and is resistant to ampicillin, a penicillin type drug. Strain B lacks the plasmid and is susceptible, but it carries a chromosomal gene that lets it grow without the amino acid tryptophan, which strain A can't do. After the strains are grown together without any drug, cells are plated on medium containing ampicillin and lacking tryptophan. Colonies grow. When the strains are separated by a filter that blocks cells but lets DNA pass, no colonies grow. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What best explains the colonies that grew on the selective plates?",
  choices:["A. Strain B received the resistance plasmid from strain A","B. Ampicillin caused mutations in strain B","C. Strain A learned to make tryptophan","D. Both strains became resistant because they were together"],
  a:"A. Only a cell with both traits survives both conditions, and strain B already has the tryptophan gene. Getting the plasmid gives it resistance. B is wrong because there was no drug during mixing, and drugs select rather than create resistance."},
 {q:"What does the filter result suggest about how the plasmid moved?",
  choices:["A. Transformation, since DNA passed the filter","B. Conjugation, which needs cell to cell contact","C. Transduction by a virus","D. Vertical inheritance"],
  a:"B. Loose DNA could pass the filter, so if transformation were the main route, colonies should still have grown. Blocking contact stopped the transfer, which points to conjugation. A is the trap: it's true that DNA passed the filter, but that fact rules out transformation as the explanation rather than supporting it."},
 {q:"Which molecular event makes strain A resistant to ampicillin?",
  choices:["A. Breaking open the drug's beta lactam ring by hydrolysis","B. Building a thicker cell wall","C. Blocking its own ribosomes","D. Making tryptophan"],
  a:"A. Beta lactamase hydrolyzes the strained ring, inactivating the drug. D is true of strain B and irrelevant to resistance."},
 {q:"Discrete question. A bacterium divides every 20 minutes. Starting from one resistant cell with unlimited food, about how many cells are there after 5 hours?",
  choices:[],
  a:"About 32,768. Five hours is 300 minutes, which is 15 divisions of 20 minutes. Each division doubles the count, so one cell becomes 2 to the 15th power, which is 32,768. Real growth slows as food runs out, but the point holds: one survivor becomes many quickly."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why antibiotic resistance spreads.",
 a:"In any big group of bacteria, a few may already carry genes that let them survive a drug, either from random mutation or from genes that exist in nature. When an antibiotic kills the others, those few survive and multiply, so the drug itself selects for resistant bacteria. Bacteria also pass resistance genes to each other, even to other species, on small loops of DNA. Bacteria multiply very fast, so this happens in days, not centuries. That's why using antibiotics only when they're really needed helps slow resistance."},
{p:"<b>Notice what we did.</b> We separated where a trait comes from from why it spreads. The gene arises by chance or by sharing, and the drug only decides who survives. Whenever something changes fast in a population, ask both questions."}
]};
