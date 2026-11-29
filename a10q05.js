window.LESSONS = window.LESSONS || {};
window.LESSONS.a10q05 = {
title: "Why does oxygen load in the lungs and unload in muscle?",
blocks: [
{p:"Hemoglobin has a strange job description. In the lungs it has to grab oxygen tightly. A few seconds later, in a working muscle, it has to let go. If it binds too tightly, the muscle starves. If it binds too loosely, it never picks up enough in the lungs. So how can one protein both hold on and let go? The answer is one of the best examples of structure begets function in your whole body."},

{h:"Fundamentals"},
{q:"What is hemoglobin, and where does oxygen actually sit?",
 a:"Hemoglobin is a protein inside red blood cells made of four chains, two alpha and two beta. Each chain holds a heme group, a ring with an iron atom in the middle, and the oxygen binds to that iron. So one hemoglobin can carry up to four oxygen molecules. The iron stays in the ferrous, plus two, state when it carries oxygen. It isn't being oxidized like rust. It's binding oxygen and releasing it again."},
{q:"Why does oxygen move from the lung air into blood in the first place?",
 a:"Diffusion down a partial pressure difference. Air in the alveoli has a higher partial pressure of oxygen, around 100 mmHg, than blood arriving from the body, around 40 mmHg at rest. Oxygen moves from high to low. In the tissues the gradient runs the other way: active muscle has low oxygen because it's using it, so oxygen moves out of the blood. Diffusion sets the direction. Hemoglobin decides how much can be carried."},
{q:"If you plot how saturated hemoglobin is against oxygen pressure, what shape do you get, and why does the shape matter?",
 a:"An S shape, called sigmoid. At lung pressures the curve is flat near the top, so hemoglobin stays nearly full even if lung oxygen drops a bit. In the range of tissue pressures, the curve is steep, so a small drop in oxygen releases a lot of it. That shape is exactly what you need: safe loading in the lungs and big unloading in the tissues."},
{q:"What causes the S shape?",
 a:"Cooperativity. When one oxygen binds, the hemoglobin shifts shape and the remaining sites bind oxygen more easily. Losing one makes the others let go more easily. It's like a group of friends holding a heavy table: once one person lets go, the rest find it harder to hold on. Where the analogy stops working: the friends don't change shape, but hemoglobin literally switches between two arrangements, a tense, low affinity form and a relaxed, high affinity form."},
{q:"Why carry hemoglobin inside red blood cells instead of dissolved in plasma?",
 a:"Packaging it keeps a huge amount of protein from pulling water into the blood by osmosis and from being filtered and lost through the kidney. It also lets the cell control the local chemistry, like 2,3 BPG and pH, and holds the enzyme carbonic anhydrase right next to hemoglobin. Free hemoglobin in plasma, for example after red blood cells break apart, can be filtered and damage the kidney."},
{p:"Okay, so the shape of the curve explains a lot. But here's the clever part. Hemoglobin also reads the chemistry of the tissue it's passing through."},

{h:"Connecting the courses"},
{q:"Working muscle makes carbon dioxide, acid and heat. What do those do to hemoglobin?",
 a:"They lower its affinity for oxygen, so it lets go more easily. The curve shifts to the right. This is the Bohr effect for acid and carbon dioxide. Protons bind to certain amino acids on hemoglobin and stabilize the low affinity form. Carbon dioxide also binds directly to the amino ends of the chains and does the same. So the tissues working hardest, making the most acid and CO2, automatically get the most oxygen."},
{q:"Where did you learn why acid would change how a protein binds? Name the prerequisite.",
 a:"Biology I, protein structure, and General Chemistry II, acids and bases. Amino acid side chains like histidine can gain or lose a proton depending on pH. Adding a positive charge changes which salt bridges and non covalent interactions can form, and that changes the protein's shape. Structure begets function, so a different shape means a different affinity."},
{q:"Red blood cells make a molecule called 2,3 BPG. What does it do, and when does the body make more?",
 a:"2,3 BPG binds in a pocket between the beta chains of deoxygenated hemoglobin and stabilizes the low affinity form, so it shifts the curve right and helps unloading. Red blood cells make more of it when oxygen is chronically scarce, such as living at high altitude or in chronic anemia. It's a slow adjustment, over hours to days, compared with the Bohr effect, which happens in seconds."},
{q:"Myoglobin, the oxygen storage protein in muscle, has one chain and a hyperbolic curve, not an S. Why would muscle want that?",
 a:"Myoglobin has a high affinity for oxygen and no cooperativity, so it stays loaded until oxygen inside the muscle cell gets very low. At tissue pressures, hemoglobin is letting go and myoglobin is still grabbing, so oxygen passes from blood into muscle. Then myoglobin releases its oxygen only during hard work. One protein is a delivery truck, the other is a storage shelf. A single chain can't cooperate with itself, which is why it can't make an S shape."},

{q:"Why does oxygen bound to hemoglobin not count as oxygen pressure in blood?",
 a:"Partial pressure measures only the oxygen dissolved in the plasma, the molecules free to diffuse. Oxygen bound to hemoglobin is held off to the side. That's the trick: hemoglobin soaks up oxygen without raising the dissolved pressure much, so the gradient from the alveoli into the blood stays steep and loading keeps going. It's a sponge that keeps the diffusion running downhill."},

{h:"Predicting new cases"},
{q:"Fetal hemoglobin has gamma chains instead of beta chains and binds 2,3 BPG less well. Predict its affinity, and explain why a fetus needs that.",
 a:"Less 2,3 BPG binding means less stabilization of the low affinity form, so fetal hemoglobin has higher affinity and a left shifted curve. The fetus gets oxygen from the mother's blood across the placenta, not from air. To pull oxygen away from maternal hemoglobin, the fetal protein has to want it more. At the same oxygen pressure, oxygen ends up on whichever hemoglobin holds it more tightly."},
{q:"Carbon monoxide binds the same iron site far more tightly than oxygen, roughly 200 times more. Why is it worse than just losing those sites?",
 a:"Two harms. First, sites occupied by carbon monoxide can't carry oxygen. Second, when carbon monoxide occupies one site, the rest of the hemoglobin shifts toward the high affinity form, which shifts the curve left. The remaining oxygen is held more tightly and isn't released in the tissues. So delivery fails even beyond the lost capacity. That's why carbon monoxide poisoning is so dangerous, and why it's treated with high concentrations of oxygen."},
{q:"A person climbs to a high mountain. Over a few days, what changes help their tissues get oxygen?",
 a:"Right away, they breathe faster because of the low oxygen. Over hours to days, red blood cells make more 2,3 BPG, shifting the curve right to help unloading. Over days to weeks, the kidney releases more erythropoietin, which drives the bone marrow to make more red blood cells. Each fix works on a different timescale."},
{q:"In sickle cell disease, one amino acid in the beta chain is changed from glutamate to valine. Why does that cause trouble mainly when hemoglobin is unloaded?",
 a:"The new valine is nonpolar, and in the deoxygenated shape it creates a sticky spot that fits into a pocket on another hemoglobin. Deoxygenated sickle hemoglobin molecules stack into long fibers, which distort the red blood cell into a sickle shape. The cells block small vessels and break apart early. Low oxygen, dehydration and acid all favor the deoxygenated form, which is why they can trigger painful crises. One amino acid, one new non covalent interaction, a whole disease."},

{h:"MCAT level"},
{mcat:{passage:"Oxygen saturation curves are measured for normal adult hemoglobin under two conditions: pH 7.4 and pH 7.2. At an oxygen pressure of 100 mmHg, saturation is nearly the same in both. At 40 mmHg, saturation is noticeably lower at pH 7.2. A third sample is fetal hemoglobin at pH 7.4, which shows higher saturation than adult hemoglobin at 40 mmHg. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What explains the lower saturation at pH 7.2 at 40 mmHg?",
  choices:["A. Protons stabilize the low affinity form of hemoglobin","B. Low pH oxidizes the iron","C. Low pH increases the number of heme groups","D. Low pH removes 2,3 BPG"],
  a:"A. This is the Bohr effect. B is tempting because iron chemistry sounds relevant, but the iron isn't oxidized in normal oxygen binding, and oxidized iron can't bind oxygen at all. C and D are invented."},
 {q:"Why do the curves nearly match at 100 mmHg?",
  choices:["A. pH has no effect on hemoglobin","B. At high oxygen pressure, both curves are on their flat top","C. Fetal hemoglobin is present","D. Carbon dioxide is absent"],
  a:"B. On the plateau, hemoglobin is nearly full regardless of a moderate shift. That's why loading in the lungs is protected even when blood is a bit acidic. A contradicts the 40 mmHg result."},
 {q:"Which statement best explains why fetal hemoglobin shows higher saturation at 40 mmHg?",
  choices:["A. Fetal hemoglobin has four chains","B. Fetal hemoglobin binds 2,3 BPG less well, so it holds oxygen more tightly","C. Fetal blood has more red blood cells","D. The fetus lives in a low oxygen environment"],
  a:"B. Weaker 2,3 BPG binding gives higher affinity. A is the trap: it's true, but adult hemoglobin also has four chains, so it doesn't explain the difference. C is about the number of cells, not saturation of each hemoglobin. D is true but describes why the property is useful, not what causes it."},
 {q:"Discrete question. Blood leaving the lungs is about 98 percent saturated, and blood returning from resting tissue is about 75 percent saturated. Roughly what fraction of the carried oxygen was delivered?",
  choices:[],
  a:"The drop is 98 minus 75, which is 23 percentage points. Divided by 98, that's about 0.23, so roughly a quarter. At rest, most of the oxygen stays on hemoglobin as a reserve. During exercise, the right shift and lower tissue oxygen let much more be released."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why oxygen loads in the lungs and unloads in muscle.",
 a:"Hemoglobin has four oxygen spots that work as a team: when one fills, the others fill more easily, and when one empties, the others empty more easily. In the lungs, where oxygen is plentiful, all four fill up. In a working muscle, oxygen is low, so the team starts letting go. On top of that, the acid, carbon dioxide and heat from working muscle loosen hemoglobin's grip even more. So hemoglobin automatically drops off the most oxygen where it's needed most."},
{p:"<b>Notice what we did.</b> We asked how one protein could do two opposite things. The answer was that its shape changes, and anything that changes the shape changes the job."}
]};
