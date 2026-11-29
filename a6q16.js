window.LESSONS = window.LESSONS || {};
window.LESSONS.a6q16 = {
title: "Why do red blood cells have no mitochondria?",
blocks: [
{p:"Here's a cell whose whole job is oxygen. It picks oxygen up in the lungs and drops it off everywhere else. You'd think it would be the best oxygen user in the body. Yet a mature human red blood cell has no mitochondria, so it can't use oxygen to make ATP at all. It runs entirely on glycolysis, the least efficient way to make ATP. That seems backward. Let's reason out why it might actually be the smart design."},

{h:"Fundamentals"},
{q:"What does a mature red blood cell contain, and what has it lost?",
 a:"It's mostly hemoglobin, the protein that binds oxygen, packed inside a flexible membrane. As it matures in the bone marrow, a mammalian red blood cell throws out its nucleus and then gets rid of its mitochondria, ribosomes and other organelles. So it can't make new proteins, can't divide and can't do oxidative phosphorylation. It lives about 120 days and is then removed, mainly by the spleen."},
{q:"If it has no mitochondria, how does it make ATP?",
 a:"Glycolysis, in the cytosol. Glucose is split into two pyruvate, making a net of two ATP per glucose. That's far less than the roughly 30 or so ATP a cell gets when mitochondria finish the job. But a red blood cell doesn't need much ATP. Its main costs are running membrane pumps, like the sodium potassium pump, and keeping its membrane in good shape."},
{q:"What does it do with the pyruvate?",
 a:"It turns it into lactate and sends it out into the blood. This step is about electrons, not energy. Glycolysis pulls electrons off glucose onto NAD+, making NADH. With no mitochondria, NADH has nowhere to unload. Turning pyruvate into lactate hands those electrons back from NADH onto pyruvate, freeing NAD+ so glycolysis can keep running. The liver later takes up that lactate and can rebuild glucose from it."},
{q:"How does glucose get into a red blood cell?",
 a:"Through a transporter called GLUT1, which moves glucose down its concentration gradient by facilitated diffusion. It doesn't need insulin. That matters because the red blood cell depends completely on glucose, so it can't afford to wait for a hormone signal."},

{p:"So we know how it survives. Now the real question: why would evolution give up a hundred fold better ATP machine? Think about what the cell is for."},

{q:"Are red blood cells the only cells in your body with no mitochondria?",
 a:"They're the classic example among human cells. The lens fibers of the eye also lose their organelles as they mature, which helps keep the lens clear. So losing organelles is a strategy the body uses when a cell's job depends on being a simple, uniform container."},

{h:"Connecting the courses"},
{q:"What would happen to the oxygen a red blood cell carries if it had working mitochondria?",
 a:"The cell would use some of it. Mitochondria consume oxygen at complex IV as the final electron catcher. A cell whose job is to deliver oxygen would be burning part of its own cargo on the way. With no mitochondria, nearly all the oxygen it picks up goes to the tissues. It's like a fuel truck that doesn't run on the fuel it carries."},
{q:"Why does removing the nucleus and organelles help the cell's main job?",
 a:"Room. Without them, the cell has more space for hemoglobin. Losing the nucleus also helps it take its biconcave disk shape, which gives a lot of surface area for gas exchange and lets it fold to squeeze through capillaries narrower than itself. Structure begets function: a cell built to carry and bend has dropped everything that doesn't help it carry and bend."},
{q:"Red blood cells live surrounded by oxygen and iron. Why is that risky, and how does the pentose phosphate pathway help?",
 a:"Oxygen and iron together can produce reactive oxygen species, like hydrogen peroxide and superoxide, that damage proteins and membrane lipids. The cell defends itself with glutathione, a small molecule that hands electrons to those reactive species to neutralize them. Glutathione then has to be recharged with electrons from NADPH. In a red blood cell, the pentose phosphate pathway is the source of NADPH, and its first enzyme is glucose 6 phosphate dehydrogenase. Follow the electrons: glucose 6 phosphate loses them, NADP+ catches them, and they end up neutralizing oxidants by way of glutathione."},
{q:"Red blood cells also make 2,3 bisphosphoglycerate from a side branch of glycolysis. Why does that matter, and where did you learn it?",
 a:"Biology II and biochemistry: 2,3 BPG binds deoxygenated hemoglobin and stabilizes it, lowering hemoglobin's affinity for oxygen. That shifts the oxygen binding curve to the right, so more oxygen is released in the tissues. So glycolysis in a red blood cell isn't only for ATP. It also tunes how readily the cell lets go of oxygen."},

{q:"How much ATP per glucose does a red blood cell get compared with a cell that has mitochondria?",
 a:"A net of two ATP per glucose from glycolysis, compared with roughly 30 or so with mitochondria. That sounds terrible, but it is enough for a cell with low energy needs. What a red blood cell gives up in efficiency, it makes up for by not needing much."},

{h:"Predicting new cases"},
{q:"A person has a deficiency of pyruvate kinase, the last enzyme of glycolysis. Predict what happens to their red blood cells.",
 a:"ATP production drops, and red blood cells have no backup. Without enough ATP, the cells can't maintain their pumps and membrane, so they become stiff, get damaged and are destroyed early. The result is a hemolytic anemia, anemia caused by red blood cells breaking down. Other cells handle the same defect better, because they have mitochondria to make ATP. Here's the price of putting all your eggs in one pathway."},
{q:"A person with glucose 6 phosphate dehydrogenase deficiency takes in something that causes oxidative stress, such as fava beans or certain drugs. Predict what happens.",
 a:"Their red blood cells can't make enough NADPH, so glutathione can't be recharged. Oxidants damage hemoglobin and the membrane, and the cells break apart, causing an episode of hemolytic anemia. The tempting wrong answer is that their cells can't make ATP. Glycolysis is still fine. The problem is electrons for defense, not energy."},
{q:"Birds have red blood cells with a nucleus and mitochondria. Does that break our explanation?",
 a:"It tests it. Our explanation is about tradeoffs, not a law. Mammals evolved small, flexible, organelle free red blood cells, and other vertebrates kept nucleated ones. So no mitochondria isn't the only possible solution for carrying oxygen. It's the solution mammals ended up with, and it buys space, flexibility and not consuming the cargo. Be honest about the limits of why questions in evolution: we can explain the advantages, but we can't rerun history."},
{q:"A young red blood cell just released from the marrow, called a reticulocyte, still has some ribosomes and a few mitochondria. Why might doctors count reticulocytes?",
 a:"They're a sign of how fast the marrow is making new red blood cells. If red blood cells are being destroyed, as in hemolytic anemia, a healthy marrow speeds up and the reticulocyte count rises. If the marrow itself isn't producing, the count stays low. It turns a cell biology fact into a diagnostic clue."},

{h:"MCAT level"},
{mcat:{passage:"Mature red blood cells are incubated with glucose under normal oxygen and under very low oxygen. In both conditions, the cells convert glucose to lactate at similar rates, and ATP levels stay similar. When a glycolysis inhibitor is added, ATP falls within hours and the cells begin to lose their shape. Liver cells treated the same way under normal oxygen keep much of their ATP. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why is lactate production about the same at normal and very low oxygen?",
  choices:["A. Red blood cells have no mitochondria, so they never use oxygen to make ATP","B. Hemoglobin blocks glycolysis","C. Lactate is made only in the presence of oxygen","D. Oxygen enters red blood cells slowly"],
  a:"A. Without mitochondria, the cells always rely on glycolysis plus lactate, so oxygen levels don't change their strategy. D is the trap: red blood cells are full of oxygen, so slow entry isn't the issue and doesn't explain the result."},
 {q:"Why do liver cells keep much of their ATP when glycolysis is blocked?",
  choices:["A. They store ATP in large amounts","B. They can oxidize other fuels, like fatty acids, in mitochondria","C. They make ATP from lactate directly","D. They have no ATP needs"],
  a:"B. Liver mitochondria can burn fatty acids and amino acids, feeding the electron transport chain. A is tempting, but cells store very little ATP. They make it continuously."},
 {q:"Which statement is true but doesn't explain why the red blood cells lost their shape?",
  choices:["A. ATP is needed to maintain ion pumps and the membrane skeleton","B. Red blood cells have no backup source of ATP","C. Red blood cells carry hemoglobin","D. The glycolysis inhibitor stopped ATP production"],
  a:"C. It's true they carry hemoglobin, but that fact doesn't explain the shape change. A, B and D together are the explanation: no glycolysis means no ATP, and no ATP means the cell can't maintain itself."},
 {q:"Discrete question. Why must red blood cells convert pyruvate to lactate instead of simply releasing pyruvate? Explain in terms of electrons.",
  choices:[],
  a:"Glycolysis puts electrons onto NAD+, making NADH. Without mitochondria, NADH can't unload them. Lactate dehydrogenase moves the electrons from NADH onto pyruvate, making lactate and regenerating NAD+. Without that NAD+, the step of glycolysis that needs it would stop, and so would ATP production."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why red blood cells have no mitochondria.",
 a:"A red blood cell's job is to carry oxygen, and mitochondria would burn some of that oxygen on the trip. Getting rid of mitochondria and the nucleus also frees space for more hemoglobin and lets the cell bend through tiny capillaries. It still needs a little energy, so it makes ATP by glycolysis alone and releases lactate. The downside is that it has no backup, so defects in glycolysis or in its antioxidant defenses can destroy red blood cells and cause anemia. It's a tradeoff: a less efficient engine for a better delivery truck."},
{p:"<b>Notice what we did.</b> We asked what the cell is for before asking what it lacks. When a cell seems to be missing something important, ask what the missing part would cost it, and the design usually makes sense."}
]};
