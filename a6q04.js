window.LESSONS = window.LESSONS || {};
window.LESSONS.a6q04 = {
title: "What does the sodium potassium pump do?",
blocks: [
{p:"Right now, while you're sitting still and reading, a big share of the ATP your body makes is being spent by one protein. It's in the membrane of nearly every cell you have, and it does one thing over and over: push sodium out and pull potassium in. Why would a cell spend so much energy on that? If you can answer that question, you'll understand nerves, muscle, the kidney, and a heart drug that's been used for over two hundred years."},

{h:"Fundamentals"},
{q:"What does the pump move, and in which direction?",
 a:"For every ATP it splits, it moves three sodium ions out of the cell and two potassium ions in. That's why the cell is high in potassium and low in sodium inside, and the fluid outside is the reverse. Students often swap the numbers. Here's a way to keep them straight by reasoning: the pump moves more positive charge out than in, which helps keep the inside slightly negative."},
{q:"Is that movement downhill or uphill?",
 a:"Uphill for both. Sodium is already higher outside, and the pump pushes more out. Potassium is already higher inside, and the pump pulls more in. Uphill movement has a positive ΔG, so something has to pay for it. That's the ATP. A protein that uses ATP directly to move something uphill is doing primary active transport."},
{q:"How does splitting ATP actually move the ions?",
 a:"The pump grabs three sodium ions from inside. ATP hands its last phosphate to the pump, and that phosphorylation changes the pump's shape so it opens to the outside and loses its grip on sodium. Sodium leaves. Now potassium binds from the outside, the phosphate falls off, and the pump flips back to face inside, releasing potassium. Then it starts again. The phosphate is a switch that changes shape, and shape decides which way it faces and which ion it likes."},
{q:"Here's the question you should be asking. Why bother building these gradients at all?",
 a:"Because a gradient is stored energy, like water behind a dam. Once sodium is piled up outside, letting it flow back in is downhill, and the cell can use that flow to do work. Nerves use it to fire signals. The kidney and intestine use it to pull glucose and other nutrients in. Many cells use it to push calcium and protons out. The pump charges the battery, and dozens of other proteins run off it."},
{q:"Each cycle moves three positive charges out and two in. What's the net effect on charge?",
 a:"One positive charge leaves per cycle, so the pump is called electrogenic, meaning it makes a current. That adds a little to the negative voltage inside the cell, but only a few millivolts. The bigger contribution to the resting voltage comes from potassium leaking out through channels, down the gradient the pump built. So the pump's main job is the gradient, not the voltage directly."},

{p:"So the pump spends ATP to charge a battery. Now let's see who uses that battery and what happens when it runs down."},

{h:"Connecting the courses"},
{q:"Cells are full of proteins and other molecules that can't leave. Why does the pump keep cells from swelling and bursting?",
 a:"Remember osmosis from Biology I: water moves toward where dissolved particles are more concentrated. Cells hold lots of trapped molecules, which would draw water in. By pushing out three sodium for every two potassium it brings in, the pump keeps the total number of dissolved particles inside in check. Water always wins, so if the pump stops, sodium and water leak in and the cell swells."},
{q:"How does the pump connect to how glucose gets absorbed in your intestine?",
 a:"Intestinal cells pull glucose in through a transporter that brings sodium along with it. Sodium flowing in is downhill, and that downhill flow drags glucose in, even when glucose is already high inside. That works only because the pump keeps sodium low inside the cell. The pump uses ATP, and the glucose transporter uses the gradient. That's called secondary active transport."},
{q:"Why can't a nerve fire for long without the pump?",
 a:"An action potential lets a little sodium in and a little potassium out. Each signal uses only a tiny amount of the gradient, so a nerve can fire many times on its stored battery. But over time, the gradient runs down. The pump restores it. Without the pump, the battery slowly drains and the nerve stops being able to fire."},
{q:"Is it true everywhere? Do plants and bacteria use a sodium potassium pump?",
 a:"Mostly not. Plants and many bacteria use proton pumps instead, pushing H<sup>+</sup> out of the cell to build a proton gradient, and then use that gradient to drive other transporters. The idea is the same: spend energy to build a gradient, then spend the gradient on work. Animals happen to lean on sodium. The principle is general. The ion is not."},
{q:"Insulin stimulates the sodium potassium pump in muscle and other tissues. What happens to potassium in the blood after an insulin dose?",
 a:"It falls, because the pump pulls more potassium into cells. That's why doctors watch blood potassium when giving insulin, and why insulin with glucose is one of the treatments used in hospitals to quickly lower dangerously high blood potassium. The glucose is given so blood sugar doesn't drop too low."},

{h:"Predicting new cases"},
{q:"Digoxin, a drug used in some heart conditions, partly blocks the sodium potassium pump in heart muscle. Predict what happens to sodium inside the cell.",
 a:"It rises, because less sodium is pumped out. That's step one. Keep reading, because the interesting part is what that does to calcium."},
{q:"Heart cells push calcium out using an exchanger that lets sodium flow in. If sodium inside is higher, what happens to calcium, and to the heartbeat?",
 a:"The sodium gradient is smaller, so the exchanger has less downhill flow to spend, and it pushes out less calcium. Calcium builds up inside, gets stored, and more is released with each beat. More calcium means a stronger contraction. That's how digoxin strengthens a weak heart's beat. It also shows why the drug has a narrow safe range: too much calcium can cause dangerous rhythms."},
{q:"A red blood cell is stored cold, which slows the pump almost to a stop. Predict what happens to its sodium, potassium and volume.",
 a:"Sodium leaks in, potassium leaks out, and the cell takes in some water and swells. The leaks don't stop in the cold. The pump does. This is part of why stored blood gradually releases potassium into the bag."},
{q:"During a stroke, blood flow to part of the brain stops. Why do neurons lose their ion gradients within minutes?",
 a:"No blood means no oxygen and no glucose, so ATP production collapses. Without ATP, the pump stops. The leaks keep going, so sodium floods in and potassium leaks out, the voltage across the membrane collapses, and cells swell. Energy in biology is electrons falling toward something that wants them more, and without oxygen at the bottom of that fall, the pump has nothing to run on."},

{h:"MCAT level"},
{mcat:{passage:"Heart muscle cells are grown in a dish and treated with a drug that partly inhibits the sodium potassium pump. Researchers measure sodium and calcium inside the cells and the force of contraction. After treatment, sodium inside rises, calcium inside rises, and contraction force increases. When the sodium calcium exchanger is also blocked, the drug no longer increases contraction force. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What best explains how the drug increases contraction force?",
  choices:["A. Higher sodium inside reduces calcium removal by the exchanger","B. The drug directly opens calcium channels","C. The drug provides extra ATP to the muscle","D. Higher potassium inside strengthens contraction"],
  a:"A. Blocking the exchanger removes the effect, so the exchanger is the link. B is not supported, because the effect depends on the exchanger. C is backward: the drug blocks an ATP user, it doesn't make ATP. D is wrong because pump inhibition lowers potassium inside, not raises it."},
 {q:"What would happen to the voltage across the membrane if the pump were fully blocked for a long time?",
  choices:["A. The inside would gradually become less negative","B. The inside would become more negative","C. It would not change","D. It would immediately reverse"],
  a:"A. Without the pump, the sodium and potassium gradients slowly run down, so potassium's push that keeps the inside negative weakens. D is the tempting extreme, but the change is gradual because the leaks are slow."},
 {q:"A student explains the result by saying, \"The sodium potassium pump uses ATP.\" How should you judge this?",
  choices:["A. True, but it doesn't explain the stronger contraction","B. False, because the pump uses a proton gradient","C. It fully explains the stronger contraction","D. False, because the pump moves only sodium"],
  a:"A. The pump does use ATP, so the statement is true. But it says nothing about calcium or the exchanger, which is where the stronger contraction comes from. B and D are false facts about the pump."},
 {q:"Discrete question. A cell's pump runs 100 cycles. How many sodium ions leave, how many potassium ions enter, how many ATP are used, and what is the net charge moved out?",
  choices:[],
  a:"300 sodium out, 200 potassium in and 100 ATP used. Net charge out is 300 minus 200, so 100 positive charges, one per cycle. That's what electrogenic means."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what the sodium potassium pump does.",
 a:"It's a protein in almost every cell's membrane that uses ATP to push three sodium ions out and pull two potassium ions in. Both moves are uphill, which is why it needs energy. The result is a gradient, like water behind a dam, that the cell spends on nerve signals, absorbing nutrients and keeping its volume steady. When ATP runs out, as in a stroke, the gradients collapse and cells swell. Drugs like digoxin work by partly blocking it, which ends up strengthening the heartbeat through calcium."},
{p:"<b>Notice what we did.</b> We asked whether each movement was uphill or downhill, and who pays. Once you see the pump as a battery charger, every other transporter that runs off sodium makes sense."}
]};
