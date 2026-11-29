window.LESSONS = window.LESSONS || {};
window.LESSONS.a9q05 = {
title: "What is a receptor tyrosine kinase?",
blocks: [
{p:"When you cut your skin, nearby cells start dividing to close the wound. Something told them to. Often it's a growth factor binding a receptor tyrosine kinase. The same receptors, when they're broken, drive some of the most common cancers, and several cancer drugs were designed to block them. So what is this receptor, and why does sticking a phosphate on a tyrosine matter so much? Let's take the name apart, word by word."},

{h:"Fundamentals"},
{q:"Start with the name. What is a kinase?",
 a:"An enzyme that moves a phosphate group from ATP onto something else. A protein kinase puts that phosphate onto a protein. So a receptor tyrosine kinase is a receptor that is also an enzyme, and the enzyme adds phosphates to tyrosines."},
{q:"Why tyrosine? What part of tyrosine gets the phosphate?",
 a:"The hydroxyl group on its ring. You learned in Organic Chemistry that a hydroxyl can attack a phosphorus and form a phosphate ester. Only three common amino acids have a side chain hydroxyl: serine, threonine and tyrosine. Most kinases work on serine or threonine. This family works on tyrosine."},
{q:"What does adding a phosphate do to a protein?",
 a:"It adds a bulky group with about two negative charges at a spot that used to be neutral. That changes which side chains attract and repel nearby, so the protein can change shape. Structure begets function. A phosphate can switch an enzyme on, switch it off, or create a new docking spot for another protein."},
{q:"What does the receptor look like?",
 a:"Each receptor chain crosses the membrane once. The outside part binds the signal, often a growth factor like epidermal growth factor. The inside part is the kinase domain. Compare that with a G protein coupled receptor, which crosses seven times and has no enzyme activity of its own."},
{q:"So how does binding outside turn on the kinase inside, if the receptor crosses the membrane only once?",
 a:"For many of these receptors, the growth factor brings two receptor chains together, a pairing called dimerization. Now two kinase domains sit side by side, and each adds phosphates to tyrosines on the other. That's called cross phosphorylation, or autophosphorylation. The insulin receptor is a twist on the rule: it's already a paired unit before insulin arrives, and insulin changes its shape so the kinases can act."},

{p:"So far: bind, pair, phosphorylate each other. Now, what's the point of all those phosphotyrosines?"},

{h:"Connecting the courses"},
{q:"Once the receptor's tyrosines carry phosphates, what binds to them?",
 a:"Proteins with a matching pocket, called an SH2 domain, that grips a phosphotyrosine plus a few amino acids next to it. Think of the phosphotyrosines as hooks hanging on the inside of the membrane. Different hooks catch different adaptor proteins, so one receptor can launch several pathways."},
{q:"One famous adaptor, Grb2, brings a protein called SOS to the membrane, and SOS activates Ras. Where have you seen this kind of switch before?",
 a:"In G proteins. Ras is a small G protein: off with GDP, on with GTP. SOS does what a G protein coupled receptor does: it pries GDP out so GTP can bind. Ras then shuts itself off by cutting GTP, with help from proteins that speed up that step. Same switch logic, different place."},
{q:"Active Ras starts a relay of kinases: Raf, then MEK, then ERK. Why use a chain of three kinases instead of one?",
 a:"Amplification and control. Each kinase activates many copies of the next one, so the signal grows at each step. Each step is also a place where other signals can add or subtract. ERK ends up entering the nucleus and phosphorylating transcription factors that turn on genes for growth and cell division. This chain is often called the MAP kinase pathway."},
{q:"Insulin's receptor is a receptor tyrosine kinase too. How does it get glucose into muscle and fat?",
 a:"The active receptor phosphorylates adaptor proteins that switch on an enzyme called PI3 kinase, which leads to activation of a kinase called Akt. That pathway moves glucose transporters called GLUT4 from storage vesicles inside the cell to the membrane. More transporters at the surface, more glucose in. In type 2 diabetes, this pathway responds weakly, which is part of what insulin resistance means."},
{q:"How does the signal stop?",
 a:"Several ways. Phosphatases strip the phosphates off. The receptor and its growth factor get pulled into the cell by endocytosis and often destroyed in lysosomes. And Ras cuts its GTP and turns off. Every on step has an off step, and cancer often lives in the off steps that fail."},

{h:"Predicting new cases"},
{q:"A cell makes normal receptors and also a mutant form with no working kinase domain. The mutant still binds growth factor and still pairs. Predict the signal.",
 a:"It drops a lot. When a normal receptor pairs with a mutant, the mutant can't phosphorylate its partner, and the partner's phosphates aren't added. So the mutant poisons the normal copies. That's called a dominant negative effect. The tempting wrong answer is that half the receptors still work, so you'd get half the signal. You get less, because many pairs are mixed."},
{q:"In some breast cancers, the cells carry many extra copies of the gene for a receptor called HER2. Why would extra receptors drive growth even without extra growth factor?",
 a:"Crowding. With far too many receptors packed in the membrane, they pair and signal more often, even with little or no signal from outside. More signal means more growth pathway activity. Trastuzumab is an antibody that binds HER2 and is used for HER2 positive breast cancers. Testing the tumor for HER2 decides whether it can help."},
{q:"A mutation in Ras stops it from cutting GTP. Would a drug that blocks the growth factor receptor stop the signal?",
 a:"No. The block is upstream, and the broken switch is downstream. Ras stays on regardless of what the receptor does. Always ask where the defect sits in the chain, because a drug only helps if it acts at or below the broken step."},
{q:"Some lung cancers carry mutations in the epidermal growth factor receptor that keep its kinase on. Drugs like erlotinib fit into the kinase's ATP pocket. Why would that stop the signal?",
 a:"A kinase needs ATP as the phosphate donor. If a drug occupies the ATP pocket, no phosphate can be moved to tyrosine, so no hooks form and the pathway stays off. That's competitive inhibition at the ATP site, the same idea you learned with enzymes. Cancers often become resistant later through new mutations that change that pocket."},

{h:"MCAT level"},
{mcat:{passage:"Cells expressing a receptor tyrosine kinase are treated with its growth factor, and phosphorylated ERK is measured. Growth factor alone raises phosphorylated ERK. A drug that blocks the receptor's ATP binding site prevents the rise. In a second cell line carrying a Ras mutation that prevents GTP hydrolysis, phosphorylated ERK is high even without growth factor, and the receptor drug has little effect. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does the receptor drug fail in the Ras mutant cells?",
  choices:["A. The drug can't enter those cells","B. Ras is active regardless of receptor activity, and it lies downstream of the receptor","C. The receptor is missing in those cells","D. ERK is not phosphorylated in those cells"],
  a:"B. The broken switch sits after the drug's target, so blocking the receptor changes nothing. D contradicts the passage. A and C aren't supported; nothing suggests the drug can't reach its target."},
 {q:"In normal cells, what is the direct result of growth factor binding?",
  choices:["A. Ras binds the growth factor","B. Receptor chains pair and phosphorylate each other on tyrosines","C. ERK enters the nucleus","D. GTP is hydrolyzed by the receptor"],
  a:"B. Pairing and cross phosphorylation come first. C does happen, so it's true, but it doesn't answer the question: it's many steps later, not the direct result. A and D confuse the receptor with Ras."},
 {q:"Which change would most likely lower phosphorylated ERK in the Ras mutant cells?",
  choices:["A. Adding more growth factor","B. A drug that blocks MEK","C. A drug that blocks the receptor","D. Removing all growth factor"],
  a:"B. MEK sits below Ras and directly phosphorylates ERK, so blocking MEK works below the broken step. C and D act above Ras and have little effect, as the passage shows. A would do nothing more, since the pathway is already on."},
 {q:"Discrete question. A kinase transfers the outermost phosphate of ATP to tyrosine. What are the products, and why is the reaction downhill?",
  choices:[],
  a:"The products are a phosphotyrosine on the protein and ADP. The reaction is downhill because the bond between ATP's last two phosphates holds crowded negative charges and its products are better stabilized, so moving that phosphate releases free energy. Removing the phosphate later takes a different enzyme, a phosphatase, which cuts it off with water rather than reversing the kinase reaction."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what a receptor tyrosine kinase is.",
 a:"It's a receptor on the cell surface that is also an enzyme. When a growth factor binds, two receptors pair up and stick phosphates on each other's tyrosine amino acids. Those phosphates act like hooks that grab other proteins inside the cell and start a chain of signals, often through a switch called Ras, that tells the cell to grow and divide. Insulin uses one of these receptors to bring glucose into muscle. When these receptors or their pathway get stuck on, cells divide out of control, which is why several cancer drugs block them."},
{p:"<b>Notice what we did.</b> We took the name apart word by word, and then predicted every drug result by asking one question: is the drug acting above or below the broken step?"}
]};
