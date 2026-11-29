window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q20 = {
title: "How do antibiotics hit bacteria and not you?",
blocks: [
{p:"An antibiotic travels through your entire body, reaching your liver, your kidneys, your brain. It's surrounded by trillions of your own cells. Yet a good antibiotic kills the bacteria and leaves you mostly alone. Both are living cells built from the same kinds of molecules: DNA, proteins, lipids. So how can a drug tell them apart? The question you should be asking is: what do bacteria have that I don't, or have in a different shape?"},

{h:"Fundamentals"},
{q:"Remind yourself from Biology I: what are the big structural differences between a bacterial cell and one of your cells?",
 a:"Bacteria are prokaryotes. They have no nucleus and no membrane bound organelles like mitochondria. Most have a cell wall made of peptidoglycan outside their membrane. Their ribosomes are smaller, called 70S, made of a 30S and a 50S subunit, while your cytoplasmic ribosomes are 80S. And many bacteria make some vitamins, like folate, that you have to get from food. Each difference is a possible target."},
{q:"What is selective toxicity?",
 a:"Hurting the germ much more than the host. The best way to get it is to hit something the bacterium needs that you don't have at all, like a cell wall. The next best is to hit something both of you have, but in different shapes, so the drug fits theirs much better than yours, like ribosomes. Selectivity is rarely perfect, which is where side effects come from."},
{q:"Penicillin targets the bacterial cell wall. Why is that such a good target?",
 a:"Because you don't have one. Human cells have no peptidoglycan and no enzymes for building it. The wall is a mesh of sugar chains linked by short peptide bridges. Penicillin blocks the enzymes that make those crosslinks, called penicillin binding proteins. There's no human version for it to block, so it's one of the safest classes of drugs, apart from allergies."},
{q:"Why does a weakened cell wall kill a bacterium?",
 a:"Water always wins. The inside of a bacterium is packed with dissolved molecules, so water rushes in by osmosis. The wall is what stops the cell from swelling and bursting. If a growing bacterium keeps building and remodeling its wall but can't crosslink the new parts, weak spots form, and the pressure from the water bursts the cell. Think of a thermos that can't hold its pressure."},
{q:"Do antibiotics work against viruses like the flu or a cold?",
 a:"No. Viruses have no cell wall, no ribosomes of their own and no metabolism. They use your cell's machinery to copy themselves. Antibiotics target bacterial structures, so there's nothing in a virus for them to hit. Taking antibiotics for a viral infection doesn't help and gives resistant bacteria a chance to be selected."},

{h:"Connecting the courses"},
{p:"So the cell wall is a clean target. Ribosomes are trickier, since you have them too. Here's where structure begets function earns its place."},
{q:"Antibiotics like tetracycline, gentamicin and azithromycin block bacterial ribosomes. How can they spare yours?",
 a:"Your ribosomes do the same job but are built differently. The ribosomal RNA and proteins have different shapes in the pockets where these drugs bind. A drug designed to fit a pocket in the bacterial 30S or 50S subunit fits poorly in your 40S or 60S. Same function, different structure, so a different fit. It's lock and key at the level of a binding pocket, though the fit is a matter of degree, not all or nothing."},
{q:"Here's the catch. Your mitochondria have their own ribosomes. Why might those resemble bacterial ribosomes?",
 a:"Endosymbiosis. Mitochondria descended from bacteria that were engulfed by an ancestral cell long ago. They still carry their own small circular DNA and their own ribosomes, which look more like bacterial ribosomes than like yours. So drugs aimed at bacterial ribosomes can partly hit mitochondrial ribosomes. That's thought to contribute to some side effects, such as the hearing damage that aminoglycosides like gentamicin can cause."},
{q:"Sulfa drugs block bacteria from making folate. Why doesn't that hurt you?",
 a:"You don't make folate at all. You get it from your diet and absorb it ready made. Many bacteria have to build it themselves, using an enzyme you don't have. Sulfa drugs look like a building block of folate and jam that enzyme. Bacteria need folate to make nucleotides, so without it they can't copy their DNA. Block a pathway you don't use, and you're mostly safe."},
{q:"Trimethoprim blocks an enzyme called dihydrofolate reductase. You have that enzyme too. How is it still selective?",
 a:"Same enzyme name, different shape. Trimethoprim binds the bacterial version thousands of times more tightly than yours, so at normal doses it stops bacteria with little effect on human cells. It's often paired with a sulfa drug, hitting two steps in the same pathway. Notice the difference from the wall: here selectivity comes from a better fit, not from the target being missing."},

{q:"Fluoroquinolones like ciprofloxacin block DNA gyrase, an enzyme that relieves twisting in bacterial DNA. You have related enzymes. Why are they selective?",
 a:"Again, shape. Your cells use topoisomerases with the same general job, but their structures differ from bacterial gyrase, so the drug binds the bacterial enzyme far better. Without gyrase, bacterial DNA gets overwound during copying and breaks, and the bacterium dies."},

{h:"Predicting new cases"},
{q:"Mycoplasma bacteria have no cell wall. Predict whether penicillin will work against them.",
 a:"It won't. With no peptidoglycan wall, there's nothing for penicillin to block. Doctors use drugs that hit the ribosome instead, such as macrolides or tetracyclines. Is it true everywhere? The cell wall is a great target only for bacteria that have one."},
{q:"Gram negative bacteria have an extra outer membrane outside their thin cell wall. Predict how that affects a large drug like vancomycin.",
 a:"Vancomycin is a big molecule that works by binding the ends of the wall's peptide bridges. In Gram positive bacteria the thick wall is exposed on the outside, so it can reach its target. In Gram negative bacteria, the outer membrane acts as a barrier that large molecules like vancomycin generally can't cross. So vancomycin is used mainly for Gram positive infections. A drug has to reach its target to work."},
{q:"Some bacteria make an enzyme called beta lactamase. Predict how they survive penicillin, and how doctors counter it.",
 a:"Penicillin has a strained four membered ring, the beta lactam, which is what reacts with and blocks the wall building enzymes. Beta lactamase breaks that ring open with water before the drug reaches its target, so the drug is inactive. A strained ring is reactive, which is good for blocking enzymes and bad when the bacteria have an enzyme to attack it. Doctors sometimes add a beta lactamase inhibitor, such as clavulanic acid with amoxicillin, which protects the antibiotic."},
{q:"MRSA is resistant to methicillin and most related drugs, but it doesn't destroy them. How else could it survive?",
 a:"It changes the target. MRSA carries a gene for a different penicillin binding protein that still builds the wall but binds these drugs poorly. The drug is present and intact, but it can't grip its target. That's a general lesson: bacteria can resist by destroying the drug, pumping it out, blocking its entry, or changing the target's shape."},

{h:"MCAT level"},
{mcat:{passage:"A new compound was tested on bacteria and on human cells in culture. It stopped protein synthesis in bacteria at low concentration. In human cells, cytoplasmic protein synthesis was unaffected at the same concentration, but at higher concentrations, synthesis of proteins encoded by mitochondrial DNA fell and the cells made less ATP. The compound also blocked protein synthesis in Mycoplasma, which have no cell wall. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What is the most likely target of the compound?",
  choices:["A. Peptidoglycan crosslinking enzymes","B. The bacterial 70S ribosome","C. Human 80S ribosomes","D. DNA gyrase"],
  a:"B. It blocks bacterial protein synthesis and spares human cytoplasmic ribosomes, which points to the 70S ribosome. A is tempting since many antibiotics hit the wall, but Mycoplasma have no wall and their protein synthesis was still blocked. C contradicts the human results."},
 {q:"Why did high concentrations reduce ATP in human cells?",
  choices:["A. The compound blocked glycolysis","B. Mitochondrial ribosomes resemble bacterial ones, so proteins of the electron transport chain made inside mitochondria fell","C. The compound destroyed the cell wall of human cells","D. Human cells stopped taking up glucose"],
  a:"B. Mitochondria make some electron transport chain proteins on their own ribosomes. Block those, and the chain falters, so ATP falls. C is wrong, since human cells have no wall. A and D aren't supported."},
 {q:"Which statement is true and best explains why the compound spared human cytoplasmic protein synthesis?",
  choices:["A. Mitochondria evolved from engulfed bacteria","B. Human cytoplasmic ribosomes have binding pockets shaped differently from bacterial ribosomes","C. Mycoplasma lack a cell wall","D. Bacteria lack a nucleus"],
  a:"B. Different structure means a poor fit for the drug. A, C and D are all true, but none explains why cytoplasmic ribosomes were spared. That's the true but doesn't answer the question trap. A actually explains the mitochondrial effect, a different result."},
 {q:"Discrete question. Penicillin kills bacteria that are actively growing much better than bacteria that are dormant and not dividing. Explain why.",
  choices:[],
  a:"Penicillin doesn't destroy an existing wall. It blocks the crosslinking of new wall material. A growing bacterium is constantly cutting and adding to its wall to expand, so blocked crosslinking leaves weak spots that burst under osmotic pressure. A dormant bacterium isn't building much new wall, so there are few new links to block, and its existing wall stays intact."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how antibiotics hit bacteria and not you.",
 a:"Antibiotics work by hitting something bacteria need that you either don't have or have in a different shape. Penicillin blocks bacteria from building their cell wall, and your cells have no wall, so it leaves you alone. Other drugs jam bacterial ribosomes, which are built differently from yours, so the drug fits theirs much better. Some side effects happen because your mitochondria descended from bacteria and still have similar ribosomes. And because viruses have none of these parts, antibiotics don't work on colds or the flu."},
{p:"<b>Notice what we did.</b> We asked what's different between the two cells, then checked whether each difference is a missing part or a different shape. Selective toxicity is structure begets function applied to drug design."}
]};
