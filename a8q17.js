window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q17 = {
title: "How does HIV copy itself?",
blocks: [
{p:"HIV is a tiny virus with only a handful of genes, far fewer than the simplest bacterium. Yet for decades it outran every drug thrown at it alone, and it still can't be fully cured. How does something so small survive so well? The answer is in the way it copies itself. HIV breaks the usual direction of information flow, and that one trick explains why it's so hard to get rid of, and also how our best drugs stop it."},

{h:"Fundamentals"},
{q:"Remind yourself from Biology I: which direction does genetic information usually flow?",
 a:"DNA to RNA to protein. DNA is copied into RNA by transcription, and RNA is read into protein by translation. Your cells have enzymes for both steps. They don't have a routine way to turn RNA back into DNA and insert it into a chromosome."},
{q:"What kind of genetic material does HIV carry?",
 a:"RNA, two copies of a single stranded RNA genome, packed inside a protein shell and wrapped in a lipid envelope taken from the last cell it left. HIV is a retrovirus. Retro means backward, because it copies its RNA into DNA, the reverse of the usual flow."},
{q:"How does HIV get into a cell, and which cells does it pick?",
 a:"A protein on its envelope binds CD4, a receptor found mainly on helper T cells and some immune cells like macrophages. It also needs a second receptor, usually CCR5 or CXCR4. Binding both triggers the viral envelope to fuse with the cell membrane, and the viral core is released inside. Lock and key gets you close here, though the fit changes shape as binding happens, more like hand and glove."},
{q:"Once inside, what's the first thing HIV has to do with its RNA?",
 a:"Make DNA from it. HIV brings its own enzyme, reverse transcriptase, which reads the RNA and builds a matching DNA strand, then builds the second DNA strand. Your cells don't make this enzyme. It's the virus's own tool, which makes it an excellent drug target."},
{q:"Why does HIV turn its RNA into DNA? Why not just use the RNA?",
 a:"Because DNA can be inserted into the host genome. A second viral enzyme, integrase, cuts the cell's DNA and splices the viral DNA in. Now the virus is a permanent part of that cell's chromosomes, called a provirus. It's copied every time the cell divides, and the cell's own RNA polymerase reads it to make new viral RNA. HIV has moved into the cookbook."},

{h:"Connecting the courses"},
{p:"So the virus is now part of your DNA. What happens next uses the same machinery your cells use for their own genes, and that's where Biology I and Organic Chemistry come in."},
{q:"After integration, how are new viruses made?",
 a:"The cell's RNA polymerase transcribes the provirus. Some RNA copies become new viral genomes. Others are translated by host ribosomes into viral proteins, made as long polyproteins, several proteins joined in one chain. New particles assemble at the cell membrane and bud off, taking a piece of membrane as their envelope. Then a third viral enzyme, protease, cuts the polyproteins into working pieces. Without that cut, the particle can't mature and isn't infectious."},
{q:"Why does HIV mutate so quickly?",
 a:"Reverse transcriptase has no proofreading. Your DNA polymerase checks each new base and corrects mistakes. Reverse transcriptase doesn't, so it makes errors often, and nearly every new DNA copy carries a mistake somewhere. With huge numbers of viruses made each day, every possible single change appears again and again. Most hurt the virus, but some help it escape drugs or antibodies."},
{q:"The drug zidovudine, also called AZT, looks like thymidine but has an azido group where the 3' OH should be. Why does that stop reverse transcriptase?",
 a:"From Organic Chemistry and Biology I: a DNA chain grows when the 3' OH of the last nucleotide attacks the inner phosphorus of the next incoming nucleotide, forming a phosphodiester bond. AZT gets added to the chain, but it has no 3' OH. The next nucleotide has nothing to attach to, so the chain stops. That's called a chain terminator. Reverse transcriptase picks up AZT much more readily than your own DNA polymerases do, which gives the drug its selectivity, though not perfect selectivity."},
{q:"Why does killing helper T cells matter so much?",
 a:"Helper T cells coordinate the immune response. They help B cells make antibodies and help killer T cells attack infected cells. As HIV infection destroys them over years, the immune system weakens, and infections that a healthy person would fight off easily become dangerous. That advanced stage is AIDS. HIV doesn't kill people directly. It removes the coordinators."},

{q:"Why does HIV need to steal a piece of the host membrane to make its envelope?",
 a:"Because the virus can't make lipids. It has no metabolism of its own. As it buds, it wraps itself in the cell's membrane, studded with its own envelope proteins. That envelope is what fuses with the next cell, the same way the virus got in. It's also fragile, which is one reason HIV doesn't survive long outside the body."},

{h:"Predicting new cases"},
{q:"Some people inherit two copies of a CCR5 gene with a 32 base pair deletion. Predict how HIV affects them.",
 a:"A 32 base deletion isn't a multiple of three, so it causes a frameshift and the receptor never reaches the cell surface. Strains of HIV that need CCR5 can't get in, so these people are highly resistant to those strains, though not to strains that use CXCR4. A man known as the Berlin patient was cured of HIV after a stem cell transplant, for leukemia, from a donor with two copies of this deletion."},
{q:"Why is HIV treated with a combination of drugs instead of one?",
 a:"With one drug, a virus carrying a resistance mutation will already exist by chance in a patient's huge population of viruses. It survives and takes over. With three drugs hitting different steps, a virus needs resistance to all three at once, which is vastly less likely. Combination therapy keeps the virus suppressed, and people on treatment can live long lives and, with undetectable virus, don't transmit it sexually."},
{q:"If drugs block every step of HIV copying, why can't they cure the infection?",
 a:"Because of the provirus. In some long lived resting T cells, the integrated viral DNA just sits there, not being read. Drugs block active copying, but a silent provirus isn't copying anything. These cells form a hidden reservoir. If treatment stops, some of them start producing virus again. Clearing that reservoir is one of the main unsolved problems in HIV research."},
{q:"Reverse transcriptase is also a tool in labs. Where did you see it in this unit?",
 a:"In testing for RNA viruses. PCR copies only DNA, so labs first use reverse transcriptase to make DNA from viral RNA, then amplify that DNA. A tool that makes HIV dangerous is the same tool that lets us detect RNA viruses. Biology reuses ideas, and so do scientists."},

{h:"MCAT level"},
{mcat:{passage:"HIV infected cells in culture were treated with one of three drugs: Drug A, a nucleoside analog lacking a 3' hydroxyl; Drug B, an integrase inhibitor; or Drug C, a protease inhibitor. Researchers measured viral DNA in the cells, integrated provirus, and infectious particles released. Drug A lowered all three. Drug B allowed viral DNA to form but sharply reduced integrated provirus and infectious particles. Drug C did not reduce integrated provirus or the number of particles released, but the particles were not infectious. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which step does Drug A block?",
  choices:["A. Entry","B. Reverse transcription","C. Integration","D. Particle maturation"],
  a:"B. Without a 3' OH, the analog stops DNA chains as reverse transcriptase builds them, so less viral DNA forms, and everything downstream falls too. A is tempting since all later steps drop, but entry blockers wouldn't need a missing 3' hydroxyl."},
 {q:"Why does Drug C leave particle release unchanged but block infectivity?",
  choices:["A. It blocks budding from the membrane","B. Particles still form and bud, but polyproteins aren't cut, so the particles can't mature","C. It destroys viral RNA","D. It blocks CD4 binding"],
  a:"B. Protease acts after budding. Particles are released on schedule but stay immature. A contradicts the result that release was unchanged. C and D would act much earlier and would reduce provirus."},
 {q:"Which statement is true and also explains why viral DNA still formed in cells given Drug B?",
  choices:["A. HIV infects helper T cells","B. Reverse transcription occurs before integration, so blocking integrase doesn't stop it","C. Reverse transcriptase lacks proofreading","D. HIV carries two copies of its RNA genome"],
  a:"B. The order of steps is the explanation. A, C and D are all true facts about HIV, but they don't explain this result. That's the true but doesn't answer the question trap."},
 {q:"Discrete question. Why does an integrase inhibitor have relatively few direct effects on human cells, while a nucleoside analog can cause side effects?",
  choices:[],
  a:"Human cells don't make an integrase like HIV's, so an integrase inhibitor has no closely matching human target. Nucleoside analogs look like normal DNA building blocks, and some human polymerases, especially the one that copies mitochondrial DNA, can add them by mistake. That can harm mitochondria, which is one source of side effects from older drugs in this class. Selectivity is easiest when the target is unique to the pathogen."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how HIV copies itself.",
 a:"HIV carries its genes as RNA and infects helper T cells by latching onto receptors on their surface. Once inside, it uses its own enzyme to copy its RNA backward into DNA, then another enzyme splices that DNA into the cell's chromosomes. The cell then reads the viral genes as if they were its own and builds new viruses, which a third viral enzyme finishes. Because the copying enzyme makes lots of mistakes, the virus mutates fast, so doctors use several drugs at once that each block a different step. The viral DNA can hide silently in some cells, which is why the drugs control HIV but don't cure it."},
{p:"<b>Notice what we did.</b> We followed the information from RNA to DNA to protein and asked which tools at each step belong to the virus. Every viral tool you can name is a drug target, and every step the virus borrows from you is not."}
]};
