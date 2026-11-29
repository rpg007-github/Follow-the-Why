window.LESSONS = window.LESSONS || {};
window.LESSONS.a10q16 = {
title: "What is natural selection, really?",
blocks: [
{p:"Ask people what natural selection means and you'll hear \"survival of the fittest.\" Then ask what fittest means, and you'll hear strongest, fastest or smartest. That's where it goes wrong. A frail moth that leaves ten offspring is fitter than a strong one that leaves none. So what is natural selection, really? It turns out to be less a force and more a kind of bookkeeping, and once you see it that way, a lot of biology suddenly makes sense."},

{h:"Fundamentals"},
{q:"What three things have to be true for natural selection to happen?",
 a:"First, individuals in a population have to differ in some trait. Second, at least part of that difference has to be inherited, passed through genes. Third, those differences have to affect how many offspring individuals leave. If all three hold, the next generation will have more of whatever helped. That's it. No goal, no plan, just variation, inheritance and unequal reproduction."},
{q:"What does fitness mean in biology?",
 a:"Reproductive success: how many offspring an individual leaves who survive to reproduce themselves, compared with others in the same population. Strength, speed or intelligence matter only if they lead to more surviving offspring. Survival matters only because you have to survive long enough to reproduce. A trait that helps you live to ninety but costs you offspring lowers fitness."},
{q:"Does an individual evolve during its lifetime?",
 a:"No. Individuals are born with the genes they have. A giraffe that stretches its neck doesn't pass on a longer neck. What changes is the population: over generations, the frequency of different gene versions, called alleles, shifts. The formal definition of evolution is a change in allele frequencies in a population over generations. Natural selection is one cause of that change."},
{q:"Where does the variation come from in the first place?",
 a:"Ultimately from mutation, changes in DNA sequence, which you met in Biology I. Sexual reproduction then shuffles existing variation through crossing over and independent assortment in meiosis. Here's the key point: mutations happen without regard to whether they would help. A bacterium doesn't mutate because it needs to. Mutations arise, and selection sorts them afterward."},
{q:"If mutations are random, how can the result look so well designed?",
 a:"Because selection isn't random. The raw material is random, but which variants get passed on depends on how well they work in that environment. Repeat that sorting over many generations and small advantages build up into traits that fit the environment well. Think of a sieve: the sand poured in is a random mix, but what passes through is not."},

{p:"So natural selection is sorting of inherited variation by reproductive success. Let's connect that to genetics and see what it predicts."},

{h:"Connecting the courses"},
{q:"Hardy Weinberg equilibrium says allele frequencies stay constant from one generation to the next under certain conditions. Why is that useful if real populations never meet them?",
 a:"It's the null hypothesis, the baseline of no evolution. The conditions are no selection, no mutation, no migration, random mating and a very large population. If you measure a population and find it differs from Hardy Weinberg predictions, one of those conditions is being broken, and that tells you something is acting. Selection is one possibility. Others are genetic drift, which is chance changes in small populations, and migration."},
{q:"Selection acts on phenotype, the traits you can observe. Why does that matter for recessive alleles?",
 a:"A harmful recessive allele is hidden in carriers, who have one copy and look normal. Selection can only act against it in people with two copies. When an allele is rare, nearly all copies sit in carriers, so selection removes it very slowly. That's why recessive genetic diseases like cystic fibrosis persist in populations."},
{q:"Sickle cell disease is caused by having two copies of a variant hemoglobin allele. Why would such a harmful allele be common in regions where malaria is common?",
 a:"Because carriers, with one copy, are more resistant to severe malaria. Where malaria kills many children, carriers leave more offspring than people with two normal alleles. People with two sickle alleles suffer from the disease. So selection favors the heterozygote, which keeps both alleles in the population. That's called heterozygote advantage. The allele isn't good or bad by itself. Its effect depends on the environment and the rest of the genotype."},
{q:"Selection can be directional, stabilizing or disruptive. What's the difference?",
 a:"Directional selection favors one extreme, so the average shifts, like beak size increasing in seed eating finches after a drought left mostly large, hard seeds. Stabilizing selection favors the middle and trims both extremes, as with human birth weight, where very small and very large babies historically had lower survival. Disruptive selection favors both extremes over the middle, which can split a population into two forms."},
{q:"Some adults can digest milk sugar because they keep making the enzyme lactase. Why would that trait be more common in populations with a long history of dairy farming?",
 a:"Where milk was a reliable food, adults who could digest lactose got extra calories and nutrients, which likely improved survival and reproduction. Over many generations, alleles that keep the lactase gene switched on into adulthood became more common there. It's a well studied case of recent human evolution, and it shows that culture can change which traits are selected."},

{h:"Predicting new cases"},
{q:"Huntington's disease is caused by a dominant allele, yet it persists. Usually symptoms start in middle age. Why hasn't selection removed it?",
 a:"Because symptoms often begin after people have had children. By the time the allele affects the person, it has often been passed on. Selection acts through reproduction, so a trait that harms you mainly after reproduction is weeded out only weakly. The common wrong answer is that selection removes anything harmful. It only removes what reduces reproductive success."},
{q:"Is natural selection the same as evolution?",
 a:"No. Selection is one mechanism. Mutation adds new alleles, genetic drift changes frequencies by chance, and migration moves alleles between populations. Only selection consistently makes populations better suited to their environment. Drift can even make a harmful allele common in a small population, purely by luck."},
{q:"Can selection produce a perfectly designed organism?",
 a:"No. Selection works only with the variation that exists, and it builds on what came before. Your eye has a blind spot because the nerve fibers run in front of the retina and have to pass through it to exit, a layout inherited from early ancestors. A designer starting fresh might not choose it. Selection also juggles trade offs: a trait that helps one task often costs another."},
{q:"A drug kills 99 percent of a disease causing bacterial population. The survivors happen to carry a gene that lets them survive. Predict what happens if the drug is used again and again.",
 a:"Each round kills the susceptible cells and spares the resistant ones, which then multiply. Soon the population is mostly resistant and the drug stops working. Nothing about the drug told the bacteria to become resistant. The resistant cells already existed, and the drug changed which ones reproduced. That's natural selection in fast motion."},

{h:"MCAT level"},
{mcat:{passage:"Researchers study a beetle population with two color forms, green and brown, controlled by one gene. The brown allele, B, is dominant over the green allele, b. On a green leafy island, birds eat brown beetles more often than green ones. Over ten generations, the frequency of the green allele rises. On a nearby island with brown bark and the same birds, the green allele's frequency falls. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What best explains the change on the green island?",
  choices:["A. Green beetles leave more offspring because birds see them less","B. Beetles turn green to hide from birds","C. Birds cause mutations to the green allele","D. Green beetles live longer than brown beetles"],
  a:"A. Selection works through differences in reproduction. B suggests individuals change on purpose, which isn't how inheritance works. D is the trap: living longer may be true, but fitness is about offspring, and longevity matters only if it leads to more of them, so D doesn't answer what drives the allele change."},
 {q:"Why do the two islands change in opposite directions?",
  choices:["A. The beetles have different genes on each island","B. Which color is favored depends on the environment","C. Birds prefer brown food","D. Mutation rates differ between islands"],
  a:"B. Fitness isn't a fixed property of a trait. It depends on where the organism lives. C is wrong because birds on the brown island eat more green beetles, so color preference isn't the explanation."},
 {q:"On the green island, why might the brown allele take a long time to disappear completely?",
  choices:["A. It is dominant, so selection can't see it","B. Brown beetles reproduce faster","C. As the brown allele becomes rare, fewer beetles carry it, and selection acts only on those few","D. Birds can't see color"],
  a:"C. Since B is dominant, every carrier shows the brown color, so selection does act on it. But as it becomes rare, there are fewer brown beetles to remove each generation. A is backward: it's recessive alleles that hide in carriers."},
 {q:"Discrete question. In a population in Hardy Weinberg equilibrium, 4 percent of individuals show a recessive trait. What fraction are carriers?",
  choices:[],
  a:"32 percent. The recessive frequency squared equals 0.04, so the recessive allele frequency is 0.2, and the dominant allele frequency is 0.8. Carriers have one of each, and their frequency is 2 times 0.8 times 0.2, which is 0.32."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what natural selection really is.",
 a:"In any population, individuals differ, and some of those differences are inherited. Some inherited differences help individuals leave more offspring in their environment. So the next generation has a bit more of those traits, and over many generations the population changes. The differences arise by chance, but which ones get passed on doesn't. \"Fittest\" doesn't mean strongest, it means leaving the most surviving offspring."},
{p:"<b>Notice what we did.</b> We replaced a slogan with a definition you can test: variation, inheritance and unequal reproduction. When a phrase sounds obvious, ask what it means precisely, and the misunderstandings fall away."}
]};
