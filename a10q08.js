window.LESSONS = window.LESSONS || {};
window.LESSONS.a10q08 = {
title: "Why does a body stiffen after death?",
blocks: [
{p:"Every crime show has the scene: the detective touches a stiff arm and estimates the time of death. Rigor mortis, the stiffness of death. But think about how strange that is. A living muscle at rest is soft. When you die, your nerves stop sending signals, so you'd expect muscles to go limp. Instead, they lock. And then, a day or two later, they go soft again. Why would a muscle that has stopped working get stiffer? Let's reason it out from what you already know about muscle."},

{h:"Fundamentals"},
{q:"Remind yourself: in a living muscle, what does ATP do to a myosin head attached to actin?",
 a:"It makes it let go. ATP binding to myosin releases the head from actin. Then myosin splits the ATP, cocks the head, binds actin again, and pulls. So ATP isn't only fuel for pulling. It's the release button. Without ATP, a myosin head that has bound actin stays bound."},
{q:"After death, what happens to the ATP supply in muscle?",
 a:"It runs down. Breathing and circulation stop, so no oxygen reaches the muscle and the mitochondria can't make ATP. The cell can make a little ATP for a while by breaking down stored glycogen through glycolysis, and from a backup store, creatine phosphate. But those run out, and ATP falls toward zero over several hours."},
{q:"So what happens to the myosin heads as ATP disappears?",
 a:"They bind actin and can't let go. With no ATP to release them, more and more heads lock onto actin in what's called the rigor state. Thousands of locked links per filament make the muscle stiff and resistant to stretch. That's rigor mortis. The common wrong answer is that the muscle is actively contracting. It isn't pulling in cycles. It's stuck, the way Velcro would stick if you couldn't peel it."},
{q:"If calcium is the switch that lets myosin bind actin, where is the calcium coming from in a dead muscle?",
 a:"From leaks. In life, SERCA pumps spend ATP to keep calcium locked away in the sarcoplasmic reticulum. As ATP falls, the pumps stop, and calcium leaks out into the cytoplasm. Membranes also start to break down. Calcium uncovers the binding sites, myosin grabs actin, and with no ATP it can't release. So two failures team up: the switch gets stuck on, and the release button is gone."},
{q:"Does rigor start in every muscle at once?",
 a:"No. It is usually noticed first in small muscles like those of the face and jaw and later in larger muscles of the limbs. The exact reasons for that order are debated. Some of it may be that small muscles are easier to notice stiffening, and some may reflect differences in fiber type and energy stores. This is a good example of an observation that is well described but not fully explained."},
{p:"Okay, so rigor is a perfect test of the cross bridge cycle. Take away ATP and you see exactly which step needs it."},

{h:"Connecting the courses"},
{q:"Where did you learn that keeping calcium low costs energy? Name the prerequisite and the principle.",
 a:"Biology I membranes and General Chemistry II free energy. Calcium in the cytoplasm is kept thousands of times lower than inside the store or outside the cell. Moving calcium against that gradient is uphill, so it needs ATP. When ATP stops, every gradient in the cell slowly runs downhill to equilibrium. Death, at the cell level, is gradients running down."},
{q:"Why does muscle become more acidic after death, and why does that matter for meat?",
 a:"Without oxygen, glycolysis continues for a while and turns glucose from glycogen into lactate, with protons building up. The muscle pH falls. In meat science this drop matters a lot, because pH affects how meat holds water, its color and its tenderness. Animals stressed or exhausted before slaughter have used up their glycogen, so the pH drops less, and the meat quality is different. It's the same biochemistry you learned for a sprinting muscle, just continuing after death."},
{q:"Why does rigor eventually go away?",
 a:"The proteins themselves start to break down. Enzymes inside the cell, including calcium activated proteases called calpains, cut the structural proteins that hold the sarcomere together. The links between myosin and actin don't release. The structure around them falls apart, so the muscle softens. That's also why meat is often aged for some days: protein breakdown makes it more tender."},
{q:"Rigor timing is used to estimate time of death, but only roughly. What changes the timing, and why?",
 a:"Temperature, mostly. Enzymes and metabolism run faster when warm, so in a hot environment ATP runs out faster, rigor sets in sooner, and breakdown also happens sooner. Cold slows everything. Muscle mass, physical activity just before death and illness also matter, because they change how much glycogen and ATP were left. So the timing is a range, not a clock. Forensic experts combine it with other evidence, and the rule of thumb is that rigor sets in over hours and fades over about one to a few days."},

{q:"Living muscle at rest also has calcium kept low and ATP high. What does that tell you about resting muscle?",
 a:"That rest isn't free. A relaxed muscle is spending ATP to keep calcium pumped away and to keep the sodium and potassium gradients up. Relaxation is an active state. Rigor shows you what happens when that spending stops: the system slides downhill to the locked state."},

{h:"Predicting new cases"},
{q:"A person dies right after intense exercise. Predict whether rigor would begin sooner or later than in someone who died at rest, and explain.",
 a:"Sooner. Exercise has already used up glycogen and ATP reserves in the muscles, so there's less backup to keep ATP going after death. ATP hits zero sooner, so the heads lock sooner. Same logic as the meat science example."},
{q:"McArdle disease is an inherited deficiency of muscle glycogen phosphorylase, the enzyme that breaks down glycogen. During intense exercise, affected people can develop painful muscle contractures. Explain with what you know from rigor.",
 a:"Without glycogen phosphorylase, muscle can't quickly release glucose from its glycogen stores during hard exercise. ATP supply falls behind ATP demand. Low ATP means myosin heads can't release well and calcium isn't pumped back efficiently, so the muscle stays tight and painful. It's a living, partial version of the rigor problem. Many people with this condition notice that after a few minutes of exercise they can continue more easily, as blood borne fuels start reaching the muscle."},
{q:"Would a plant stiffen after death the same way?",
 a:"No, because plants don't hold their shape with actin and myosin. A living plant stays firm from turgor: water pressure pushing outward against the cell wall, like a firm water balloon in a box. When a plant dies or dries out, membranes stop holding solutes, water leaves, and the plant goes limp. So animals stiffen after death and plants wilt. Both are what happens when ATP driven gradients stop, but they show it in opposite ways because the structures are different."},
{q:"Does rigor affect the heart?",
 a:"Yes. Heart muscle uses the same actin and myosin cycle, so it also enters a rigor state when ATP runs out. In surgery, when blood flow to the heart is stopped, protecting the heart's ATP supply is a major concern, which is one reason cooling and special solutions are used. The principle is the same: no ATP, no release."},

{h:"MCAT level"},
{mcat:{passage:"Muscle samples are taken immediately after death from two groups of animals and kept at either 37 degrees C or 10 degrees C. ATP concentration and muscle stiffness are measured over time. At 37 degrees C, ATP falls and stiffness rises earlier than at 10 degrees C. A third group of animals had been exercised to exhaustion before death and was kept at 37 degrees C. That group reached maximum stiffness earliest and showed a smaller drop in muscle pH. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does stiffness rise earlier at 37 degrees C than at 10 degrees C?",
  choices:["A. Warmer temperatures speed ATP consumption, so ATP runs out sooner","B. Warmth makes myosin bind actin less tightly","C. Cold increases ATP production after death","D. Warm muscles contain more calcium"],
  a:"A. Enzyme reactions, including ATP use, run faster when warm. B is backwards relative to the results. C is tempting, but cold slows ATP use more than it helps ATP production, and there is no oxygen for mitochondria either way."},
 {q:"Why did the exhausted group show a smaller drop in pH?",
  choices:["A. They had less glycogen left to turn into lactate","B. They had more oxygen in their muscles","C. Exercise destroys lactate dehydrogenase","D. Exhausted muscle has more bicarbonate"],
  a:"A. The pH drop after death comes from glycolysis converting glycogen to lactate. With glycogen already used, less lactate can form. B doesn't fit, since oxygen delivery stops at death in every group."},
 {q:"Which statement best explains why stiffness rises as ATP falls?",
  choices:["A. Myosin heads split ATP to make the power stroke","B. Without ATP, myosin heads can't be released from actin","C. Calcium is required for contraction","D. Actin filaments are anchored to Z discs"],
  a:"B. ATP binding is the release step, so its loss locks the cross bridges. A is the trap: it's true that myosin uses energy from ATP hydrolysis, but that describes pulling, not why the muscle locks. C is true but doesn't explain the link to ATP. D is true but irrelevant."},
 {q:"Discrete question. Put these events in order after death: ATP falls, myosin heads lock onto actin, oxygen delivery stops, calcium leaks from the store, proteases break down structural proteins.",
  choices:[],
  a:"Oxygen delivery stops first. Then ATP falls, as the backup sources run out. As ATP falls, calcium pumps fail and calcium leaks into the cytoplasm, and heads bind actin and lock because nothing releases them. These two happen together. Last, proteases break down the structure, which is why rigor fades. The common error is putting the protein breakdown first, but breakdown is what ends rigor, not what starts it."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why a body stiffens after death.",
 a:"Muscles move because tiny protein motors grab filaments, pull and let go over and over. The letting go step needs ATP, the cell's energy molecule. After death, no oxygen reaches the muscles, so ATP runs out within hours. Calcium leaks out of its storage, the motors grab on, and without ATP they can't let go, so the muscle locks stiff. A day or two later the proteins start to break down and the stiffness fades."},
{p:"<b>Notice what we did.</b> We used death as an experiment. Taking one ingredient away, ATP, showed us exactly which step depends on it, which is the same logic researchers use when they remove ATP from muscle fibers to study the cross bridge cycle."}
]};
