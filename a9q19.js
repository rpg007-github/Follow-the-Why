window.LESSONS = window.LESSONS || {};
window.LESSONS.a9q19 = {
title: "How do vaccines train the immune system?",
blocks: [
{p:"The first time you catch measles, you can get very sick. If you survive it, you almost never get measles again, even when it's going around. Something in your body remembered. A vaccine is a way of creating that memory without having to survive the disease first. But what exactly is being remembered, by which cells, and how does a shot in the arm teach it? Let's reason it out."},

{h:"Fundamentals"},
{q:"Why does a first infection make you sick for days before you get better?",
 a:"Because the specific part of your immune system, the part that targets one particular germ, starts with only a few cells that happen to recognize that germ. Those cells have to find the invader, get activated, and multiply into a large army. That takes about a week or more. Meanwhile, the germ is multiplying too. You feel sick during the race."},
{q:"So why is the second encounter so different?",
 a:"After the first infection, some of the expanded cells stay behind as memory cells. There are many more of them than before, and they respond faster and more strongly. The second time, the response can stop the germ before it causes noticeable illness. That's immunological memory, and it's exactly what a vaccine is trying to create."},
{q:"What does a vaccine contain?",
 a:"Something that looks like the germ to the immune system without causing the disease. That might be a weakened live germ, a killed germ, a purified piece of the germ such as a surface protein, an inactivated toxin, or instructions for your cells to make one of the germ's proteins for a short time. The part the immune system recognizes is called the antigen."},
{q:"Which cells carry the memory?",
 a:"Mainly two kinds of lymphocytes. B cells, which can become plasma cells that make antibodies, and T cells. Helper T cells coordinate the response, and killer T cells, also called cytotoxic T cells, destroy infected cells. Both B and T cells form long lived memory cells. Long lived plasma cells also keep making antibodies for years in some cases."},
{q:"If memory cells already exist, why do some vaccines need boosters?",
 a:"A second dose restimulates the memory cells, expands them further and drives the antibodies to improve. Some responses also fade over time, so a later dose restores them. How many doses a vaccine needs depends on the vaccine and the germ, which is decided by studies, not by a general rule."},

{h:"Connecting the courses"},
{q:"A vaccine is injected into muscle. How does the immune system in your lymph nodes find out about it?",
 a:"Cells of the innate immune system, especially dendritic cells, pick up the antigen at the injection site. They break the protein into short peptides, put those peptides on their surface in molecules called MHC, and travel to the nearest lymph nodes. There they show the peptides to T cells. The lymph node is where the right T and B cells meet the antigen, which is why lymph nodes near the injection site can swell a little."},
{q:"Why do helper T cells see peptides on MHC, while B cells see the whole protein?",
 a:"They use different receptors. A T cell receptor recognizes a short peptide held in the groove of an MHC molecule, so the protein has to be cut up and presented first. A B cell receptor is a membrane bound antibody, and it recognizes the folded protein's surface directly. A B cell that binds the antigen takes it in, presents pieces on its own MHC, and gets help from a helper T cell that recognizes the same antigen. That help is what drives strong antibody production and memory. Structure begets function: different receptor shapes, different things recognized."},
{q:"What changes about the antibodies between the first and second encounter?",
 a:"In a first response, the earliest antibodies are mostly IgM, with lower affinity. With T cell help, B cells switch to making other classes, such as IgG, and in germinal centers their antibody genes mutate and the tightest binders are selected. So after a boost, you get more antibody, mostly IgG, made faster and binding tighter. The common wrong idea is that the body just makes more of the same antibody the second time."},
{q:"Why do many vaccines contain an adjuvant?",
 a:"A purified protein by itself often doesn't look dangerous to the innate immune system, so the response is weak. Adjuvants are ingredients that provide a danger signal and help activate the innate cells, which then do a better job of starting the specific response. Aluminum salts are a long used example. Live and whole killed vaccines carry many of their own danger signals, which is part of why they can work with fewer added ingredients."},
{q:"How do mRNA vaccines work, and where does the mRNA go?",
 a:"The vaccine delivers mRNA wrapped in tiny lipid particles. Cells near the injection site take up the particles and translate the mRNA into the germ's protein, such as the spike protein of the virus that causes COVID. The immune system then responds to that protein. Remind yourself of the central dogma: the mRNA stays in the cytoplasm, where ribosomes are, and is broken down within days. It doesn't enter the nucleus, and it isn't built to be copied into DNA."},

{h:"Predicting new cases"},
{q:"Tetanus causes disease through a toxin. Why does a vaccine made from inactivated toxin protect, even though it contains no bacteria?",
 a:"Because the toxin is what causes the harm. An inactivated toxin, called a toxoid, keeps its shape enough to raise antibodies that bind the real toxin and block it. If the bacteria later infect a wound, those antibodies neutralize the toxin before it reaches nerves. That's why tetanus boosters are recommended periodically: protection depends on keeping enough antibody around."},
{q:"Why do people need a new flu vaccine most years, while one course of measles vaccine usually protects for life?",
 a:"Influenza viruses keep changing their surface proteins through mutation, so antibodies against last year's version may not fit this year's. That's antigenic drift. Measles virus surface proteins change little in the parts antibodies target, so memory from the vaccine still fits. The immune memory isn't weaker for flu; the target keeps moving."},
{q:"Why are live weakened vaccines, like the measles vaccine, generally not given to people with severely weakened immune systems?",
 a:"A live weakened virus still replicates a little. A healthy immune system controls it easily. In someone whose immune system can't control it, the vaccine virus could spread and cause illness. This is why decisions about vaccines in such patients are made by their doctors, and why vaccinating the people around them matters."},
{q:"If a large fraction of a community is vaccinated, why are unvaccinated people in that community also protected?",
 a:"A germ spreads only if each infected person passes it to at least one new person on average. When enough people are immune, an infected person mostly meets people who can't catch it, so chains of transmission die out. That's community or herd immunity. The fraction needed depends on how contagious the germ is. For a very contagious virus like measles, the fraction needed is very high, which is why outbreaks occur when vaccination rates fall."},

{h:"MCAT level"},
{mcat:{passage:"Mice are given a protein vaccine on day 0 and a booster on day 28. Blood antibody against the protein is measured weekly. After the first dose, antibody appears after about a week, peaks, and declines, and is mostly IgM early on. After the booster, antibody rises within a few days to a much higher level, is mostly IgG, and binds the protein more tightly. A second group receives the same schedule but lacks helper T cells. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which best explains the faster, larger response after the booster?",
  choices:["A. The booster contains more protein","B. Memory B and T cells produced after the first dose respond more quickly and in greater numbers","C. Innate immunity has no role after the first dose","D. The protein has mutated in the mouse"],
  a:"B. The first dose expanded antigen specific cells, and memory cells remain, so the second response starts from more cells and gets going faster. A is tempting, but the passage gives no difference in dose. D makes no sense for a purified protein."},
 {q:"What result is expected in mice lacking helper T cells?",
  choices:["A. A normal booster response","B. A strong IgG response that binds more tightly","C. A weak response with little switch to IgG and little improvement after the booster","D. No B cells at all"],
  a:"C. Helper T cells drive class switching, affinity maturation and strong memory for protein antigens. Without them, the response stays small and mostly IgM. D is wrong because B cells still exist; they just don't get the help they need."},
 {q:"Why does the antibody after the booster bind the protein more tightly?",
  choices:["A. Antibodies are made of protein","B. Somatic mutation of antibody genes in germinal centers, followed by selection of the B cells that bind best","C. IgG has a different constant region from IgM","D. The booster was given on day 28"],
  a:"B. Affinity maturation improves the binding site itself. C is the trap: it's true that IgG and IgM have different constant regions, but the constant region doesn't form the binding site, so class switching alone doesn't explain tighter binding. A and D are true facts that don't answer the question."},
 {q:"Discrete question. For a germ where each infected person would infect about 10 others in a fully susceptible population, the fraction that must be immune to stop sustained spread is roughly 1 minus 1 divided by that number. What fraction is that, and why does the formula make sense?",
  choices:[],
  a:"About 0.9, or 90 percent. If 90 percent of contacts are immune, an infected person who would have infected 10 people now infects about 1, so each case is replaced by about one new case and the outbreak stops growing. Above that, each case causes fewer than one new case and chains die out. Real thresholds also depend on how well the vaccine works and how people mix."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how vaccines train the immune system.",
 a:"The first time your body meets a germ, only a few immune cells recognize it, and it takes a week or more for them to multiply, which is why you get sick. Afterward, some of those cells stay behind as memory cells that can respond much faster next time. A vaccine shows your immune system a harmless version or a piece of the germ, so you build those memory cells without having the disease. If the real germ shows up later, your body can make large amounts of well fitting antibodies and killer cells quickly enough to stop it. Boosters remind the memory cells and make the response even stronger."},
{p:"<b>Notice what we did.</b> We started with a familiar fact, that you rarely get measles twice, and asked what was remembered and by whom. When a treatment seems mysterious, ask what natural process it is copying."}
]};
