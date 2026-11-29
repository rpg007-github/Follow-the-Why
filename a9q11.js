window.LESSONS = window.LESSONS || {};
window.LESSONS.a9q11 = {
title: "What is apoptosis, and why would a cell kill itself?",
blocks: [
{p:"Look at your hands. Early in development, your fingers were joined by tissue, like a paddle. The cells in between didn't get pushed aside. They killed themselves, neatly, on schedule. Your body does this with billions of cells every day. That sounds wasteful, maybe even crazy. So what's the question you should be asking? Not just \"how does a cell die,\" but why would a body build a self destruct program into every cell, and how does it die without hurting its neighbors?"},

{h:"Fundamentals"},
{q:"In plain words, what is apoptosis?",
 a:"Programmed cell death: a cell carrying out an orderly plan to take itself apart. The cell shrinks, its DNA is cut into pieces, its membrane forms bubbles, and it breaks into small packages that neighboring cells or immune cells eat. Nothing spills out."},
{q:"How is that different from a cell dying from injury, like a burn or a lack of blood flow?",
 a:"That's called necrosis. The cell swells, its membrane bursts, and its contents spill into the tissue. Those contents trigger inflammation, which can damage neighbors. Apoptosis is quiet; necrosis is messy. The common wrong answer is that dead is dead. How a cell dies matters to everything around it."},
{q:"Why would a body want cells to kill themselves? Give three reasons.",
 a:"Sculpting during development, like clearing the tissue between fingers. Removing dangerous cells, such as cells with badly damaged DNA or cells infected by viruses. And removing cells that are no longer needed or are harmful, like immune cells that would attack your own body. In each case, the body is better off without that cell."},
{q:"What enzymes actually take the cell apart?",
 a:"Caspases. They're proteases, enzymes that cut proteins, and they use a cysteine in their active site to cut right after an aspartate in their targets. That's where the name comes from. They cut structural proteins, repair enzymes and the inhibitor that keeps a DNA cutting enzyme in check, so the cell dismantles itself from the inside."},
{q:"If caspases can destroy a cell, why don't they kill every cell all the time?",
 a:"They're made in an inactive form, called a procaspase, that has to be cut to become active. Initiator caspases are activated first by death signals, and they cut and activate executioner caspases, which do most of the damage. That's a cascade: once it starts, it amplifies quickly, which makes the decision to die more like a switch than a dimmer."},

{p:"So the machinery is a cascade of protein cutters held in check until a signal releases them. Now, where does that signal come from? Here's a surprise, and it ties straight back to the electron transport chain."},

{h:"Connecting the courses"},
{q:"Cytochrome c is a small protein you met in Biology I and in Following the Electrons. What is its normal job?",
 a:"It's an electron carrier between complex III and complex IV in the mitochondrion. It catches an electron from complex III and hands it to complex IV, which passes it on to oxygen. It lives in the space between the two mitochondrial membranes."},
{q:"In the intrinsic pathway of apoptosis, cytochrome c leaks out of the mitochondrion into the cytoplasm. What does it do there?",
 a:"It binds a protein called Apaf1, and together they build a wheel shaped complex called the apoptosome. The apoptosome activates caspase 9, an initiator, which activates executioner caspases. So the same protein that carries electrons for energy becomes a death signal when it's in the wrong place. Location decides function."},
{q:"What controls whether cytochrome c is released?",
 a:"A family of proteins named after BCL2. Some members, like BAX and BAK, can punch holes in the outer mitochondrial membrane. Others, like BCL2 itself, hold them back. Stress signals, like DNA damage sensed by p53, tip the balance toward the hole punchers. The cell's fate depends on which side wins."},
{q:"There's also an extrinsic pathway that starts outside the cell. How does a killer immune cell use it?",
 a:"Cytotoxic T cells and some other cells display a protein called Fas ligand. When it binds the Fas receptor, a death receptor on the target cell, the receptor gathers adaptor proteins that activate caspase 8, an initiator. That launches the caspase cascade. Killer T cells can also inject enzymes called granzymes through pores made by perforin. Either way, the infected cell is told to dismantle itself."},
{q:"How do eating cells know which cells to eat?",
 a:"A lipid called phosphatidylserine is normally kept on the inner face of the membrane. During apoptosis it gets flipped to the outer face. Phagocytes recognize it as an \"eat me\" signal and engulf the dying cell before it can spill. You learned membrane asymmetry in Biology I; here's why it matters."},

{h:"Predicting new cases"},
{q:"In follicular lymphoma, a chromosome swap causes B cells to make far too much BCL2. Predict the effect.",
 a:"The cells resist apoptosis. They don't necessarily divide faster, but cells that should die stay alive and keep picking up mutations. Venetoclax, a drug that blocks BCL2, is used in some blood cancers for this reason. A tumor can grow by refusing to die, not only by dividing more."},
{q:"Apoptosis needs ATP. What would you predict happens to a cell that loses almost all its ATP, as in a heart attack?",
 a:"It can't run the orderly program, so it tends to die by necrosis instead. That's part of why the center of a heart attack becomes inflamed, while cells at the edge with some energy left may die by apoptosis. Orderly dismantling takes energy; collapse doesn't."},
{q:"People with a rare condition called autoimmune lymphoproliferative syndrome often carry mutations in the Fas pathway. Predict what happens to their immune cells.",
 a:"Immune cells that should be removed after an infection, or that react against the body, aren't killed off. So lymphocytes build up, lymph nodes and spleen enlarge, and autoimmune problems appear. Too little apoptosis means too many of the wrong cells."},
{q:"Too much apoptosis can cause disease too. Where would you expect it to be most harmful?",
 a:"In tissues that can't replace lost cells, like the brain and heart. Neurons are lost in stroke and in neurodegenerative diseases such as Alzheimer's disease, and apoptosis is thought to contribute, though how much neurons die by apoptosis versus other routes is still debated. Caspases are also known to cut tau, a protein that builds up in Alzheimer's disease, which is an active area of research."},

{h:"MCAT level"},
{mcat:{passage:"Cells are treated with a drug that damages DNA. In normal cells, cytochrome c appears in the cytoplasm, caspase 9 and then caspase 3 become active, and the cells die by apoptosis. In cells engineered to make excess BCL2, cytochrome c stays in the mitochondria, caspases stay inactive, and the cells survive. When purified cytochrome c is injected directly into the cytoplasm of BCL2 cells, caspase 3 becomes active. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Where does BCL2 act in this pathway?",
  choices:["A. After caspase 3","B. Before cytochrome c release, by keeping the outer mitochondrial membrane intact","C. On DNA, preventing damage","D. On the Fas receptor"],
  a:"B. Injected cytochrome c bypasses the block and activates caspases, so BCL2 must act before or at release. A is ruled out by the injection result. C is unlikely, because the drug still damages DNA; BCL2 changes the response, not the damage."},
 {q:"Why does injected cytochrome c activate caspase 3 in BCL2 cells?",
  choices:["A. It damages the DNA","B. It forms the apoptosome with Apaf1, activating caspase 9, which activates caspase 3","C. It acts as an electron carrier in the cytoplasm","D. It inhibits BCL2"],
  a:"B. In the cytoplasm, cytochrome c builds the apoptosome, which starts the caspase cascade. C is the trap: cytochrome c is truly an electron carrier, but that's its job inside the mitochondrion and doesn't answer why caspases turn on here. D has no support."},
 {q:"These cells with excess BCL2 resemble which disease?",
  choices:["A. Follicular lymphoma","B. Type 1 diabetes","C. Cholera","D. Stroke"],
  a:"A. Overproduction of BCL2 is the hallmark of follicular lymphoma, where cells fail to die. B and D involve too much cell death, the loss of beta cells or of neurons, which is the opposite problem. C involves a G protein, not apoptosis."},
 {q:"Discrete question. A cascade has two levels: one active initiator caspase activates 50 executioner caspases, and each executioner cuts 1,000 target proteins. How many target proteins are cut per initiator, and why does a cascade make the decision switch like?",
  choices:[],
  a:"50 times 1,000 equals 50,000 targets. Because each level multiplies the one before, a small activation quickly becomes overwhelming, so cells tend to go all the way once the cascade starts, rather than sitting half dead. The numbers are chosen for the arithmetic, not measured values."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what apoptosis is and why a cell would kill itself.",
 a:"Apoptosis is a cell's built in program for dying neatly: it shrinks, cuts up its own DNA and breaks into small packages that other cells eat, without spilling anything that causes inflammation. Bodies use it to shape tissues, like separating your fingers before birth, and to remove dangerous cells, like ones with damaged DNA or a virus inside. The work is done by enzymes called caspases, which stay off until a death signal turns them on. One trigger is cytochrome c, a protein that normally carries electrons in mitochondria, leaking out where it doesn't belong. Cancer cells often survive by blocking this program, and some drugs work by turning it back on."},
{p:"<b>Notice what we did.</b> We asked why a body would want cells to die, then followed one protein, cytochrome c, from its energy job to its death job. Same structure, different place, different function."}
]};
