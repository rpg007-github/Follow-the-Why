window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q20 = {
title: "Why does exercise change which fuel you burn?",
blocks: [
{p:"Fat holds far more energy per gram than sugar, and even a lean person carries enough fat to fuel many hours of running. So why does a marathon runner who runs out of glycogen hit the wall, slowing to a shuffle with fat still to spare? And why does an all out sprint run almost entirely on sugar? If fat is the bigger tank, why not just use it? The answer comes down to speed versus capacity, and to oxygen. Let's take it apart."},

{h:"Fundamentals"},
{q:"What does a working muscle actually need from its fuel?",
 a:"ATP. Muscle contraction uses ATP to let myosin pull on actin, and pumps use ATP to reset calcium. A muscle stores only enough ATP for a few seconds of hard work. So every fuel question is really a question of how fast each fuel can remake ATP."},
{q:"What fuels does a muscle have, from fastest to slowest?",
 a:"First, phosphocreatine, which hands its phosphate straight to ADP. It's the fastest but runs out within seconds. Next, glycolysis from muscle glycogen and blood glucose, which is fast and doesn't need oxygen, but makes only a little ATP per glucose. Then aerobic burning of carbohydrate in the mitochondria, slower but much more ATP. Slowest of all is burning fat, which gives the most ATP per molecule but takes the longest to deliver."},
{q:"So what's the rule for which fuel you burn?",
 a:"Intensity and time. The harder you go, the more you rely on carbohydrate, because it can make ATP faster. The longer you go at a moderate pace, the more fat contributes, as glycogen runs low and fat delivery ramps up. You never burn just one. The mix shifts."},
{q:"Why can't fat keep up during a sprint?",
 a:"Fat has to be released from fat cells, carried in the blood on albumin, taken up into muscle, moved into mitochondria through CPT1, then cut two carbons at a time in beta oxidation. And every bit of it needs oxygen at the end. That's a long supply chain. Glycogen is already inside the muscle, and glycolysis needs no oxygen. A big tank with a narrow hose versus a small tank right next to the engine."},

{q:"Does the body burn protein for fuel during exercise?",
 a:"A little. Protein supplies only a small share of energy during most exercise. It contributes more during very long efforts, especially when glycogen is low, when some amino acids are oxidized and some carbons feed gluconeogenesis. But muscle protein is for building and moving, not mainly for fuel. The body protects it when other fuels are available."},
{p:"Now oxygen. This is where General Chemistry explains the choice."},

{h:"Connecting the courses"},
{q:"Fat holds more energy per gram than sugar. Using electronegativity, why?",
 a:"A fatty acid is mostly carbon and hydrogen, with electrons shared about equally, so they're high up the hill. Glucose already has an oxygen on nearly every carbon, so its electrons are partly pulled toward oxygen already. Energy in biology is electrons falling toward something that wants them more. Fat's electrons have farther to fall to oxygen, so they release more energy. Fat also carries little water with it, while glycogen stores with a lot of water, so fat is more compact."},
{q:"If fat gives more energy, why does a muscle prefer carbohydrate when oxygen is limited?",
 a:"Because carbohydrate makes a bit more ATP per oxygen molecule used. Fat's carbons are more reduced, so they need more oxygen to burn completely. When oxygen delivery is the limit, as in hard exercise, getting more ATP per oxygen matters more than getting more ATP per gram. And glycolysis can add ATP with no oxygen at all."},
{q:"What tells the muscle to break down glycogen faster when you start running hard?",
 a:"Three signals. Calcium released for contraction activates phosphorylase kinase, so the same signal that triggers contraction turns on fuel release. AMP rises when ATP is being used up, and AMP activates glycogen phosphorylase directly. And epinephrine from the adrenal gland raises cAMP and activates phosphorylase through PKA. Contraction, energy status and a hormone all push the same direction."},
{q:"How does exercise shift muscle toward burning more fat over time?",
 a:"AMP activated protein kinase, AMPK, senses rising AMP. It phosphorylates and turns off acetyl CoA carboxylase, so malonyl CoA falls. Malonyl CoA normally blocks CPT1, the door that lets fatty acids into mitochondria, so with it gone, fat oxidation speeds up. Meanwhile epinephrine and falling insulin release more fatty acids from fat tissue. So over a long effort, fat supply and fat entry both rise."},

{h:"Predicting new cases"},
{q:"A marathon runner hits the wall at mile 20. Predict what's happening in the muscle.",
 a:"Muscle glycogen is nearly gone. The runner still has plenty of fat, but fat alone can't make ATP fast enough to sustain race pace, both because the supply chain is slow and because fat needs more oxygen per ATP. So pace has to drop to what fat oxidation can support. The tempting wrong answer is that they ran out of energy. They ran out of fast energy."},
{q:"Endurance training increases the number of mitochondria in muscle. Predict the effect on fuel use at the same pace.",
 a:"More fat is burned and less glycogen is used at that pace. More mitochondria means more capacity for beta oxidation and the Krebs cycle, so fat can supply a larger share of ATP. Glycogen is spared, so the trained runner can go longer before hitting the wall."},
{q:"McArdle disease is an inherited deficiency of muscle glycogen phosphorylase. Predict what happens during intense exercise.",
 a:"The muscle can't break down its own glycogen, so it lacks its fast fuel. People with McArdle disease have early fatigue and painful cramps during intense exercise, and blood lactate fails to rise the way it normally does, because glycolysis from glycogen isn't feeding it. Many describe a second wind after several minutes, as blood glucose and fatty acids reach the muscle and take over."},
{q:"Exercise moves GLUT4 transporters to the muscle membrane even without insulin. Why does that help someone with type 2 diabetes?",
 a:"Contracting muscle can pull glucose out of the blood through a signal separate from insulin, so it works even when insulin signaling is weak. That lowers blood glucose during and after exercise. It's a good example of the fuel switch connecting to a common disease."},
{q:"A sprinter's muscle fibers are mostly fast twitch, with fewer mitochondria and more glycolytic enzymes. A distance runner's are mostly slow twitch, with many mitochondria and a rich blood supply. Predict which fuel each fiber type prefers.",
 a:"Fast twitch fibers lean on glycolysis from glycogen: quick, powerful, but they tire fast and make lactate. Slow twitch fibers, with more mitochondria and capillaries, burn more fat and carbohydrate aerobically, so they're slower but resist fatigue. Structure begets function: the fiber's equipment decides its fuel."},

{h:"MCAT level"},
{mcat:{passage:"The respiratory quotient, RQ, is the carbon dioxide produced divided by the oxygen consumed. Burning only carbohydrate gives an RQ of 1.0, and burning only fat gives about 0.7. Volunteers cycle at low intensity for 2 hours or at high intensity for 10 minutes. At high intensity, RQ is near 1.0. At low intensity, RQ starts around 0.85 and falls to about 0.8 by the end of 2 hours. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What explains the high RQ during high intensity cycling?",
  choices:["A. Carbohydrate is the main fuel, because it supplies ATP fastest and makes more ATP per oxygen","B. Fat is the main fuel, because it holds more energy","C. The volunteers stopped using oxygen","D. Protein becomes the main fuel"],
  a:"A. An RQ near 1.0 means carbohydrate dominates. B is true but doesn't answer the question: fat does hold more energy, but that's not what high intensity selects for. C is false, oxygen use rises. D isn't supported by the data."},
 {q:"Why does RQ fall over 2 hours of low intensity cycling?",
  choices:["A. Muscle glycogen declines and fat supplies a growing share of ATP","B. The volunteers produce more carbon dioxide","C. Insulin rises during exercise","D. Glycolysis speeds up"],
  a:"A. A falling RQ means a shift toward fat. C is the reverse: insulin falls during prolonged exercise, which helps release fat. B and D would push RQ up, not down."},
 {q:"A volunteer's RQ during intense exercise rises above 1.0 for a short time. Which explanation fits best?",
  choices:["A. Lactic acid is buffered by bicarbonate, releasing extra carbon dioxide","B. Fat is being burned faster","C. The volunteer stopped breathing","D. Carbohydrate gives an RQ above 1.0"],
  a:"A. During very hard work, H+ from lactic acid production reacts with bicarbonate, making carbonic acid and then carbon dioxide, which is breathed out on top of the carbon dioxide from metabolism. That raises the measured ratio. D is the trap: burning carbohydrate gives exactly 1.0."},
 {q:"Discrete question. Using the balanced equations, calculate the RQ for glucose, C6H12O6, and for palmitate, C16H32O2.",
  choices:[],
  a:"Glucose plus 6 O2 gives 6 CO2 plus 6 H2O, so the RQ is 6 divided by 6, which is 1.0. Palmitate plus 23 O2 gives 16 CO2 plus 16 H2O, so the RQ is 16 divided by 23, about 0.70. Palmitate needs more oxygen per carbon because it starts with so little oxygen of its own. Its electrons have farther to fall."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why exercise changes which fuel you burn.",
 a:"Your muscles need ATP, and the question is always how fast each fuel can make it. Sugar stored in muscle can make ATP quickly and gets a bit more energy per breath of oxygen, so hard exercise runs mostly on sugar. Fat holds much more energy, but it has to travel from fat cells and needs more oxygen, so it's slow. During long, easy exercise, fat gradually takes over as sugar stores drop. If you run out of stored sugar, you have to slow down to the pace fat can support, which is hitting the wall."},
{p:"<b>Notice what we did.</b> We separated how much energy a fuel holds from how fast it can deliver it. When a choice in biology seems strange, ask what's limiting: capacity, speed or oxygen."}
]};
