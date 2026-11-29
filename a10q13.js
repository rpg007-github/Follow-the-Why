window.LESSONS = window.LESSONS || {};
window.LESSONS.a10q13 = {
title: "Why can a stethoscope hear a narrowed artery?",
blocks: [
{p:"Put a stethoscope over a healthy carotid artery in the neck and you hear almost nothing, even though blood is rushing past at every heartbeat. Put it over a carotid narrowed by plaque and you may hear a whooshing sound called a bruit. So here's the real question: why is normal blood flow silent, and why does a narrowing make noise? The answer is physics you already know, and it tells you a lot about how blood moves."},

{h:"Fundamentals"},
{q:"What is sound, physically?",
 a:"Sound is a pressure wave: a pattern of tiny squeezes and stretches traveling through a material like air, water or tissue. Something has to vibrate to start the wave. A stethoscope collects those vibrations from the skin and carries them to your ears. So if you hear a sound over an artery, something in or around that artery is vibrating."},
{q:"Blood can flow in smooth layers or in swirling eddies. What are those two kinds of flow called?",
 a:"Smooth, layered flow is laminar flow. Picture the fluid as nested sleeves sliding past each other, fastest in the center and slowest at the wall. Chaotic, swirling flow is turbulent flow. Watch smoke rise from a candle: it climbs in a smooth ribbon, then breaks into curls. That change is laminar flow becoming turbulent."},
{q:"Which kind of flow is quiet, and which makes noise?",
 a:"Laminar flow is quiet, because the layers slide smoothly and nothing shakes the vessel wall much. Turbulent flow is noisy, because swirling eddies smack into each other and into the wall, setting up vibrations. Most blood flow in healthy arteries is close to laminar, which is why a normal artery is nearly silent."},
{q:"When a tube narrows, what happens to the speed of the fluid flowing through it?",
 a:"It speeds up. The same volume of blood has to get through each second, so if the opening is smaller, the blood moves faster. That's the continuity equation from Physics: area times velocity stays the same along a tube. Think of putting your thumb over the end of a garden hose. The water comes out faster because the opening got smaller."},
{q:"Why does the speed of blood through a narrow spot depend so strongly on the vessel's width?",
 a:"Because area depends on radius squared. Cut the radius of the opening in half and the area falls to one quarter, so the blood has to move four times faster to keep the same flow. A modest narrowing in diameter becomes a large jump in speed."},

{p:"So far: noise comes from turbulence, and narrowing speeds up flow. Now we need the link between speed and turbulence."},

{h:"Connecting the courses"},
{q:"What decides whether flow is laminar or turbulent?",
 a:"A number called the Reynolds number, which compares the forces that keep fluid moving forward with the stickiness that holds layers together. It rises with the fluid's density, its speed and the tube's diameter, and falls with viscosity, the fluid's thickness. Low Reynolds number, smooth flow. High Reynolds number, turbulence. Honey poured slowly stays smooth because it's very viscous. A fast river churns."},
{q:"A narrowing makes the tube smaller, which should lower the Reynolds number, but it also makes the blood faster. Which wins?",
 a:"Speed wins. Speed goes up as one over the radius squared, while the diameter term goes down only in proportion to the radius. Put them together and the Reynolds number in the narrow spot goes up as the opening shrinks. Then the fast jet of blood exits the narrow spot into wider vessel beyond it and breaks into eddies. Much of the sound comes from just past the narrowing, where that jet becomes turbulent."},
{q:"What is a narrowed artery narrowed by, in most adults?",
 a:"Atherosclerotic plaque. LDL particles carrying cholesterol get into the artery wall, are modified and taken up by immune cells, and over years a plaque forms with fat, cells and scar tissue. A plaque in the carotid artery can reduce blood flow to the brain or release fragments that cause a stroke. Plaques in the coronary arteries cause heart attacks. So a carotid bruit is a sign worth taking seriously, though a doctor confirms it with imaging, not with the stethoscope alone."},
{q:"How does Bernoulli's principle fit in? What happens to the pressure in the fast moving blood at the narrowing?",
 a:"It drops. Bernoulli's principle from Physics says that where a fluid speeds up, its pressure falls, because energy that was pressure is now motion. So inside the narrow segment, blood is fast and its pressure is lower. Downstream, as it slows, some pressure comes back, but energy is lost to turbulence and friction, so the pressure beyond a tight narrowing is lower than before it."},
{q:"When a nurse measures blood pressure with a cuff, the sounds heard through the stethoscope are called Korotkoff sounds. What makes them?",
 a:"The same physics. The cuff is pumped up until it squeezes the arm's artery shut, and there's no sound. As the cuff slowly deflates, at the moment cuff pressure drops just below the peak pressure in the artery, blood spurts through a squeezed, narrow opening at each beat and becomes turbulent, so you hear tapping. That's the systolic pressure. When the cuff pressure falls below the lowest arterial pressure, the artery stays open, flow turns smooth again and the sounds disappear. That's the diastolic pressure."},

{h:"Predicting new cases"},
{q:"A person with severe anemia has fewer red blood cells, which makes the blood thinner. They also tend to pump more blood per minute. Might you hear a whooshing sound over their heart even if the valves are normal?",
 a:"Yes. Thinner blood means lower viscosity, and more blood per minute means faster flow. Both raise the Reynolds number, so flow can turn turbulent even through normal valves and vessels. These are called flow murmurs. It's a good reminder that a noise means turbulence, and turbulence has more than one cause."},
{q:"As a carotid narrowing gets worse and worse, does the bruit always get louder?",
 a:"No, and that's the trap. Louder sounds come with more turbulent flow, but turbulence needs flow. If the artery becomes nearly or completely blocked, very little blood gets through, and the bruit can fade or disappear. A quiet artery is reassuring only if you know blood is flowing through it. The common wrong answer is that the sound always tracks how bad the narrowing is."},
{q:"In aortic stenosis, the aortic valve becomes stiff and narrowed. Predict when in the heartbeat you would hear a murmur.",
 a:"During systole, when the left ventricle contracts and pushes blood out through the aortic valve. That's when blood is forced through the narrowed opening at high speed, creating a turbulent jet. During diastole the aortic valve is supposed to be closed, so a stenotic valve makes no flow then. Ask what's flowing, and through what, at each moment, and you can predict the timing."},
{q:"Is turbulence just a noise, or does it matter for the artery wall?",
 a:"It matters. The cells lining blood vessels, the endothelium, sense the drag of flowing blood. Steady laminar flow tends to keep them healthy and calm, while disturbed, swirling flow tends to push them toward inflammation. Plaques tend to form at branch points and curves where flow is disturbed. Structure begets function, and here the shape of the flow shapes the health of the wall."},

{h:"MCAT level"},
{mcat:{passage:"In a lab model, a pump pushes fluid through a tube at a constant volume per second. A clamp narrows one segment of the tube. A microphone downstream records sound. As the clamp is tightened from wide open to a partial narrowing, the sound gets louder. When the clamp nearly closes the tube, the flow rate falls sharply and the sound becomes faint. In a second set of trials, the fluid is replaced with a more viscous fluid at the same flow rate, and sound is quieter at every clamp setting. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does the sound get louder as the clamp is tightened partway?",
  choices:["A. Fluid speeds up in the narrowed segment and becomes turbulent","B. Pressure rises in the narrowed segment","C. The fluid becomes more viscous","D. The tube wall gets thicker"],
  a:"A. Same flow through a smaller opening means faster fluid, a higher Reynolds number and turbulence. B is backward: by Bernoulli's principle, pressure falls where fluid speeds up."},
 {q:"Why is the sound faint when the clamp nearly closes the tube?",
  choices:["A. The fluid becomes laminar because it is moving so fast","B. Very little fluid flows, so there is little turbulence","C. Sound can't pass through a clamp","D. Pressure upstream falls to zero"],
  a:"B. The passage says flow falls sharply. Turbulence needs flowing fluid. A is wrong because faster flow favors turbulence, not laminar flow. C is a distractor that sounds physical but isn't the reason."},
 {q:"Why is the viscous fluid quieter at every clamp setting?",
  choices:["A. Viscous fluid flows more slowly at the same flow rate","B. Higher viscosity lowers the Reynolds number, so flow stays more laminar","C. Viscous fluid absorbs all sound","D. Higher viscosity raises the pressure in the tube"],
  a:"B. Viscosity is in the bottom of the Reynolds number, so raising it favors smooth flow. A is wrong because at the same flow rate through the same opening the speed is the same. D is the trap: pushing a thicker fluid at the same flow does take more pressure, which is true, but it doesn't explain why the sound is quieter."},
 {q:"Discrete question. Blood flows at 20 centimeters per second in a vessel. Plaque narrows a segment so its diameter is one half of normal. Assuming the same flow, how fast does blood move in the narrowed segment?",
  choices:[],
  a:"80 centimeters per second. Halving the diameter halves the radius, and area depends on radius squared, so the area falls to one quarter. By continuity, area times velocity stays constant, so velocity rises four times: 20 times 4 is 80."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why a stethoscope can hear a narrowed artery.",
 a:"In a healthy artery, blood flows in smooth layers, and smooth flow makes almost no sound. When plaque narrows the artery, the same amount of blood has to squeeze through a smaller opening, so it speeds up, like water from a hose with your thumb over the end. Fast flow through a narrow spot breaks into swirls, called turbulence, and those swirls shake the artery wall. A stethoscope picks up that vibration as a whooshing sound. The same idea explains the tapping sounds when someone takes your blood pressure with a cuff."},
{p:"<b>Notice what we did.</b> We asked what has to vibrate to make a sound, then followed the chain backward: vibration, turbulence, speed, narrowing. When you can't explain an observation, ask what physical cause it requires and work back one step at a time."}
]};
