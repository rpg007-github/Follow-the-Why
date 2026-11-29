window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q14 = {
title: "What is the pentose phosphate pathway for?",
blocks: [
{p:"Here's a strange pathway. It takes glucose, burns off one carbon as carbon dioxide, and makes no ATP at all. If the point of breaking down glucose is energy, why would a cell ever send glucose down a road that makes zero ATP? A red blood cell, which has no mitochondria and lives on glucose alone, still runs this pathway every minute of its life. So it must be making something more valuable than ATP to that cell. Let's find out what."},

{h:"Fundamentals"},
{q:"What does the name pentose phosphate pathway tell you?",
 a:"A pentose is a five carbon sugar. So this pathway makes five carbon sugars with phosphates on them. Glucose has six carbons. So somewhere, one carbon has to leave, and it leaves as carbon dioxide."},
{q:"Where in the cell does it happen?",
 a:"In the cytosol, the same place as glycolysis. That's convenient, because it starts with glucose 6 phosphate, the very first product of glycolysis. Glucose 6 phosphate sits at a fork in the road: down glycolysis, into glycogen, or into the pentose phosphate pathway."},
{q:"The pathway has two parts. What does the first part, the oxidative part, make?",
 a:"NADPH. Two enzymes each pull a hydride, one proton with two electrons, off the sugar and hand it to NADP+. When hydrogen moves, count the electrons: each NADPH carries two. So one glucose 6 phosphate gives two NADPH and one carbon dioxide, and what's left is a five carbon sugar. The first enzyme, glucose 6 phosphate dehydrogenase, or G6PD, is the main control point."},
{q:"What does the second part, the nonoxidative part, do?",
 a:"It shuffles carbons between sugars. Enzymes called transketolase and transaldolase move two carbon and three carbon pieces around, so five carbon sugars can become six carbon and three carbon sugars that feed back into glycolysis, or the reverse. Nothing is oxidized here. It's sugar rearranging, like trading coins to get the exact change you need."},

{q:"Is the pentose phosphate pathway a way to make energy?",
 a:"No. That's the most common wrong answer, because it starts with the same molecule as glycolysis. It makes no ATP and uses none in its oxidative part. Its products are reducing power, NADPH, and building material, five carbon sugars. Think of it as a workshop, not a power plant."},
{p:"So the pathway's two products are NADPH and five carbon sugars. Now the real question: what does a cell need those for?"},

{h:"Connecting the courses"},
{q:"What does a cell use the five carbon sugar ribose 5 phosphate for? Where did you learn this?",
 a:"Biology I and the nucleic acids. Every nucleotide in DNA and RNA has a five carbon sugar, ribose or deoxyribose, which is made from ribose. ATP, NAD+, FAD and coenzyme A all have a ribose in them too. So a cell that's dividing and copying its DNA needs a lot of ribose 5 phosphate. That's one reason rapidly dividing cells, including many cancers, run this pathway hard."},
{q:"NADPH carries electrons. What does a cell spend them on?",
 a:"Building and defending. Building: making fatty acids and cholesterol requires reductions, adding electrons to carbon, and NADPH is the donor. That's why liver, fat tissue, the adrenal cortex, which makes steroid hormones, and the lactating breast all run this pathway heavily. Defending: NADPH keeps glutathione, a small protective molecule, in its active reduced form, so it can neutralize hydrogen peroxide."},
{q:"Walk through the glutathione defense. Who loses electrons, who catches them and where do they end up?",
 a:"Hydrogen peroxide is the threat. Glutathione gives up electrons to reduce hydrogen peroxide to water, so glutathione is oxidized. To use glutathione again, the enzyme glutathione reductase takes electrons from NADPH and gives them back to glutathione. So electrons go from glucose, to NADPH, to glutathione, to the peroxide, which ends up as harmless water. The pentose phosphate pathway is the start of that whole chain."},
{q:"The cell needs NADPH sometimes and ribose other times. How does the pathway serve both?",
 a:"That's what the nonoxidative part is for. If the cell needs mostly NADPH, the five carbon sugars get recycled back to glycolysis intermediates and can be sent around again. If the cell needs mostly ribose, it can run the nonoxidative steps in reverse, making ribose from glycolysis intermediates without making much NADPH. The control point is G6PD, which speeds up when NADP+ builds up, meaning NADPH has been used. Supply follows demand."},

{h:"Predicting new cases"},
{q:"G6PD deficiency is the most common enzyme deficiency in people. Why do red blood cells suffer the most?",
 a:"A red blood cell has no mitochondria and no nucleus, so it can't make new enzymes, and the pentose phosphate pathway is its only way to make NADPH. Red cells also carry oxygen all day, so they're constantly exposed to oxidants. Without enough NADPH, glutathione can't be recycled, peroxide builds up, hemoglobin and membranes get damaged, and the cells break apart. That's hemolysis. Damaged hemoglobin clumps inside the cells, and those clumps are called Heinz bodies."},
{q:"People with G6PD deficiency can have hemolysis after eating fava beans, taking certain drugs such as the antimalarial primaquine, or having an infection. What do those triggers have in common?",
 a:"Each one raises oxidative stress in the red cell. A normal red cell answers by running the pathway faster to make more NADPH. A deficient cell can't speed up enough. So most of the time a person with G6PD deficiency feels fine, and trouble comes only when a trigger raises demand. Normal at rest, failing under stress, is a common pattern in enzyme deficiencies."},
{q:"G6PD deficiency is X linked. Predict who is affected most often.",
 a:"Males, because they have one X chromosome, so one faulty copy means no backup. Females with one faulty copy usually have enough enzyme, though it varies. G6PD deficiency is common in regions where malaria has been common, and the deficiency appears to give some protection against malaria. It's the same kind of story as sickle cell trait."},
{q:"Transketolase needs thiamine, vitamin B1, as a cofactor. How could you use red blood cells to test for thiamine deficiency?",
 a:"Measure transketolase activity in red cells, then add thiamine and measure again. If activity jumps a lot with added thiamine, the enzyme was starving for its cofactor, which means the person is thiamine deficient. Thiamine deficiency is a real concern in people with long term heavy alcohol use."},
{q:"A person with G6PD deficiency is given a drug that raises oxidative stress. Predict what you'd see in their blood within a few days, and why.",
 a:"Signs of red cells breaking apart: a falling red cell count, which is anemia, and rising bilirubin from the breakdown of the hemoglobin released by those cells, which can cause jaundice. The damaged cells are removed by the spleen, and a blood smear may show Heinz bodies. Once the drug is stopped, the person's bone marrow makes new red cells, which have more enzyme activity than old ones, so the episode usually ends."},

{h:"MCAT level"},
{mcat:{passage:"Researchers compare two cell types grown with glucose labeled at carbon 1. In the oxidative pentose phosphate pathway, carbon 1 of glucose is the carbon released as carbon dioxide. Cell type A is a rapidly dividing tumor line. Cell type B is a liver cell line actively making fatty acids. Both cell types released labeled carbon dioxide. When the researchers added a drug that inhibits G6PD, labeled carbon dioxide fell in both lines, fatty acid synthesis fell in cell type B, and cell type A continued to make some nucleotides. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why did fatty acid synthesis fall in cell type B when G6PD was inhibited?",
  choices:["A. Fatty acid synthesis requires NADPH, and the oxidative branch is a major NADPH source","B. Fatty acid synthesis requires ribose 5 phosphate","C. G6PD is an enzyme of fatty acid synthesis","D. The drug blocked glycolysis"],
  a:"A. Building fatty acids takes many reductions using NADPH. B is tempting because ribose is the other product, but fatty acids don't contain ribose. C is false: G6PD is the first enzyme of the pentose phosphate pathway. D isn't supported, since the drug targets G6PD."},
 {q:"How could cell type A still make nucleotides with G6PD blocked?",
  choices:["A. By running the nonoxidative steps in reverse to make ribose 5 phosphate from glycolysis intermediates","B. By making ribose from fatty acids","C. Because nucleotides contain no sugar","D. By releasing more carbon dioxide"],
  a:"A. Transketolase and transaldolase can build five carbon sugars from fructose 6 phosphate and glyceraldehyde 3 phosphate without the oxidative steps. C is false, every nucleotide has a five carbon sugar. D contradicts the data, carbon dioxide fell."},
 {q:"Which observation best shows that the oxidative branch was active before the drug was added?",
  choices:["A. Both cell types took up glucose","B. Both cell types released labeled carbon dioxide from carbon 1","C. Cell type A divides rapidly","D. Cell type B is a liver cell line"],
  a:"B. Carbon 1 leaves as carbon dioxide in the oxidative branch, and that release dropped when G6PD was blocked. A is true but doesn't answer the question, since glucose uptake doesn't tell you which pathway used it. C and D are true facts about the cells but aren't evidence of pathway activity."},
 {q:"Discrete question. How many NADPH and how many carbon dioxide come from one glucose 6 phosphate passing through the oxidative branch once? And how many ATP?",
  choices:[],
  a:"Two NADPH, one carbon dioxide and zero ATP. The two dehydrogenase steps each hand a hydride to NADP+, and the second also removes carbon 1 as carbon dioxide. No step makes or uses ATP. The product of value is reducing power, not energy currency."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what the pentose phosphate pathway is for.",
 a:"It's a side road off glucose breakdown that makes no ATP at all. Instead it makes two things: NADPH, which carries electrons for building fats and cholesterol and for protecting cells from damage, and five carbon sugars used to build DNA and RNA. Cells that build a lot of fat, divide quickly or face a lot of oxidative stress use it heavily. Red blood cells depend on it completely for protection. That's why people missing its first enzyme, G6PD, can have their red cells break apart after certain foods or drugs."},
{p:"<b>Notice what we did.</b> We met a pathway that seemed pointless because it makes no ATP, and asked what else it makes. When a pathway doesn't make energy, look for what it builds or protects."}
]};
