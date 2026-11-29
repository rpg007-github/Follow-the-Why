window.LESSONS = window.LESSONS || {};
window.LESSONS.a9q16 = {
title: "Why are some genetic diseases more common in men?",
blocks: [
{p:"Hemophilia, Duchenne muscular dystrophy, red green color blindness. All of them show up far more often in boys and men than in girls and women. Is something about being male making these diseases worse? Not exactly. The answer is a matter of counting: how many copies of a gene does each person have? Once you count copies, the pattern almost explains itself. Let's reason it out."},

{h:"Fundamentals"},
{q:"Remind yourself from Biology I: what sex chromosomes do most males and most females have?",
 a:"Most females have two X chromosomes. Most males have one X and one Y. The X is a large chromosome carrying hundreds of genes, many of them having nothing to do with sex. The Y is small and carries relatively few genes, including the one that starts male development."},
{q:"So the real question is: how many copies of an X chromosome gene does a male have?",
 a:"One. There's no matching gene on the Y for most X genes. Having just one copy of a gene is called being hemizygous. If that one copy is broken, there's no backup. A female with one broken copy usually has a working copy on her other X."},
{q:"Recessive means one working copy is enough. How does that explain why recessive X linked diseases hit males more?",
 a:"A female needs two broken copies, one on each X, to have the disease, which is uncommon. A male needs only one, because his single X is all he's got. So for a recessive allele on the X, males show the disease far more often. It's not that being male makes the gene worse. It's that males have no spare."},
{q:"Where did a man get his X chromosome from?",
 a:"From his mother, always. His father gave him the Y. So an X linked disease in a boy almost always traces to his mother, who is often a healthy carrier, or to a new mutation. The common wrong answer is to blame the father. A father passes his X to all his daughters and to none of his sons."},
{q:"An affected man has children with a woman who is not a carrier. Predict the outcomes for sons and daughters.",
 a:"All his sons are unaffected, because they get his Y, not his X. All his daughters are carriers, because every daughter gets his one X, which carries the allele. So the disease skips a generation in appearance: it can show up again in his daughters' sons. That zigzag pattern is the classic sign of X linked recessive inheritance in a family tree."},

{h:"Connecting the courses"},
{q:"Hemophilia A comes from a broken gene for clotting factor VIII on the X. Why does losing one protein make bleeding so hard to stop?",
 a:"Clotting is a cascade, a chain where each activated enzyme activates the next, multiplying the signal at each step. Factor VIII helps another factor activate the next step quickly. Without it, the cascade can't build up enough thrombin, the enzyme that turns fibrinogen into the fibrin mesh of a clot. So small injuries and even joint bleeds become serious. Treatment replaces the missing factor or uses other ways to restore clotting."},
{q:"Duchenne muscular dystrophy comes from a broken dystrophin gene on the X. What does dystrophin do?",
 a:"Dystrophin links the actin cytoskeleton inside a muscle fiber to a protein complex in the cell membrane that connects to the material outside the cell. It's a shock absorber. Muscle fibers are pulled hard every time they contract. Without dystrophin, the membrane tears, calcium leaks in, and the fibers are damaged and gradually replaced by fat and scar tissue. Structure begets function: a protein that holds the membrane together is needed most where the membrane takes the most stress."},
{q:"If females have two X chromosomes, do they make twice as much of every X protein as males?",
 a:"No. In each female cell, early in development, one X is shut down almost entirely. It condenses into a tight body called a Barr body. This is X inactivation, and it equalizes the dose between males and females. Which X is shut down is chosen randomly in each early cell, and all the descendants of that cell keep the same choice."},
{q:"So a female carrier has some cells using the normal X and some using the X with the broken allele. Why is she usually healthy?",
 a:"Because roughly half her cells make the normal protein, and for many proteins that's enough. For a clotting factor in the blood, the protein from the good cells circulates everywhere. But the random choice isn't always 50 to 50. If by chance most cells inactivate the normal X, a carrier can show symptoms. That's why some carriers of hemophilia have mild bleeding, and some carriers of Duchenne have muscle weakness or heart problems."},
{q:"Red green color blindness is very common in men. Where's the gene, and what goes wrong?",
 a:"The genes for the red and green light sensing proteins in cone cells, called opsins, sit side by side on the X. They're very similar in sequence, which makes it easy for them to swap or lose pieces during meiosis. A male with an altered copy has trouble telling those colors apart. It's a mild, harmless condition, but it's a clean example of why one X makes a difference."},

{h:"Predicting new cases"},
{q:"A woman's brother has hemophilia A, and her parents are unaffected. What is the chance she is a carrier?",
 a:"One half. Her brother got his affected X from their mother, so the mother is a carrier, assuming it's not a new mutation. The woman got one of her mother's two X chromosomes at random, so she has a one half chance of having the affected one. If she is a carrier, each son has a one half chance of being affected."},
{q:"A woman with Turner syndrome has only one X chromosome and no second sex chromosome. Would she be at higher risk for X linked recessive diseases?",
 a:"Yes, much like a male, because she has only one copy of each X gene and no backup. Good test of the logic: it was never about being male. It was about having one copy."},
{q:"Some X linked conditions are dominant. Would they also be more common in men?",
 a:"No. For an X linked dominant condition, one copy is enough in either sex. Females have two X chromosomes, so they have two chances to inherit it, and these conditions tend to be seen in more females than males. An affected father passes it to all his daughters and none of his sons. Being more common in males is a feature of X linked recessive conditions specifically."},
{q:"G6PD deficiency is an X linked condition where red blood cells are short on an enzyme that makes NADPH. Why do these cells break down when the person eats fava beans or takes certain drugs?",
 a:"NADPH supplies electrons that keep glutathione in its reduced form, and reduced glutathione protects the cell from oxidative damage by handing electrons to reactive oxygen compounds. Red blood cells have no mitochondria and no other good source of NADPH, so they depend on this enzyme. Certain foods and drugs raise oxidative stress. Without enough NADPH, the cells can't defend themselves and burst. Follow the electrons: who is supposed to supply them to the defense system, and what happens when the supply runs short."},

{h:"MCAT level"},
{mcat:{passage:"A family tree shows a rare disease in three generations. In generation I, an affected man and an unaffected woman have two daughters and one son, all unaffected. In generation II, one of the daughters has children with an unaffected man; two of her four sons are affected, and none of her three daughters are affected. No other family members are affected.",
 qs:[
 {q:"Which mode of inheritance best fits this family?",
  choices:["A. Autosomal dominant","B. Autosomal recessive","C. X linked recessive","D. X linked dominant"],
  a:"C. The disease passes from an affected man through his unaffected daughter to her sons, skipping the women. A is wrong because an unaffected daughter passed it on. D is wrong because an affected father would have given X linked dominant disease to all his daughters. B is possible in principle, but it would need the unaffected husband to be a carrier of a rare allele, which is far less likely, and it wouldn't explain why only sons are affected."},
 {q:"Why are none of the affected man's children affected?",
  choices:["A. The disease is not inherited","B. His sons get his Y and his daughters get one normal X from their mother","C. Males cannot pass on X chromosomes","D. The allele is dominant"],
  a:"B. His son received his Y, not his X, so the son is unaffected. His daughters received his affected X plus a normal X from their mother, so they are carriers but healthy. C is the trap: it sounds close and is half true, since males don't pass the X to sons, but they do pass it to every daughter, so it doesn't explain the daughters."},
 {q:"What is the chance that one of the generation II daughter's unaffected daughters is a carrier?",
  choices:["A. 0","B. One quarter","C. One half","D. 1"],
  a:"C. The generation II daughter is a carrier. Each of her daughters gets one of her two X chromosomes at random and a normal X from the father. So each daughter has a one half chance of being a carrier. Being unaffected doesn't change that, because carriers are usually unaffected. B is the answer for a random child of hers being a carrier daughter, a different question."},
 {q:"Discrete question. A carrier woman and an unaffected man plan to have a child. What is the probability the child is an affected son?",
  choices:[],
  a:"One quarter. The chance of a son is one half, and the chance he gets the mother's affected X is one half, so one half times one half is one quarter. Among sons only, the chance of being affected is one half. Watch which question is being asked."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why some genetic diseases are more common in men.",
 a:"Women usually have two X chromosomes and men have one X and one Y. The Y doesn't carry backups for most genes on the X, so a man has only one copy of those genes. If that copy is broken, he has nothing to fall back on, while a woman with one broken copy usually has a working one on her other X. That's why diseases like hemophilia and Duchenne muscular dystrophy show up mostly in males. A man always gets his X from his mother, so these diseases often pass through healthy carrier mothers to their sons."},
{p:"<b>Notice what we did.</b> We didn't ask what's special about men. We counted copies of the gene. Whenever a pattern of inheritance looks strange, count the copies and ask where each one came from."}
]};
