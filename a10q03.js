window.LESSONS = window.LESSONS || {};
window.LESSONS.a10q03 = {
title: "How is blood pressure connected to salt?",
blocks: [
{p:"Your doctor tells you to cut back on salt to lower your blood pressure. That sounds odd if you think about it. Salt is a tiny ion dissolved in your blood. Blood pressure is the force of blood pushing on artery walls. How does a pinch of sodium chloride end up pushing harder on your arteries? Let's build the connection one link at a time."},

{h:"Fundamentals"},
{q:"What sets blood pressure in the first place?",
 a:"Two things: how much blood the heart pumps per minute, called cardiac output, and how hard it is for blood to get through the vessels, called resistance. Mean arterial pressure is roughly cardiac output times resistance. It's the same form as Ohm's law from physics, where voltage equals current times resistance. So anything that raises blood pressure has to raise flow, raise resistance, or both."},
{q:"Where does salt fit into that equation?",
 a:"Through volume. Sodium is the main solute outside your cells. Wherever sodium goes, water follows by osmosis, because your body works hard to keep blood concentration steady. So if you keep more sodium, you keep more water with it, and your blood volume rises. More volume returning to the heart stretches it more, and a stretched heart pumps more per beat. Cardiac output goes up, and pressure goes up with it."},
{q:"Why doesn't your blood just get saltier instead of bigger?",
 a:"Because concentration is defended tightly. If you eat salt and your blood gets a little more concentrated, you feel thirsty and you release antidiuretic hormone, so you drink and keep water until the concentration is back to normal. The result is the same concentration but more total fluid. That's the key idea: the body regulates sodium concentration through water, so total sodium ends up setting volume. The common wrong answer is that salt raises pressure by making blood thicker. It's the volume, not the thickness."},
{q:"Who decides how much sodium you keep?",
 a:"Your kidneys. On a normal diet they excrete about as much sodium as you eat. They do it using hormones like aldosterone, which increases sodium retention, and through a direct effect called pressure natriuresis: when pressure rises, the kidney excretes more sodium and water. So in a healthy person, extra salt leads to extra excretion and pressure comes back down. High blood pressure is partly a story about kidneys that need a higher pressure to get rid of the same salt."},
{q:"If salt raises volume, why doesn't drinking lots of plain water raise blood pressure the same way?",
 a:"Because plain water without salt makes your blood slightly more dilute, and your body corrects that by shutting off antidiuretic hormone and making dilute urine. The extra water leaves within hours. Salt is different: the body can't dump the water without first dumping the salt, so salt holds the water in. Volume follows sodium, not water intake alone."},
{p:"So the chain is: salt kept, water kept, volume up, output up, pressure up. And the kidney is the gatekeeper at the very first step."},

{h:"Connecting the courses"},
{q:"Where did you learn that water follows sodium? Name the prerequisite and the reason sodium in particular.",
 a:"Biology I, osmosis and the sodium potassium pump. The Na+/K+ ATPase keeps sodium high outside cells and low inside, so sodium is the main particle in blood plasma and in the fluid between cells. Potassium is mostly inside cells. That's why sodium decides how much fluid is outside cells, where blood volume lives. General Chemistry adds that osmotic pressure depends on the number of particles, and sodium is the most numerous outside cells."},
{q:"The renin angiotensin aldosterone system raises pressure two ways. What are they?",
 a:"When the kidney senses low pressure, it releases renin, which leads to angiotensin II. Angiotensin II constricts small arteries, which raises resistance quickly. It also triggers aldosterone, which tells the kidney to keep sodium and therefore water, which raises volume more slowly. One fast lever on resistance, one slow lever on volume. Drugs that block this system, like ACE inhibitors such as lisinopril and angiotensin receptor blockers such as losartan, lower pressure by pulling both levers back."},
{q:"Physics says resistance depends very steeply on vessel radius. How steeply, and why does that matter?",
 a:"By Poiseuille's law, resistance to flow in a tube depends on one over the radius to the fourth power. Halve the radius and resistance rises sixteen times. So small changes in the diameter of arterioles, the smallest arteries, change blood pressure a lot. That's why angiotensin II, which narrows arterioles, has such a strong effect. It's also an idealization: blood isn't a simple fluid and vessels aren't rigid tubes, but the direction holds."},
{q:"Why would a thiazide diuretic, which makes the kidney excrete more sodium, lower blood pressure?",
 a:"It blocks a sodium carrier in the distal tubule, so more sodium leaves in the urine. Water follows, volume falls and cardiac output falls. Over longer periods, resistance also tends to fall, through mechanisms that aren't fully understood. It's one of the most commonly used first treatments for high blood pressure."},

{q:"Why does angiotensin II make you thirsty, and why does that fit its job?",
 a:"Angiotensin II acts on the brain to stimulate thirst and antidiuretic hormone release. Its whole job is to defend blood pressure when volume is low. Squeezing vessels helps right away, keeping salt helps over hours, and drinking adds the water that the kept salt can hold. Three tools, one goal."},

{h:"Predicting new cases"},
{q:"In primary aldosteronism, an adrenal tumor or overgrowth makes too much aldosterone on its own. Predict blood pressure, blood potassium and renin.",
 a:"Pressure goes up, because extra aldosterone keeps sodium and water. Potassium tends to go down, because aldosterone also makes the kidney secrete potassium. Renin goes down, because the kidney senses the high pressure and volume and shuts off its own signal. Low renin with high aldosterone is the pattern that points to the adrenal as the source. If renin were high, you'd suspect the kidney was driving it instead."},
{q:"Liddle syndrome is an inherited condition where the sodium channel in the collecting duct stays active too long. Would aldosterone be high or low?",
 a:"Low. The channel is doing aldosterone's job without being told, so sodium is retained, volume rises and pressure rises. The body senses that and shuts down renin and aldosterone. The clue is high blood pressure with low aldosterone. It shows that what matters is sodium kept by the tubule, not the hormone itself."},
{q:"Why do some people's blood pressure respond strongly to salt and others' barely at all?",
 a:"Honestly, this isn't fully understood. People differ in how readily their kidneys excrete extra sodium, in genes affecting the transporters and hormones, in age and in kidney function. Older people and people with chronic kidney disease tend to be more salt sensitive. The idea that ties it together: if your kidney needs a higher pressure to get rid of a salt load, your pressure will rise more when you eat salt."},
{q:"Is this salt and volume story true for a person with heart failure?",
 a:"Partly, and in a dangerous way. A failing heart pumps less, so the kidney senses less flow and responds as if the body were low on volume. It turns on renin, angiotensin and aldosterone and keeps salt and water. But the heart can't use the extra volume well, so fluid backs up into the lungs and legs. That's why heart failure is treated with diuretics and with drugs that block this hormone system: the kidney's normal response becomes part of the problem."},

{h:"MCAT level"},
{mcat:{passage:"Researchers compare two strains of rats on low and high salt diets. In Strain A, mean arterial pressure barely changes on the high salt diet, and urine sodium rises to match intake within a few days. In Strain B, pressure rises substantially on the high salt diet before urine sodium matches intake. When kidneys are transplanted between strains, the recipient's response follows the strain of the donor kidney. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What is the best interpretation of the transplant result?",
  choices:["A. Salt sensitivity is determined mainly by the brain","B. Salt sensitivity travels with the kidney","C. The heart determines salt sensitivity","D. Diet has no effect on blood pressure"],
  a:"B. The response follows the donor kidney, so the kidney carries the trait. A and C aren't tested by this experiment. D contradicts Strain B's results."},
 {q:"In Strain B, why does pressure rise before urine sodium matches intake?",
  choices:["A. The kidney needs a higher pressure to excrete the same sodium","B. Salt directly constricts arteries","C. Strain B rats drink less water","D. Blood becomes more concentrated without volume change"],
  a:"A. Through pressure natriuresis, higher pressure increases sodium excretion. If the kidney is less responsive, sodium and volume build up until pressure is high enough to force balance. D is tempting but the body defends concentration, so the change is mostly in volume."},
 {q:"Which statement best explains why sodium, rather than potassium, controls blood volume?",
  choices:["A. Sodium is a positively charged ion","B. Sodium is the main solute outside cells, and blood volume is outside cells","C. Potassium is required for nerve signals","D. Sodium is smaller than potassium"],
  a:"B. Fluid follows the main particle in its compartment, and sodium dominates outside cells. A is the trap: it's true, but potassium is also positive, so charge doesn't explain the difference. C is true but doesn't answer the question. D is true but irrelevant to volume."},
 {q:"Discrete question. A patient's pressure is 120 over 80. Estimate the mean arterial pressure.",
  choices:[],
  a:"Mean arterial pressure is about diastolic plus one third of the pulse pressure. Pulse pressure is 120 minus 80, which is 40. One third of 40 is about 13. So 80 plus 13 gives about 93 mmHg. It's weighted toward diastolic because at a normal heart rate the heart spends more time in diastole. The common mistake is simply averaging 120 and 80 to get 100."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how salt raises blood pressure.",
 a:"Your body keeps the saltiness of your blood almost constant. So when you eat salt, you get thirsty and hold on to water until the concentration is back to normal. That means more total fluid in your blood vessels. More fluid means the heart pumps more with each beat, which pushes harder on your arteries. Your kidneys usually get rid of the extra salt, but in some people they need a higher pressure to do it, and that's part of why their blood pressure runs high."},
{p:"<b>Notice what we did.</b> We wrote pressure as flow times resistance and then asked which term salt could change. Breaking a big claim into the terms of an equation tells you exactly where to look."}
]};
