window.LESSONS = window.LESSONS || {};
window.LESSONS.a10q09 = {
title: "What does the heart's electrical system do?",
blocks: [
{p:"Your heart beats around a hundred thousand times a day, and you never tell it to. Take a heart out of the body, keep it supplied with oxygen and nutrients, and it keeps beating on its own for a while. So the beat doesn't come from the brain. And here's a second puzzle: the heart has four chambers, and they have to squeeze in the right order, top before bottom, every single time. What keeps time, and what keeps order? That's the heart's electrical system."},

{h:"Fundamentals"},
{q:"Where does each heartbeat start?",
 a:"In a small patch of specialized muscle in the wall of the right atrium called the sinoatrial node, or SA node. Its cells don't have a stable resting voltage. They slowly drift toward threshold on their own, fire, reset, and drift again. That's why the SA node is called the pacemaker. The brain can speed it up or slow it down, but it doesn't start it."},
{q:"Why do SA node cells drift toward threshold instead of resting?",
 a:"They have a channel that opens when the voltage becomes very negative at the end of each beat and lets positive ions, mainly sodium, leak in slowly. It's called the funny current, a name from when it was first described and seemed unusual. That slow leak depolarizes the cell until calcium channels open and fire the action potential. In SA node cells the upstroke is carried mostly by calcium, not by fast sodium channels like a neuron's. Then potassium channels open to repolarize, and the cycle starts again."},
{q:"Once the SA node fires, how does the signal reach the rest of the heart?",
 a:"Heart muscle cells are connected by gap junctions, little protein tunnels that let ions pass directly from cell to cell. So an electrical wave spreads across both atria quickly, and they squeeze together. The atria and ventricles are separated by a ring of connective tissue that doesn't conduct, so the only path down is through a second node, the atrioventricular node, or AV node."},
{q:"Why does the AV node slow the signal down? Isn't slow bad?",
 a:"Here slow is the point. The AV node conducts slowly, so there's a brief delay, on the order of a tenth of a second, between the atria and ventricles squeezing. That gives the atria time to finish pushing blood into the ventricles before the ventricles contract. Then the signal races down the bundle of His, the left and right bundle branches and the Purkinje fibers, which conduct very fast, so the ventricles squeeze nearly all at once, from the bottom up, pushing blood toward the exits. Structure begets function: slow where you need a pause, fast where you need everyone together."},
{q:"If many heart cells can beat on their own, why does the SA node win?",
 a:"Because it is the fastest. The AV node and the Purkinje fibers also drift toward threshold, but more slowly. The SA node fires first, and its wave resets every slower cell before that cell reaches threshold on its own. The fastest pacemaker sets the rhythm. That's why, if the SA node fails, a slower backup takes over."},
{p:"So the electrical system does two jobs. The SA node keeps time, and the conduction pathway keeps order. Now let's connect it to what you know about neurons and muscle."},

{h:"Connecting the courses"},
{q:"A ventricular muscle cell's action potential lasts far longer than a neuron's. What causes the long plateau?",
 a:"After fast sodium channels cause the upstroke, L type calcium channels open and let calcium in while potassium flows out. The two currents roughly balance, so the voltage stays high for a while, the plateau. The calcium that enters also triggers the release of more calcium from the sarcoplasmic reticulum, calcium induced calcium release, which drives contraction. You learned the neuron's action potential in Biology II. The heart uses the same ions with different timing."},
{q:"Why does the heart need that long plateau? What would go wrong without it?",
 a:"The long action potential means a long refractory period, a time when the cell can't fire again. That lasts nearly as long as the contraction itself. So the heart can't add one contraction on top of another and get stuck in a sustained cramp, called tetanus, the way skeletal muscle can. A heart has to relax and refill between beats. The long refractory period guarantees it."},
{q:"How does the nervous system change heart rate?",
 a:"Sympathetic nerves release norepinephrine, which binds beta 1 receptors on SA node cells. That increases the funny current and calcium current, so the cells drift to threshold faster and the heart rate rises. The vagus nerve, which is parasympathetic, releases acetylcholine, which binds muscarinic receptors and opens potassium channels. The cells start more negative and drift more slowly, so the heart rate falls. At rest, vagal tone keeps your heart rate lower than the SA node would set on its own."},
{q:"What does an electrocardiogram, an ECG, actually record?",
 a:"Electrodes on the skin pick up the sum of electrical changes across the heart. The P wave is the atria depolarizing. The QRS complex is the ventricles depolarizing. The T wave is the ventricles repolarizing. The atria repolarize too, but that small signal is hidden inside the QRS. The common wrong answer is that the ECG shows contraction. It shows electrical events, which normally come just before contraction."},

{q:"Why do the ventricles contract from the bottom up, and why does that make sense?",
 a:"The Purkinje fibers carry the signal down the septum to the apex, the bottom tip, and then up the outer walls. So the apex squeezes first and the squeeze moves toward the top, where the valves that let blood out are. It's like squeezing toothpaste from the bottom of the tube. Where the analogy stops working: the heart also twists as it contracts, which the tube doesn't."},

{h:"Predicting new cases"},
{q:"In complete heart block, no signals pass through the AV node. Predict what happens to the atria and ventricles.",
 a:"The atria keep beating at the SA node's rate. The ventricles don't receive those signals, but cells further down, in the bundle or the Purkinje fibers, also have a slow built in rhythm. One of them takes over at a much slower rate. So the atria and ventricles beat independently, and the ventricular rate is too slow to pump well. On an ECG you see P waves marching along unrelated to the QRS complexes. This is a common reason for an implanted pacemaker."},
{q:"In atrial fibrillation, the atria quiver chaotically instead of contracting. Why can a person survive it, and why is it still dangerous?",
 a:"The AV node filters the chaotic signals and only lets some through, so the ventricles keep beating, though irregularly. The ventricles do most of the pumping, so the person can survive. But the quivering atria don't empty well, and blood that sits still can form clots. A clot that travels to the brain causes a stroke, which is why many people with atrial fibrillation take anticoagulant drugs. The AV node's delay, which we said was useful, is also a protective gate here."},
{q:"Beta blockers block beta 1 receptors. Predict their effect on heart rate and why they're used after a heart attack.",
 a:"Less norepinephrine effect on the SA node means slower drift to threshold and a slower heart rate. They also reduce how forcefully the heart contracts. A slower, less forceful heart uses less oxygen, which matters when part of the heart muscle has lost its blood supply. Slowing the heart also gives more time to fill and to receive blood through the coronary arteries, which fill mostly during relaxation."},
{q:"Why is a high blood potassium dangerous for the heart?",
 a:"Remember that resting voltage depends mostly on potassium leaking out of cells. If potassium outside rises, less leaks out, and the resting voltage becomes less negative. At first cells become easier to excite, but as it rises further, fast sodium channels get stuck in their inactivated state and can't reset. Conduction slows and can fail, which can stop the heart. Potassium in the blood is held in a narrow range for this reason. You can predict the danger from the Nernst equation in General Chemistry."},

{h:"MCAT level"},
{mcat:{passage:"Isolated SA node cells are studied in a dish. Under control conditions, they fire spontaneously at a steady rate. Adding a drug that blocks the funny current lowers the firing rate. Adding norepinephrine raises the firing rate. Adding acetylcholine lowers the firing rate and makes the most negative voltage between beats more negative. Blocking L type calcium channels stops the action potentials. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does blocking the funny current lower the firing rate?",
  choices:["A. The cells drift toward threshold more slowly","B. The cells lose their calcium channels","C. The action potentials become larger","D. The refractory period disappears"],
  a:"A. The funny current drives the slow drift toward threshold. Less of it means a longer drift and fewer beats per minute. B is not what the drug does. D isn't supported."},
 {q:"Why does blocking L type calcium channels stop the action potentials in these cells?",
  choices:["A. SA node action potentials depend mainly on calcium for their upstroke","B. Calcium is needed for gap junctions","C. Calcium blocks potassium channels","D. The cells die immediately"],
  a:"A. In SA node cells, the upstroke is carried mostly by calcium entry. A ventricular cell, which uses fast sodium channels for its upstroke, would respond differently. B and C aren't supported."},
 {q:"Which statement best explains how acetylcholine lowers the rate?",
  choices:["A. Acetylcholine is released by the vagus nerve","B. Acetylcholine opens potassium channels, so cells start more negative and take longer to reach threshold","C. Acetylcholine binds beta 1 receptors","D. Acetylcholine causes muscle contraction at the neuromuscular junction"],
  a:"B. A more negative starting point and a slower drift both lengthen the time between beats, which matches the passage. A is the trap: it's true, but it tells you where acetylcholine comes from, not how it slows the cells. C confuses the receptors. D is true for skeletal muscle but doesn't answer the question about the heart."},
 {q:"Discrete question. On an ECG, the time from one R wave to the next is 0.8 seconds. What is the heart rate?",
  choices:[],
  a:"One beat every 0.8 seconds. Divide 60 seconds per minute by 0.8 seconds per beat: 60 divided by 0.8 is 75 beats per minute. The common mistake is multiplying 60 by 0.8, which gives 48 and would mean the beats get slower as the interval gets shorter, which can't be right."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what the heart's electrical system does.",
 a:"Your heart has its own built in pacemaker, a small patch of cells that fire on their own about once a second. That electrical signal spreads across the top chambers, which squeeze first. Then it passes through a gate that adds a short pause, so the top chambers can finish filling the bottom ones. After the pause, the signal races through fast wiring so the bottom chambers squeeze together and push blood out to the body and lungs. Your nervous system can speed up or slow down the pacemaker, but it doesn't have to start each beat."},
{p:"<b>Notice what we did.</b> We asked two separate questions, what keeps time and what keeps order, and each piece of the system answered one of them."}
]};
