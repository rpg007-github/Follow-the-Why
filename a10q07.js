window.LESSONS = window.LESSONS || {};
window.LESSONS.a10q07 = {
title: "How does a muscle contract?",
blocks: [
{p:"Pick up your coffee cup. In a fraction of a second, a signal left your brain, traveled down a nerve, and millions of protein motors in your arm pulled on each other. Not one of those proteins got shorter. So how does a muscle shorten when none of its parts do? And why does a muscle need ATP not only to pull, but to let go? Let's take the machine apart."},

{h:"Fundamentals"},
{q:"What is a muscle fiber made of, at the level that does the work?",
 a:"Each muscle cell is packed with long bundles called myofibrils. Each myofibril is a chain of repeating units called sarcomeres. Inside a sarcomere are two kinds of protein filaments: thin filaments made mostly of actin, and thick filaments made of myosin. The thin filaments are anchored at the ends of the sarcomere, at the Z discs. The thick filaments sit in the middle and overlap the thin ones."},
{q:"If no filament gets shorter, how does the sarcomere shorten?",
 a:"The filaments slide past each other. Myosin heads on the thick filament grab the actin, pull it toward the middle of the sarcomere, let go, and grab again further along. The Z discs are pulled closer together, so the sarcomere shortens. That's the sliding filament model. The thick filaments stay the same length, so the dark A band, which is the length of the thick filament, doesn't change. The light I band and the central H zone, where filaments don't overlap, get shorter."},
{q:"What does a myosin head need to do its job?",
 a:"ATP. Here's the cycle. ATP binds the myosin head and makes it let go of actin. Myosin splits ATP into ADP and phosphate, which cocks the head into a high energy, ready position. The cocked head binds actin. Releasing the phosphate triggers the power stroke, where the head swings and pulls the actin. ADP comes off, and the head stays stuck to actin until a new ATP binds. The common wrong answer is that ATP powers the power stroke directly. The energy from splitting ATP is stored in the cocked head, and the release of phosphate sets it off. ATP binding itself is what makes myosin let go."},
{q:"If myosin heads are always ready to pull, why isn't your muscle always contracting?",
 a:"Because the binding sites on actin are covered. A long protein called tropomyosin lies along the actin filament and blocks the sites myosin needs. Tropomyosin is held in place by another protein, troponin. When calcium binds troponin, troponin shifts, tropomyosin rolls out of the way, and myosin can grab actin. So calcium is the switch, and ATP is the fuel."},
{q:"How does the muscle make a stronger contraction if each fiber either fires or doesn't?",
 a:"Two ways. The nervous system recruits more motor units, a motor unit being one motor neuron and all the fibers it controls. And it fires them faster, so twitches add up before the fiber relaxes, which is called summation. At high enough rates, the twitches fuse into a smooth, sustained contraction called tetanus, which here means a normal strong contraction, not the disease."},
{p:"So we have a motor, a fuel and a switch. Now how does a nerve signal flip the switch?"},

{h:"Connecting the courses"},
{q:"What happens at the junction between the nerve and the muscle?",
 a:"The nerve ending releases acetylcholine. Acetylcholine binds receptors on the muscle membrane that are ion channels, nicotinic receptors. They open and let sodium rush in, which depolarizes the muscle membrane and starts an action potential in the muscle fiber. An enzyme, acetylcholinesterase, quickly breaks down the acetylcholine so the signal is brief. This is the same action potential logic you learned for neurons in Biology II."},
{q:"How does an action potential on the surface reach deep inside the fiber, and how does it release calcium?",
 a:"The membrane dives into the fiber in tubes called T tubules, carrying the action potential inside. In skeletal muscle, voltage sensors in the T tubule, called dihydropyridine receptors, are physically linked to calcium release channels, the ryanodine receptors, in the sarcoplasmic reticulum, a specialized calcium store. The voltage change tugs the link, the channel opens, and calcium floods into the cytoplasm. Structure begets function: the T tubule sits right against the store, so the signal reaches every sarcomere almost at once."},
{q:"How does the muscle relax? Is that passive?",
 a:"No. Relaxation costs ATP too. Pumps in the sarcoplasmic reticulum membrane, called SERCA, use ATP to pump calcium back into the store against its gradient. As calcium falls, it leaves troponin, tropomyosin covers the sites again, and myosin can't rebind. That's not downhill for calcium, so ATP pays for it."},
{q:"Where did you learn about the free energy needed for the cocked myosin head? Name the prerequisite.",
 a:"General Chemistry II and Biology I: ATP hydrolysis has a large negative ΔG, and cells couple that downhill reaction to work. Myosin is the example of coupling chemistry to motion. The cell keeps ATP far from equilibrium with ADP and phosphate, which is why hydrolysis releases so much usable energy in a living cell."},

{q:"Where does a working muscle get ATP fast enough?",
 a:"It stores only a few seconds' worth. Creatine phosphate hands its phosphate to ADP to remake ATP almost instantly. Glycolysis makes ATP quickly without oxygen but in small amounts. Mitochondria make the most ATP per glucose and from fat, but they need oxygen and are slower to ramp up. Sprinting leans on the first two. Endurance leans on the third."},

{h:"Predicting new cases"},
{q:"In myasthenia gravis, the immune system makes antibodies that attack the acetylcholine receptors at the junction. Predict the symptom and why it gets worse with repeated use.",
 a:"With fewer receptors, each nerve signal produces a smaller response in the muscle. Muscles become weak, especially with repeated use, because the amount of acetylcholine released tends to fall with repeated firing, and with fewer receptors there's less margin. Eye and eyelid muscles are often affected first. Drugs that block acetylcholinesterase help, because acetylcholine lasts longer and has more chances to bind the remaining receptors."},
{q:"Botulinum toxin blocks the release of acetylcholine from the nerve ending. Predict the effect on muscle.",
 a:"No acetylcholine, no muscle action potential, no calcium release, no contraction. The muscle is paralyzed and limp. In botulism, that can stop breathing muscles. In tiny, controlled doses, the same toxin is used medically to relax overactive muscles. Same mechanism, very different dose."},
{q:"Malignant hyperthermia is an inherited condition, often involving a mutant ryanodine receptor, triggered by certain anesthetic drugs. Predict what happens.",
 a:"The release channel opens too much and calcium pours into the cytoplasm. Muscles contract hard, and SERCA pumps run flat out trying to put calcium back, burning huge amounts of ATP. All that metabolism makes heat, CO2 and acid, so body temperature climbs fast. It's treated with dantrolene, a drug that reduces calcium release from the store. This is a case where you can predict a whole emergency from one leaky channel."},
{q:"Is this true everywhere? How does smooth muscle in your blood vessels differ?",
 a:"Smooth muscle also uses actin, myosin, ATP and calcium, but the switch is different. It has no troponin. Calcium binds a protein called calmodulin, which activates an enzyme, myosin light chain kinase. That enzyme adds a phosphate to myosin, which turns it on. Smooth muscle has no sarcomeres, so it doesn't look striped. Heart muscle has sarcomeres like skeletal muscle, but calcium entering from outside the cell triggers the bigger release from the store, which is called calcium induced calcium release."},

{h:"MCAT level"},
{mcat:{passage:"Skinned muscle fibers have their outer membranes removed so the solution bathing them reaches the filaments directly. Fibers are placed in four solutions. Solution 1 contains ATP and low calcium: the fibers stay relaxed. Solution 2 contains ATP and high calcium: the fibers contract. Solution 3 contains no ATP and low calcium: the fibers become stiff and cannot be stretched easily. Solution 4 contains no ATP and high calcium: the fibers also become stiff. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why do fibers in Solution 3 become stiff even though calcium is low?",
  choices:["A. Without ATP, myosin heads stay locked to actin","B. Low calcium causes contraction","C. Tropomyosin is destroyed without ATP","D. Actin filaments shorten without ATP"],
  a:"A. ATP binding is what releases myosin from actin, so without ATP the heads end up locked onto actin in what's called the rigor state, and nothing can pry them off. B is backwards. C is invented. D contradicts the sliding filament model."},
 {q:"Why do fibers in Solution 1 stay relaxed?",
  choices:["A. ATP blocks myosin","B. Without calcium, tropomyosin covers the myosin binding sites on actin","C. ATP lowers calcium","D. The fibers have no myosin"],
  a:"B. Calcium is the switch. With ATP present, myosin is free and ready, but it can't bind because the sites are blocked. A misreads ATP's role: it frees myosin rather than blocking it."},
 {q:"A student compares Solutions 2 and 4. Which statement best explains why Solution 2 contracts while Solution 4 only stiffens?",
  choices:["A. Both solutions have high calcium","B. Contraction requires repeated cycles of binding, pulling and release, and release requires ATP","C. ATP is required for calcium to bind troponin","D. Solution 4 has no actin"],
  a:"B. Without ATP, heads bind and stay bound, so there's no cycling and no shortening, only stiffness. A is the trap: it's true, but it's the thing they share, so it can't explain the difference. C is false: calcium binds troponin without ATP."},
 {q:"Discrete question. A sarcomere shortens during contraction. Which bands or zones change length, and which stay the same?",
  choices:[],
  a:"The A band stays the same, because it is the length of the thick filaments, which don't shorten. The I band shortens, because it's the region of thin filament without overlap, and overlap increases. The H zone shortens for the same reason, from the middle. The distance between Z discs, the sarcomere length, shortens. The common error is saying the A band shortens, which would require myosin to shrink."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how a muscle contracts.",
 a:"A nerve tells the muscle to contract by releasing a chemical that starts an electrical signal in the muscle cell. That signal releases calcium from a storage compartment inside the cell. Calcium uncovers grab sites on thin protein strands, and tiny motor heads on thick strands grab them, pull, let go and grab again. The strands slide past each other, so the muscle shortens without any protein getting shorter. ATP powers the pulling, the letting go, and the pumping of calcium back so the muscle can relax."},
{p:"<b>Notice what we did.</b> We separated the motor, the fuel and the switch. Once you know which part does which job, every disease and drug becomes a question of which part it breaks."}
]};
