// research-map 1.1.0, https://github.com/xuyiqing/research-map
// research-map: draws the map that build.py lays out. build.py puts the data and the styles into this
// file (the two placeholders below) and writes the result to site/research-map.js.
// Each theme is a bubble and each paper a dot (filled: published; hollow: working paper). Pointing at a
// dot shows its title and the papers it is linked to; clicking it opens a card. Clicking a bubble or a
// theme name shows only that theme. Map / Timeline switches the view. With layout: overlap the bubbles
// are overlapping circles, and a paper in two themes sits where they overlap. With layout: network each
// theme is a hub, each paper hangs from its hub on a line with a few words under its dot, and a click on a
// paper or a hub shows dotted lines to the other themes a paper speaks to. With where:, buttons above the
// map light up the papers set in one place. With timeline: beside, a
// wide box shows the map and the timeline side by side, and what you point at shows in both. A narrow screen (a phone) gets the
// same map turned on its side: themes stacked down the page, years running down the timeline.
(function () {
  var D = {"owner":"Saggar M.","style":"bubbles","layouts":{"wide":{"W":1410,"H":497,"Ht":497,"map":[[793.0,110.0],[827.7,94.0],[804.8,92.2],[822.2,132.8],[836.7,115.2],[811.0,150.8],[840.2,381.6],[642.0,358.0],[838.2,242.8],[591.5,401.9],[662.5,366.6],[625.2,372.6],[809.7,353.7],[540.9,277.2],[519.7,240.9],[599.2,161.7],[587.5,380.3],[575.0,232.0],[537.0,209.9],[614.5,331.0],[645.5,380.1],[538.2,254.9],[862.0,291.0],[540.0,231.2],[626.2,131.8],[605.4,366.8],[665.0,387.6],[605.5,128.8],[801.0,129.7],[596.9,109.0],[882.0,214.9],[900.2,249.4],[598.5,346.9],[628.2,395.8],[612.2,409.4],[633.4,417.2],[648.0,401.6],[840.2,263.6],[619.7,110.7],[518.5,262.4],[634.7,95.9],[657.8,100.7],[880.3,280.4],[770.2,106.3],[557.2,242.6],[678.7,108.7],[639.9,115.9],[617.0,150.6],[882.2,238.0],[577.0,252.4],[899.5,225.8],[557.2,219.0],[777.7,126.9],[621.2,352.0],[658.2,125.4],[900.2,270.4],[861.3,205.0],[614.9,89.4],[859.0,248.1],[557.2,264.1],[826.0,341.0],[607.2,388.0],[861.8,270.2],[664.2,147.9],[864.3,227.7],[823.8,396.6],[834.0,361.4],[844.5,222.1],[635.8,160.7],[818.5,375.7],[786.5,353.2],[795.8,371.9],[786.5,147.8],[814.2,113.4],[802.8,393.6],[880.2,258.6],[835.0,154.7],[644.7,141.2],[678.2,130.8]],"time":[[312.0,125.8],[465.8,116.2],[446.8,135.2],[446.8,116.2],[504.4,125.8],[600.5,125.8],[696.7,272.1],[783.4,354.8],[792.9,198.9],[783.4,335.8],[802.4,335.8],[841.0,345.2],[841.0,272.1],[850.5,418.4],[831.5,418.4],[841.0,52.6],[898.6,345.2],[898.6,418.4],[879.6,418.4],[879.6,345.2],[937.2,345.2],[946.7,418.4],[937.2,198.9],[927.7,418.4],[985.3,52.6],[985.3,345.2],[1033.4,345.2],[1042.9,52.6],[1033.4,125.8],[1023.9,52.6],[1033.4,198.9],[1081.5,198.9],[1072.0,345.2],[1091.0,345.2],[1120.0,354.8],[1139.0,335.8],[1120.0,335.8],[1129.5,198.9],[1129.5,52.6],[1168.1,418.4],[1168.1,33.6],[1168.1,52.6],[1177.6,198.9],[1168.1,125.8],[1187.1,418.4],[1168.1,71.6],[1187.1,52.6],[1187.1,33.6],[1216.2,198.9],[1235.2,418.4],[1235.2,198.9],[1216.2,418.4],[1225.7,125.8],[1225.7,345.2],[1283.3,52.6],[1283.3,198.9],[1264.3,198.9],[1264.3,52.6],[1312.4,208.4],[1321.9,418.4],[1331.4,262.6],[1321.9,345.2],[1312.4,189.4],[1331.4,52.6],[1331.4,208.4],[1312.4,262.6],[1312.4,281.6],[1331.4,189.4],[1312.4,52.6],[1379.5,281.6],[1360.5,281.6],[1379.5,262.6],[1360.5,135.2],[1379.5,116.2],[1360.5,262.6],[1370.0,198.9],[1360.5,116.2],[1379.5,52.6],[1360.5,52.6]],"ghost":[[43,1081.5,125.8],[51,1129.5,418.4],[52,1187.1,125.8]],"labels":[{"x":627.9,"y":24.5,"size":16.5,"lines":["Brain dynamics,","TDA, and embedding"],"w":166,"anchor":"middle"},{"x":812.5,"y":46.4,"size":16.5,"lines":["Computational modeling"],"w":203,"anchor":"middle"},{"x":963.3,"y":244.1,"size":16.5,"lines":["Precision psychiatry","& neuromodulation"],"w":185,"anchor":"start"},{"x":816.3,"y":452.9,"size":15.7,"lines":["Meditation &","psychedelics"],"w":106,"anchor":"middle"},{"x":621.4,"y":468.0,"size":16.5,"lines":["Creativity &","social interaction"],"w":166,"anchor":"middle"},{"x":464.6,"y":252.4,"size":16.5,"lines":["Development & genetics"],"w":203,"anchor":"end"}],"halos":[{"x":627.9,"y":118.5,"r":67.0},{"x":812.5,"y":115.1,"r":60.7},{"x":887.8,"y":247.8,"r":65.5},{"x":816.3,"y":379.9,"r":55.3},{"x":621.4,"y":382.4,"r":67.0},{"x":533.7,"y":246.7,"r":59.0}],"axis":{"left":312,"right":40,"top":8,"lane":73.2,"y0":2004,"y1":2026}},"tall":{"W":458,"H":581,"Ht":781,"map":[[67.8,378.6],[101.9,350.0],[89.0,387.2],[122.8,357.8],[109.5,394.5],[112.4,415.0],[331.2,417.9],[348.2,176.8],[242.2,441.5],[336.5,233.3],[365.4,164.8],[368.9,186.3],[347.3,383.0],[208.8,100.9],[227.6,111.4],[142.7,181.0],[335.0,212.4],[186.7,130.2],[246.4,125.7],[324.0,172.0],[390.0,193.7],[225.4,133.8],[266.2,448.9],[243.3,148.1],[111.3,197.0],[351.1,198.9],[387.2,172.9],[96.8,237.5],[71.0,400.3],[84.5,219.1],[205.1,423.2],[258.6,428.7],[314.1,205.8],[372.6,207.0],[357.9,240.8],[375.6,229.3],[394.8,215.7],[226.6,457.0],[68.2,204.0],[247.5,101.4],[90.8,199.0],[132.1,200.3],[255.1,481.6],[80.7,343.4],[222.5,154.1],[84.8,255.4],[73.1,236.4],[108.2,218.2],[205.1,448.8],[208.6,121.9],[223.0,433.3],[204.3,144.6],[106.8,371.4],[329.8,191.9],[118.3,238.3],[246.7,462.2],[189.3,462.9],[77.7,183.2],[214.8,492.0],[227.3,90.6],[348.2,406.2],[356.6,219.8],[239.0,419.6],[132.0,221.1],[232.2,477.4],[327.8,394.5],[367.8,413.1],[188.5,436.4],[122.1,178.5],[328.8,373.9],[368.6,392.3],[365.5,371.0],[85.8,363.7],[90.7,408.1],[346.8,361.5],[208.9,469.2],[131.6,405.6],[98.7,177.5],[107.0,255.8]],"time":[[146.0,111.5],[146.0,190.5],[165.0,190.5],[127.0,190.5],[146.0,217.5],[146.0,270.5],[282.0,323.5],[369.0,376.5],[214.0,376.5],[331.0,376.5],[350.0,376.5],[350.0,403.5],[282.0,403.5],[427.5,403.5],[408.5,403.5],[78.0,403.5],[359.5,430.5],[427.5,430.5],[408.5,430.5],[340.5,430.5],[350.0,457.5],[427.5,457.5],[214.0,457.5],[408.5,457.5],[78.0,484.5],[350.0,484.5],[350.0,511.5],[87.5,511.5],[146.0,511.5],[68.5,511.5],[214.0,511.5],[214.0,538.5],[340.5,538.5],[359.5,538.5],[369.0,565.5],[350.0,565.5],[331.0,565.5],[214.0,565.5],[78.0,565.5],[408.5,602.0],[59.0,592.5],[97.0,592.5],[214.0,602.0],[136.5,602.0],[427.5,602.0],[78.0,611.5],[59.0,611.5],[78.0,592.5],[204.5,638.5],[427.5,638.5],[223.5,638.5],[408.5,638.5],[146.0,638.5],[350.0,638.5],[87.5,665.5],[223.5,665.5],[204.5,665.5],[68.5,665.5],[233.0,692.5],[418.0,702.0],[282.0,702.0],[350.0,702.0],[195.0,692.5],[87.5,702.0],[195.0,711.5],[263.0,702.0],[301.0,702.0],[214.0,692.5],[68.5,702.0],[263.0,757.5],[301.0,738.5],[282.0,738.5],[165.0,748.0],[146.0,748.0],[263.0,738.5],[214.0,748.0],[127.0,748.0],[87.5,748.0],[68.5,748.0]],"ghost":[[43,146.0,538.5],[51,418.0,565.5],[52,155.5,602.0]],"labels":[{"x":96.7,"y":51.0,"size":16.5,"lines":["Brain dynamics,","TDA, and embedding"],"w":166,"anchor":"middle"},{"x":90.0,"y":466.4,"size":16.5,"lines":["Computational","modeling"],"w":120,"anchor":"middle"},{"x":227.5,"y":552.4,"size":16.5,"lines":["Precision psychiatry","& neuromodulation"],"w":185,"anchor":"middle"},{"x":361.5,"y":464.7,"size":15.7,"lines":["Meditation &","psychedelics"],"w":106,"anchor":"middle"},{"x":361.2,"y":56.3,"size":16.5,"lines":["Creativity &","social interaction"],"w":166,"anchor":"middle"},{"x":225.8,"y":24.5,"size":16.5,"lines":["Development","& genetics"],"w":102,"anchor":"middle"}],"halos":[{"x":96.7,"y":205.0,"r":67.0},{"x":90.0,"y":387.2,"r":60.7},{"x":227.5,"y":468.3,"r":65.5},{"x":361.5,"y":391.7,"r":55.3},{"x":361.2,"y":198.4,"r":67.0},{"x":225.8,"y":110.4,"r":59.0}],"axis":{"tall":true,"left":44,"top":98,"colw":68.0,"y0":2004,"y1":2026,"names":[["Brain dynamics,","TDA, and embedding"],["Computational","modeling"],["Precision","psychiatry &","neuromodulation"],["Meditation &","psychedelics"],["Creativity &","social interaction"],["Development &","genetics"]],"fs":12.5,"off":[0,49,0,49,0,49],"years":[[2004,111.5],[2005,138.0],[2006,164.0],[2007,190.5],[2008,217.5],[2009,244.0],[2010,270.5],[2011,297.0],[2012,323.5],[2013,350.0],[2014,376.5],[2015,403.5],[2016,430.5],[2017,457.5],[2018,484.5],[2019,511.5],[2020,538.5],[2021,565.5],[2022,602.0],[2023,638.5],[2024,665.5],[2025,702.0],[2026,748.0]]}}},"themes":[{"id":"brain-dynamics-tda-and-embedding","name":"Brain dynamics, TDA, and embedding","color":"#800000"},{"id":"computational-modeling","name":"Computational modeling","color":"#2f5fa8"},{"id":"precision-psychiatry-neuromodulation","name":"Precision psychiatry & neuromodulation","color":"#1c7f7a"},{"id":"meditation-psychedelics","name":"Meditation & psychedelics","color":"#6b4fa0"},{"id":"creativity-social-interaction","name":"Creativity & social interaction","color":"#b07d1a"},{"id":"development-genetics","name":"Development & genetics","color":"#5f8a3a"}],"papers":[{"t":"Optimization of association rule mining using improved genetic algorithms","h":"","a":["Saggar M.","Agrawal A. K.","Lad A."],"v":"Proceedings of the IEEE SMC Conference (2004)","y":"2004","w":false,"u":"/papers/saggar-genetic-algorithms-ieee-smc/","s":"","ab":"In this paper, the main area of concentration was to optimize the rules generated by association rule mining (a priori method), using genetic algorithms. In general the rule generated by association rule mining technique do not consider the negative occurrences of attributes in them, but by using genetic algorithms (GAs) over these rules the system can predict the rules which contains negative attributes. The main motivation for using GAs in \u2026","f":"/images/papers/saggar-genetic-algorithms-ieee-smc.png","th":1},{"t":"A Computational Model of the Motivation-learning Interface","h":"","a":["Saggar M.","Markman A.B.","Maddox W.T.","Miikkulainen R."],"v":"Proceedings of the Cognitive Science Society Meeting (2007)","y":"2007","w":false,"u":"/papers/saggar-modeling-motivation-cogsci/","s":"","ab":"This paper presents a computational model of how motivation influences learning, elaborating on the empirical study of Markman, Baldwin and Maddox (2005). In a decision criterion learning task with unequal payoffs, the subjects were more likely to maximize the reward when their motivation was in line with the reward structure (i.e. when they were in a regulatory fit), whereas they were more likely to maximize accuracy when their motivation did \u2026","f":"/images/papers/saggar-modeling-motivation-cogsci.png","th":1},{"t":"Autonomous Learning of Stable Quadruped Locomotion","h":"","a":["Saggar M.","D'Silva T.","Kohl N.","Stone P."],"v":"Lecture Notes in Computer Science","y":"2007","w":false,"u":"/papers/saggar-robots-lncs/","s":"","ab":"A fast gait is an essential component of any successful team in the RoboCup 4-legged league. However, quickly moving quadruped robots, including those with learned gaits, often move in such a way so as to cause unsteady camera motions which degrade the robot\u2019s visual capabilities. This paper presents an implementation of the policy gradient machine learning algorithm that searches for a parameterized walk while optimizing for both speed and stability \u2026","f":"/images/papers/saggar-robots-lncs.png","th":1},{"t":"System Identification for the Hodgkin-Huxley Model using Artificial Neural Networks","h":"","a":["Saggar M.","Mericli T.","Andoni S.","Miikkulainen R."],"v":"Proceedings of the IEEE IJCNN Conference (2007)","y":"2007","w":false,"u":"/papers/saggar-modeling-hh-ijcnn/","s":"","ab":"A single biological neuron is able to perform complex computations that are highly nonlinear in nature, adaptive, and superior to the perceptron model. A neuron is essentially a nonlinear dynamical system. Its state depends on the interactions among its previous states, its intrinsic properties, and the synaptic input it receives. These factors are included in Hodgkin-Huxley (HH) model, which describes the ionic mechanisms involved in the generation of an action \u2026","f":"/images/papers/saggar-modeling-hh-ijcnn.png","th":1},{"t":"Memory Processes in Perceptual Decision Making","h":"","a":["Saggar M.","Miikkulainen R.","Schnyer D. M."],"v":"Proceedings of the Cognitive Science Society Meeting (2007)","y":"2008","w":false,"u":"/papers/saggar-modeling-memory-cogsci/","s":"","ab":"In a decision making task repeated encounters of a visual stimulus attribute to improved performance in identification and classification of that stimulus. This process is termed as repetition priming. Recent studies have proposed that response learning (RL), where previous decision gets associated with that item, accounts for a significant portion of performance gains observed in repetition priming. However, RL is unable to explain intact priming in amnesic patient population and \u2026","f":"/images/papers/saggar-modeling-memory-cogsci.png","th":1},{"t":"Behavioral, neuroimaging, and computational evidence for perceptual caching in repetition priming","h":"","a":["Saggar M.","Miikkulainen R.","Schnyer D.M."],"v":"Brain Research","y":"2010","w":false,"u":"/papers/saggar-modeling-memory-br/","s":"","ab":"Repetition priming (RP) is a form of learning, whereby classification or identification performance is improved with item repetition. Various theories have been proposed to understand the basis of RP, including alterations in the representation of an object and associative stimulus\u2013response bindings. There remain several aspects of RP that are still poorly understood, and it is unclear whether previous theories only apply to well-established object representations. This paper integrates behavioral, neuroimaging \u2026","f":"/images/papers/saggar-modeling-memory-br.png","th":1},{"t":"Intensive training induces longitudinal changes in meditation state-related EEG oscillatory activity","h":"","a":["Saggar M.","King B. G.","Zanesco A. P.","MacLean K. A.","Aichele S. R.","Jacobs T. L.","Bridwell D.A.","Shaver P.R.","Rosenberg E.L.","Sahdra B.K.","Ferrer E.","Tang A.C.","Mangun G.R.","Wallace B.A.","Miikkulainen R.","Saron C.D."],"v":"Frontiers Human Neuroscience","y":"2012","w":false,"u":"/papers/saggar-meditation-fhns/","s":"","ab":"The capacity to focus one's attention for an extended period of time can be increased through training in contemplative practices. However, the cognitive processes engaged during meditation that support trait changes in cognition are not well characterized. We conducted a longitudinal wait-list controlled study of intensive meditation training. Retreat participants practiced focused attention (FA) meditation techniques for three months during an initial retreat. Wait-list participants later undertook formally identical training \u2026","f":"/images/papers/saggar-meditation-fhns.png","th":3},{"t":"Revealing the neural networks associated with processing of natural social interaction and the related effects of actor-orientation and face-visibility","h":"","a":["Saggar M.","Shelly E. W.","Lepage J.-F.","Hoeft F.","Reiss A.L."],"v":"NeuroImage","y":"2014","w":false,"u":"/papers/saggar-social-fmri-ni/","s":"","ab":"Understanding the intentions and desires of those around us is vital for adapting to a dynamic social environment. In this paper, a novel event-related functional Magnetic Resonance Imaging (fMRI) paradigm with dynamic and natural stimuli (2 s video clips) was developed to directly examine the neural networks associated with processing of gestures with social intent as compared to nonsocial intent. When comparing social to nonsocial gestures, increased activation in both \u2026","f":"/images/papers/saggar-social-fmri-ni.png","th":4},{"t":"Early signs of anomalous neural functional connectivity in healthy offspring of parents with bipolar disorder","h":"","a":["Singh M.","Chang K. D.","Kelley R. G.","Saggar M.","Reiss A.","Gotlib I. H."],"v":"Bipolar Disorders","y":"2014","w":false,"u":"/papers/singh-bipolar-disorder/","s":"","ab":"Objectives: Bipolar disorder (BD) has been associated withdysfunctional brain connectivity and with family chaos. It is not knownwhether aberrant connectivity occurs before illness onset, representingvulnerability for developing BD amidst family chaos. We used resting-state functional magnetic resonance imaging (fMRI) to examine neuralnetwork dysfunction in healthy o\ufb00spring living with parents with BDand healthy comparison youth. Methods: Using two complementary methodologies [data-drivenindependent component analysis (ICA) and hypothesis-driven region-of-interest (ROI)-based intrinsic connectivity], we \u2026","f":"/images/papers/singh-bipolar-disorder.png","th":2},{"t":"Creativity training enhances goal-directed attention and information processing","h":"","a":["Bott N.","Quintin E.-M.","Saggar M.","Kienitz E.","Royalty A.","Hong D. W.C.","Liu N.","Chien Y.H.","Hawthorne G.","Reiss A.L."],"v":"Thinking Skills & Creativity","y":"2014","w":false,"u":"/papers/bott-quintin-saggar-dkefs/","s":"","ab":"Studies suggest that individuals with greater creative potential have enhanced executive function. Here we tested the hypothesis that a creativity training intervention would increase both low and high-level executive functions. Fifteen participants completed a 5-week creative capacity building program (CCBP) and 15 participants completed a control intervention consisting of a parallel 5-week language capacity building training program (LCBP). Goal-directed attention and processing speed were measured with the Delis\u2013Kaplan Executive Function \u2026","f":"/images/papers/bott-quintin-saggar-dkefs.png","th":4},{"t":"Targeted intervention to increase creative capacity and performance: A randomized controlled pilot study","h":"","a":["Kienitz E.","Quintin E.-M.","Saggar M.","Bott N.","Royalty A.","Hong D. W.C.","Liu N.","Chien Y.H.","Hawthorne G.","Reiss A.L."],"v":"Thinking Skills & Creativity","y":"2014","w":false,"u":"/papers/kienitz-quintin-saggar-ttct/","s":"","ab":"Creativity is generally regarded as the ability to synthesize novel connections to create meaningful outcomes. Previous studies in adults have mainly focused on creativity as a static construct. In this study, we tested the hypothesis that creativity is a fluid construct within normal adults that can be enhanced with a targeted intervention. We also explored the relationship between baseline personality characteristics and level of creativity enhancement. A 5-week creativity capacity \u2026","f":"/images/papers/kienitz-quintin-saggar-ttct.png","th":4},{"t":"Pictionary-based fMRI paradigm to study the neural correlates of spontaneous improvisation and figural creativity","h":"","a":["Saggar M.","Quintin E.-M.","Kienitz E.","Bott N. T.","Sun Z.","Hong D.W.C.","Chien Y.H.","Liu N.","Dougherty R.F.","Royalty A.","Hawthorne G.","Reiss A.L."],"v":"Scientific Reports","y":"2015","w":false,"u":"/papers/saggar-pictionary-sci-reports/","s":"","ab":"A novel game-like and creativity-conducive fMRI paradigm is developed to assess the neural correlates of spontaneous improvisation and figural creativity in healthy adults. Participants were engaged in the word-guessing game of PictionaryTM, using an MR-safe drawing tablet and no explicit instructions to be \u201ccreative\u201d. Using the primary contrast of drawing a given word versus drawing a control word (zigzag), we observed increased engagement of cerebellum, thalamus, left parietal cortex, right \u2026","f":"/images/papers/saggar-pictionary-sci-reports.png","th":4},{"t":"Mean-field thalamocortical modeling of longitudinal EEG acquired during intensive meditation training","h":"","a":["Saggar M.","Zanesco A. P.","King B. G.","Bridwell D. A.","MacLean K. A.","Aichele S. R.","Jacobs T.L.","Wallace B.A.","Saron C.D.","Miikkulainen R."],"v":"NeuroImage","y":"2015","w":false,"u":"/papers/saggar-mean-field-meditation-ni/","s":"","ab":"Meditation training has been shown to enhance attention and improve emotion regulation. However, the brain processes associated with such training are poorly understood and a computational modeling framework is lacking. Modeling approaches that can realistically simulate neurophysiological data while conforming to basic anatomical and physiological constraints can provide a unique opportunity to generate concrete and testable hypotheses about the mechanisms supporting complex cognitive tasks such as meditation. Here we applied \u2026","f":"/images/papers/saggar-mean-field-meditation-ni.png","th":3},{"t":"Neural correlates of self\u2010injurious behavior in Prader\u2013Willi syndrome","h":"","a":["Klabunde M.","Saggar M.","Hustyi K. M.","Hammond J. L.","Reiss A. L.","Hall S. S."],"v":"Human Brain Mapping","y":"2015","w":false,"u":"/papers/klabunde-saggar-pws-hbm/","s":"","ab":"Individuals with Prader\u2013Willi syndrome (PWS), a genetic disorder caused by mutations to the q11\u201013 region on chromosome 15, commonly show severe skin\u2010picking behaviors that can cause open wounds and sores on the body. To our knowledge, however, no studies have examined the potential neural mechanisms underlying these behaviors. Seventeen individuals with PWS, aged 6\u201325 years, who showed severe skin\u2010picking behaviors, were recruited and scanned on a 3T scanner. We used \u2026","f":"/images/papers/klabunde-saggar-pws-hbm.png","th":5},{"t":"Examining the neural correlates of emergent equivalence relations in fragile X syndrome","h":"","a":["Klabunde M.","Saggar M.","Hustyi K. M.","Kelley R. G.","Reiss A. L.","Hall S. S."],"v":"Psychiatry Research: Neuroimaging","y":"2015","w":false,"u":"/papers/klabunde-saggar-fxs-math/","s":"","ab":"The neural mechanisms underlying the formation of stimulus equivalence relations are poorly understood, particularly in individuals with specific learning impairments. As part of a larger study, we used functional magnetic resonance imaging (fMRI) while participants with fragile X syndrome (FXS), and age- and IQ-matched controls with intellectual disability, were required to form new equivalence relations in the scanner. Following intensive training on matching fractions to pie charts (A=B relations) and \u2026","f":"/images/papers/klabunde-saggar-fxs-math.png","th":5},{"t":"Estimating individual contribution from group-based structural correlation networks","h":"","a":["Saggar M.","Hosseini S. M. H.","Bruno J.","Quintin E.-M.","Raman M. M.","Kesler S. R.","Reiss A. L."],"v":"NeuroImage","y":"2015","w":false,"u":"/papers/saggar-ind-con-ni/","s":"","ab":"Coordinated variations in brain morphology (e.g., cortical thickness) across individuals have been widely used to infer large-scale population brain networks. These structural correlation networks (SCNs) have been shown to reflect synchronized maturational changes in connected brain regions. Further, evidence suggests that SCNs, to some extent, reflect both anatomical and functional connectivity and hence provide a complementary measure of brain connectivity in addition to diffusion weighted networks and resting-state functional networks \u2026","f":"/images/papers/saggar-ind-con-ni.png","th":0},{"t":"Understanding the influence of personality on dynamic social gesture processing: An fMRI study","h":"","a":["Saggar M.","Vrticka P.","Reiss A.L."],"v":"Neuropsychologia","y":"2016","w":false,"u":"/papers/saggar-pascal-neuropsych/","s":"","ab":"This fMRI study aimed at investigating how differences in personality traits affect the processing of dynamic and natural gestures containing social versus nonsocial intent. We predicted that while processing gestures with social intent extraversion would be associated with increased activity within the reticulothalamic\u2013cortical arousal system (RTCS), while neuroticism would be associated with increased activity in emotion processing circuits. The obtained findings partly support our hypotheses. We found a positive correlation \u2026","f":"/images/papers/saggar-pascal-neuropsych.png","th":4},{"t":"Surface\u2010based morphometry reveals distinct cortical thickness and surface area profiles in Williams syndrome","h":"","a":["Green T.","Fierro K.","Raman M.","Saggar M.","Sheau K.","Reiss A.L."],"v":"Am J Med Genet Part B","y":"2016","w":false,"u":"/papers/green-williams-syndrome/","s":"","ab":"Morphometric investigations of brain volumes in Williams syndrome (WS) consistently show significant reductions in gray matter volume compared to controls. Cortical thickness (CT) and surface area (SA) are two constituent parts of cortical gray matter volume that are considered genetically distinguishable features of brain morphology. Yet, little is known about the independent contribution of cortical CT and SA to these volumetric differences in WS. Thus, our objectives were: (i) to \u2026","f":"/images/papers/green-williams-syndrome.png","th":5},{"t":"Altered Brain Network Segregation in Fragile X Syndrome Revealed by Structural Connectomics","h":"","a":["Bruno J.","Hosseini H.","Saggar M.","Quintin EM","Raman M.","Reiss A.L."],"v":"Cerebral Cortex","y":"2016","w":false,"u":"/papers/bruno-hosseini-saggar-cerebral-cortex/","s":"","ab":"Fragile X syndrome (FXS), the most common inherited cause of intellectual disability and autism spectrum disorder, is associated with significant behavioral, social, and neurocognitive deficits. Understanding structural brain network topology in FXS provides an important link between neurobiological and behavioral/cognitive symptoms of this disorder. We investigated the connectome via whole-brain structural networks created from group-level morphological correlations. Participants included 100 individuals: 50 with FXS and 50 with typical development, age \u2026","f":"/images/papers/bruno-hosseini-saggar-cerebral-cortex.png","th":5},{"t":"Sex differences in neural and behavioral signatures of cooperation revealed by fNIRS hyperscanning","h":"","a":["Baker J.M.","Liu N.","Cui X.","Vrticka P.","Saggar M.","Hosseini H.","Reiss A.L."],"v":"Scientific Reports","y":"2016","w":false,"u":"/papers/baker-liu-sex-differences-sci-reports/","s":"","ab":"Researchers from multiple fields have sought to understand how sex moderates human social behavior. While over 50 years of research has revealed differences in cooperation behavior of males and females, the underlying neural correlates of these sex differences have not been explained. A missing and fundamental element of this puzzle is an understanding of how the sex composition of an interacting dyad influences the brain and behavior during cooperation. Using \u2026","f":"/images/papers/baker-liu-sex-differences-sci-reports.png","th":4},{"t":"Changes in Brain Activation Associated with Spontaneous Improvization and Figural Creativity After Design-Thinking-Based Training: A Longitudinal fMRI Study","h":"","a":["Saggar M.","Quintin E-M","Bott N.","Kienitz E.","Chien Y.H.","Hong D.W.C.","Liu N.","Royalty A.","Hawthorne G.","Reiss A.L."],"v":"Cerebral Cortex","y":"2017","w":false,"u":"/papers/saggar-creativity-cerebral-cortex/","s":"","ab":"Creativity is widely recognized as an essential skill for entrepreneurial success and adaptation to daily-life demands. However, we know little about the neural changes associated with creative capacity enhancement. For the first time, using a prospective, randomized control design, we examined longitudinal changes in brain activity associated with participating in a five-week design-thinking-based Creative Capacity Building Program (CCBP), when compared with Language Capacity Building Program (LCBP). Creativity, an elusive and \u2026","f":"/images/papers/saggar-creativity-cerebral-cortex.png","th":4},{"t":"Compensatory Hyperconnectivity in Developing Brains of Young Children With Type 1 Diabetes","h":"","a":["Saggar M.","Tsalikian E.","Mauras N.","Mazaika P.","White N.","Weinzimer S.","Buckingham B.","Hershey T.","Reiss A.L"],"v":"Diabetes","y":"2017","w":false,"u":"/papers/saggar-tsalikian-diabetes/","s":"","ab":"Sustained dysregulation of blood glucose (hyper- or hypoglycemia) associated with type 1 diabetes (T1D) has been linked to cognitive deficits and altered brain anatomy and connectivity. However, a significant gap remains with respect to how T1D affects spontaneous at-rest connectivity in young developing brains. Here, using a large multisite study, resting-state functional MRI data were examined in young children with T1D (n = 57; mean age = 7.88 years; 27 \u2026","f":"/images/papers/saggar-tsalikian-diabetes.png","th":5},{"t":"Identification of biotypes in Attention-Deficit/Hyperactivity Disorder, a report from a randomized, controlled trial","h":"","a":["Leikauf J.E.","Griffiths K.R.","Saggar M.","Hong D.S.","Clarke S.","Efron D.","Tsang T.W.","Hermens D.F.","Kohn M.R.","Williams L.M."],"v":"Personalized Medicine in Psychiatry","y":"2017","w":false,"u":"/papers/leikauf-adhd-clustering/","s":"","ab":"Attention-Deficit/Hyperactivity Disorder (ADHD) is a heterogeneous disorder. Current subtypes lack longitudinal stability or prognostic utility. We aimed to identify data-driven biotypes using multiple cognitive measures, then to validate these biotypes using EEG, ECG, and clinical response to atomoxetine as external validators. Study design was a double-blind, randomized, placebo-controlled crossover trial of atomoxetine including 116 subjects ages 6 through 17 with diagnosis of ADHD and 56 typically developing controls. Initial features \u2026","f":"/images/papers/leikauf-adhd-clustering.png","th":2},{"t":"X-Chromosome Effects on Attention Networks: Insights from Imaging Resting-State Networks in Turner Syndrome","h":"","a":["Green T.","Saggar M.","Ishak A.","Hong D.S.","Reiss A.L."],"v":"Cerebral Cortex","y":"2017","w":false,"u":"/papers/green-saggar-cerebral-cortex/","s":"","ab":"Attention deficit hyperactivity disorder (ADHD) is strongly affected by sex, but sex chromosomes\u2019 effect on brain attention networks and cognition are difficult to examine in humans. This is due to significant etiologic heterogeneity among diagnosed individuals. In contrast, individuals with Turner syndrome (TS), who have substantially increased risk for ADHD symptoms, share a common genetic risk factor related to the absence of the X-chromosome, thus serving as a more homogeneous \u2026","f":"/images/papers/green-saggar-cerebral-cortex.png","th":5},{"t":"Towards a new approach to reveal dynamical organization of the brain using topological data analysis","h":"","a":["Saggar M.","Sporns O.","Gonzalez-Castillo J.","Bandettini P.A.","Carlsson G.","Glover G.","Reiss A.L."],"v":"Nature Communications","y":"2018","w":false,"u":"/papers/saggar-tda-mapper-cme/","s":"","ab":"Little is known about how our brains dynamically adapt for efficient functioning. Most previous work has focused on analyzing changes in co-fluctuations between a set of brain regions over several temporal segments of the data. We argue that by collapsing data in space or time, we stand to lose useful information about the brain\u2019s dynamical organization. Here we use Topological Data Analysis to reveal the overall organization of whole-brain activity \u2026","f":"/images/papers/saggar-tda-mapper-cme.png","th":0},{"t":"Creativity in the twenty-first century - The added benefit of training and cooperation","h":"","a":["Mayseless N.","Saggar M.","Hawthorne G.","Reiss A."],"v":"Design thinking research","y":"2018","w":false,"u":"/papers/naama-chapter/","s":"","ab":"Creativity is an important construct driving society and innovation forward. Many organizations have adopted team-based work in order to increase innovation and creativity under the assumption that groups of people tend to produce more creative ideas than individuals. Research has so far shown mixed results with some finding enhanced creativity in teams while others showing the opposite effect. A short literature review of team creativity and how it relates to \u2026","f":"/images/papers/naama-chapter.png","th":4},{"t":"Creativity slumps and bumps - Examining the neurobehavioral basis of creativity development during middle childhood","h":"","a":["Saggar M.","Xie H.","Beaty R.E.","Stankov A.D.","Schreier M.","Reiss A.L."],"v":"NeuroImage","y":"2019","w":false,"u":"/papers/saggar-kids-creativity/","s":"","ab":"Developmental research has found that children's creative thinking ability tends to decline during middle childhood. However, this decline has not been consistently demonstrated, and the underlying neural and behavioral factors that affect fluctuations in children's creative thinking ability remain uncharacterized. Using a longitudinal cohort-sequential experimental design, we investigated the neurobehavioral basis of creative thinking ability during middle childhood in a sample of 48 children (n = 21 starting 3rd grade \u2026","f":"/images/papers/saggar-kids-creativity.png","th":4},{"t":"Generating dynamical neuroimaging spatiotemporal representations (DyNeuSR) using topological data analysis","h":"","a":["Geniesse C.","Sporns O.","Petri G.","Saggar M."],"v":"Network Neuroscience","y":"2019","w":false,"u":"/papers/geniesse-dyneusr/","s":"","ab":"In this article, we present an open source neuroinformatics platform for exploring, analyzing, and validating distilled graphical representations of high-dimensional neuroimaging data extracted using topological data analysis (TDA). TDA techniques like Mapper have been recently applied to examine the brain\u2019s dynamical organization during ongoing cognition without averaging data in space, time, or across participants at the outset. Such TDA-based approaches mark an important deviation from standard neuroimaging analyses by distilling \u2026","f":"/images/papers/dyneusr.jpg","th":0},{"t":"Implementing evolutionary optimization to model neural functional connectivity","h":"","a":["Maile K.","Saggar M.","Miikkulainen R."],"v":"GECCO","y":"2019","w":false,"u":"/papers/kaitlin-acm/","s":"","ab":"Computational models are crucial in understanding brain function. Their architecture is designed to replicate known brain structures, and the behavior that emerges is then compared to observed fMRI and other imaging techniques. As the models become more complex with more parameters, they can explain more of the observed phenomena, and may eventually be used for diagnosis and design of treatments of brain disorders. However, those parameters need to be carefully \u2026","f":"/images/papers/kaitlin-acm.png","th":1},{"t":"Large expert-curated database for benchmarking document similarity detection in biomedical literature search.","h":"","a":["Brown P.","Tan A. C.","El-Esawi M. A.","Liehr T.","Blanck O.","Gladue D. P.","\u2026","Shabalin I. G."],"v":"Database","y":"2019","w":false,"u":"/papers/database/","s":"","ab":"Document recommendation systems for locating relevant literature have mostly relied on methods developed a decade ago. This is largely due to the lack of a large offline gold-standard benchmark of relevant documents that cover a variety of research fields such that newly developed literature search techniques can be compared, improved and translated into practice. To overcome this bottleneck, we have established the RElevant LIterature SearcH consortium consisting of more than \u2026","f":"/images/papers/database.png","th":0},{"t":"Pushing the Boundaries of Psychiatric Neuroimaging to Ground Diagnosis in Biology","h":"","a":["Saggar M.","Uddin L. Q."],"v":"eNeuro","y":"2019","w":false,"u":"/papers/saggar-eneuro/","s":"","ab":"To accurately detect, track progression of, and develop novel treatments for mental illnesses, a diagnostic framework is needed that is grounded in biological features. Here, we present the case for utilizing personalized neuroimaging, computational modeling, standardized computing, and ecologically valid neuroimaging to anchor psychiatric nosology in biology. There is a growing recognition that the boundaries of human neuroimaging data acquisition and analysis must be pushed to ground psychiatric diagnosis in \u2026","f":"/images/papers/saggar-eneuro1.png","th":2},{"t":"Thalamic and prefrontal GABA concentrations but not GABA A receptor densities are altered in high-functioning adults with autism spectrum disorder","h":"","a":["Fung L.K.","Flores R.E.","Gu M.","Sun K.L.","James D.","Schuck R.K.","Jo B.","Park J.H.","Lee B.C.","Jung J.H.","Kim S.E.","Saggar M.","Sacchet M.D.","Warnock G.","Khalighi M.M.","Spielman D.","Chin F.T.","Hardan A.Y."],"v":"Molecular Psychiatry","y":"2020","w":false,"u":"/papers/fung-pet/","s":"","ab":"The gamma aminobutyric acid (GABA) neurotransmission system has been implicated in autism spectrum disorder (ASD). Molecular neuroimaging studies incorporating simultaneous acquisitions of GABA concentrations and GABAA receptor densities can identify objective molecular markers in ASD. We measured both total GABAA receptor densities by using [18F]flumazenil positron emission tomography ([18F]FMZ-PET) and GABA concentrations by using proton magnetic resonance spectroscopy (1H-MRS) in 28 adults with ASD and 29 age-matched typically developing (TD) \u2026","f":"/images/papers/fung-pet.png","th":2},{"t":"Mining the Role of Design Reflection and Associated Brain Dynamics in Creativity","h":"","a":["Sonalkar N.","Jahanikia S.","Xie H.","Geniesse C.","Ayub R.","Beaty R.","Saggar M."],"v":"Design Thinking Research","y":"2020","w":false,"u":"/papers/sonalkar-chapter/","s":"","ab":"Reflection\u2014the activity of reasoning through an action that has occurred\u2014has been shown to be of importance to the development of design expertise. Although design reflection has been widely studied previously, several gaps in the knowledge still exist. First, previous work in design reflection has been mostly limited to descriptive and prescriptive research, while very few researchers investigated the effect of design reflection on performance of individuals and teams. Second, previous \u2026","f":"/images/papers/sonalkar-chapter.png","th":4},{"t":"Finding the neural correlates of collaboration using a three-person fMRI hyperscanning paradigm.","h":"","a":["Xie H.","Karipidis I. I.","Howell A.","Schreier M.","Sheau K. E.","Manchanda M. K.","\u2026","Saggar M."],"v":"PNAS","y":"2020","w":false,"u":"/papers/xie-hyperscan/","s":"","ab":"Humans have an extraordinary ability to interact and cooperate with others. Despite the social and evolutionary significance of collaboration, research on finding its neural correlates has been limited partly due to restrictions on the simultaneous neuroimaging of more than one participant (also known as hyperscanning). Several studies have used dyadic fMRI hyperscanning to examine the interaction between two participants. However, to our knowledge, no study to date has aimed at \u2026","f":"/images/papers/hyperscan.png","th":4},{"t":"Spontaneous and deliberate modes of creativity - Multitask eigen-connectivity analysis captures latent cognitive modes during creative thinking","h":"","a":["Xie H.","Beaty R. E.","Jahanikia S.","Geniesse C.","Sonalkar N. S.","Saggar M."],"v":"NeuroImage","y":"2021","w":false,"u":"/papers/xie-cme/","s":"","ab":"Despite substantial progress in the quest of demystifying the brain basis of creativity, several questions remain open. One such issue concerns the relationship between two latent cognitive modes during creative thinking, i.e., deliberate goal-directed cognition and spontaneous thought generation. Although an interplay between deliberate and spontaneous thinking is often implicated in the creativity literature (e.g., dual-process models), a bottom-up data-driven validation of the cognitive processes associated with creative thinking is \u2026","f":"/images/papers/cme-creativity.png","th":4},{"t":"Creativity and the brain An editorial introduction to the special issue on the neuroscience of creativity.","h":"","a":["Saggar M.","Volle E.","Uddin L. Q.","Chrysikou E. G.","Green A. E."],"v":"NeuroImage","y":"2021","w":false,"u":"/papers/ni-editorial/","s":"","ab":"The creative ability of the human brain, among the newest products of 3.8 billion years of evolution on Earth, may be humanity's most identity-defining feature in the age of artificial intelligence. Many of the most complex things humans do are now done\u2014or soon will be done \u2014far better by computers. Creativity projects to be the greatest exception. There has never been more widespread recognition that understanding and fostering human creativity \u2026","f":"/images/papers/ni-editorial.png","th":4},{"t":"NeuroDesign From Neuroscience Research to Design Thinking Practice.","h":"","a":["Auernhammer J.","Sonalkar N.","Saggar M."],"v":"Design Thinking Research","y":"2021","w":false,"u":"/papers/jan-chapter/","s":"","ab":"There is an increasing use of neuroscience research methods to understand the neural basis of design activity. The use of Neuroscience research tools such as fMRI, EEG and fNIRS presents a new and insightful approach to potentially understand the neurocognitive processes underlying design thinking at the level of individual designers as well as teams. However, the results from neuroscience research while insightful are rarely directly applied to design practice. In \u2026","f":"/images/papers/jan-chapter.png","th":4},{"t":"Thalamocortical connectivity is associated with autism symptoms in high-functioning adults with autism and typically developing adults.","h":"","a":["Ayub R.","Sun K. L.","Flores R. E.","Lam V. T.","Jo B.","Saggar M.","Fung L. K."],"v":"Translational Psychiatry","y":"2021","w":false,"u":"/papers/rafi-rsfmri/","s":"","ab":"Alterations in sensorimotor functions are common in individuals with autism spectrum disorder (ASD). Such aberrations suggest the involvement of the thalamus due to its key role in modulating sensorimotor signaling in the cortex. Although previous research has linked atypical thalamocortical connectivity with ASD, investigations of this association in high-functioning adults with autism spectrum disorder (HFASD) are lacking. Here, for the first time, we investigated the resting-state functional connectivity of the \u2026","f":"/images/papers/asd-rsfmri.png","th":2},{"t":"Simplicial and topological descriptions of human brain dynamics.","h":"","a":["Billings J.","Saggar M.","Hlinka J.","Keilholz S.","Petri G."],"v":"Network Neuroscience","y":"2021","w":false,"u":"/papers/petri-netneu/","s":"","ab":"While brain imaging tools like functional magnetic resonance imaging (fMRI) afford measurements of whole-brain activity, it remains unclear how best to interpret patterns found amid the data\u2019s apparent self-organization. To clarify how patterns of brain activity support brain function, one might identify metric spaces that optimally distinguish brain states across experimentally defined conditions. Therefore, the present study considers the relative capacities of several metric spaces to disambiguate experimentally defined brain \u2026","f":"/images/papers/petri-netneu.png","th":0},{"t":"Altered canonical and striatal-frontal resting state functional connectivity in children with pathogenic variants in the Ras/mitogen-activated protein kinase pathway","h":"","a":["Bruno J.","Shrestha S.","Reiss A.","Saggar M.","Green T."],"v":"Molecular Psychiatry","y":"2022","w":false,"u":"/papers/bruno-rr/","s":"","ab":"Mounting evidence supports the role of the Ras/mitogen-activated protein kinase (Ras/MAPK) pathway in neurodevelopmental disorders. Here, the authors used a genetics-first approach to examine how Ras/MAPK pathogenic variants affect the functional organization of the brain and cognitive phenotypes including weaknesses in attention and inhibition. Functional MRI was used to examine resting state functional connectivity (RSFC) in association with Ras/MAPK pathogenic variants in children with Noonan syndrome (NS). Participants (age 4-12 \u2026","f":"/images/papers/bruno-rr.png","th":5},{"t":"NeuMapper - A scalable computational framework for multiscale exploration of the brains dynamical organization","h":"","a":["Geniesse C.","Chowdhury S.","Saggar M."],"v":"Network Neuroscience","y":"2022","w":false,"u":"/papers/geniesse-neumapper/","s":"","ab":"For better translational outcomes researchers and clinicians alike demand novel tools to distil complex neuroimaging data into simple yet behaviorally relevant representations at the single-participant level. Recently, the Mapper approach from topological data analysis (TDA) has been successfully applied on noninvasive human neuroimaging data to characterize the entire dynamical landscape of whole-brain configurations at the individual level without requiring any spatiotemporal averaging at the outset. Despite promising results, initial applications \u2026","f":"/images/papers/geniesse-neumapper.png","th":0},{"t":"Neural resources shift under Methylphenidate a computational approach to examine anxiety-cognition interplay","h":"","a":["Saggar M.","Bruno J.","Gaillard C.","Claudino L.","Ernst M."],"v":"NeuroImage","y":"2022","w":false,"u":"/papers/saggar-mph/","s":"","ab":"The reciprocal interplay between anxiety and cognition is well documented. Anxiety negatively impacts cognition, while cognitive engagement can down-regulate anxiety. The brain mechanisms and dynamics underlying such interplay are not fully understood. To study this question, we experimentally and orthogonally manipulated anxiety (using a threat of shock paradigm) and cognition (using methylphenidate; MPH). The effects of these manipulations on the brain and behavior were evaluated in 50 healthy participants (25 \u2026","f":"/images/papers/saggar-mph.png","th":0},{"t":"Dysfunctional cortical gradient topography in treatment resistant major depression","h":"","a":["Pasquini L. Fryer S.L.","Eisendrath S.J.","Segal Z.V.","Lee A.J.","Brown J.A.","Saggar M.","Mathalon D.H."],"v":"Biological Psychiatry Cognitive Neuroscience and Neuroimaging","y":"2022","w":false,"u":"/papers/lorenzo-trd/","s":"","ab":"Background: Treatment-Resistant Depression (TRD) refers to patients with major depressive disorder who do not remit after two or more antidepressant trials. TRD is common and highly debilitating, but its neurobiological basis remains poorly understood. Recent neuroimaging studies have revealed cortical connectivity gradients that dissociate primary sensorimotor areas from higher-order associative cortices. This fundamental topography determines cortical information flow and is affected by psychiatric disorders. We examined how TRD impacts this \u2026","f":"/images/papers/lorenzo-trd.png","th":2},{"t":"Cross-attractor repertoire provides new perspective on structure-function relationship in the brain","h":"","a":["Zhang M.","Sun Y.","Saggar M."],"v":"NeuroImage","y":"2022","w":false,"u":"/papers/zhang-w3c/","s":"","ab":"The brain exhibits complex intrinsic dynamics, i.e., spontaneously arising activity patterns without any external inputs or tasks. Such intrinsic dynamics and their alteration are thought to play crucial roles in typical as well as atypical cognitive functioning. Linking the ever-changing intrinsic dynamics to the rather static anatomy is a challenging endeavor. Dynamical systems models are important tools for understanding how structure and function are linked in the brain. Here, we \u2026","f":"/images/papers/zhang-w3c.png","th":1,"ps":2020},{"t":"Brief intensive social gaze training reorganizes functional brain connectivity in boys with fragile X syndrome","h":"","a":["Saggar M.","Bruno J.","Hall S."],"v":"Cerebral Cortex","y":"2022","w":false,"u":"/papers/saggar-fxs-cpm/","s":"","ab":"Boys with fragile X syndrome (FXS), the leading known genetic cause of autism spectrum disorder (ASD), demonstrate significant impairments in social gaze and associated weaknesses in communication, social interaction, and other areas of adaptive functioning. Little is known, however, concerning the impact of behavioral treatments for these behaviors on functional brain connectivity in this population. As part of a larger study, boys with FXS (mean age 13.23 +/- 2.31 years) \u2026","f":"/images/papers/saggar-fxs-2.png","th":5},{"t":"Temporal Mapper transition networks in simulated and real neural dynamics","h":"","a":["Zhang M.","Chowdhury S.","Saggar M."],"v":"Network Neuroscience","y":"2022","w":false,"u":"/papers/tmapper/","s":"","ab":"Characterizing large-scale dynamic organization of the brain relies on both data-driven approaches and mechanistic modeling, which demands a low vs. high level of prior knowledge and assumptions about how constituents of the brain interact. However, the conceptual translation between the two is not straightforward. The present work aims to provide a bridge between data-driven and mechanistic modeling. We conceptualize brain dynamics as a complex landscape that is continuously modulated by \u2026","f":"/images/papers/tmapper.png","th":0},{"t":"Precision dynamical mapping using topological data analysis reveals a hub-like transition state at rest","h":"","a":["Saggar M.","Shine J.M.","Liegeois R.","Dosenbach N.U.F.","Fair D."],"v":"Nature Communications","y":"2022","w":false,"u":"/papers/saggar-tda-msc/","s":"","ab":"In the absence of external stimuli, neural activity continuously evolves from one configuration to another. Whether these transitions or explorations follow some underlying arrangement or lack a predictable ordered plan remains to be determined. Here, using fMRI data from highly sampled individuals (~5 hours of resting-state data per individual), we aimed to reveal the rules that govern transitions in brain activity at rest. Our Topological Data Analysis based Mapper approach \u2026","f":"/images/papers/saggar-msc.png","th":0},{"t":"Dynamic autonomic nervous system states arise during emotions and manifest in basal physiology","h":"","a":["Pasquini L.","Noohi F.","Veziris C. R.","Kosik E. L.","Holley S. R.","Lee A.","\u2026","Saggar M.","Seeley W.","Sturm V. E."],"v":"Psychophysiology","y":"2022","w":false,"u":"/papers/lorenzo-ans/","s":"","ab":"The outflow of the autonomic nervous system (ANS) is continuous and dynamic, but its functional organization is not well understood. Whether ANS patterns accompany emotions, or arise in basal physiology, remain unsettled questions in the field. Here, we searched for brief ANS patterns amidst continuous, multichannel physiological recordings in 45 healthy older adults. Participants completed an emotional reactivity task in which they viewed video clips that elicited a target emotion \u2026","f":"/images/papers/lorenzo-ans.png","th":0},{"t":"Current opinions on the present and future use of functional near-infrared spectroscopy in psychiatry","h":"","a":["Li R.","Hosseini H.","Saggar M.","Balters S.C.","Reiss A.L."],"v":"NeuroPhotonics","y":"2023","w":false,"u":"/papers/rihui-fnirs/","s":"","ab":"Functional near-infrared spectroscopy (fNIRS) is an optical imaging technique for assessing human brain activity by noninvasively measuring the fluctuation of cerebral oxygenated- and deoxygenated-hemoglobin concentrations associated with neuronal activity. Owing to its superior mobility, low cost, and good tolerance for motion, the past few decades have witnessed a rapid increase in the research and clinical use of fNIRS in a variety of psychiatric disorders. In this perspective article, we first \u2026","f":"/images/papers/rihui-fnirs.png","th":2},{"t":"Development of top-down cortical propagations in youth","h":"","a":["Pines A.","Keller A.S.","Larsen B.","Bertolero M.","Ashourvan A.","Bassett D.S.","Cieslak M.","Covitz S.","Fan Y.","Feczko E.","Houghton A.","Rueter A.R.","Saggar M.","Shafiei G.","Tapera T.M.","Vogel J.","Weinstein S.M.","Shinohara R.T.","Williams L.M.","Fair D.A.","Satterthwaite T.D."],"v":"Neuron","y":"2023","w":false,"u":"/papers/pines-neuron/","s":"","ab":"Hierarchical processing requires activity propagating between higher- and lower-order cortical areas. However, functional neuroimaging studies have chiefly quantified fluctuations within regions over time rather than propagations occurring over space. Here, we leverage advances in neuroimaging and computer vision to track cortical activity propagations in a large sample of youth (n = 388). We delineate cortical propagations that systematically ascend and descend a cortical hierarchy in all individuals in our developmental \u2026","f":"/images/papers/pines.png","th":5},{"t":"Network effects of Stanford Neuromodulation Therapy (SNT) in treatment-resistant major depressive disorder a randomized, controlled trial","h":"","a":["Batail J.M.","Xiao X.","Azeez A.","Tischler C.","Kratter I.H.","Bishop J.H.","Saggar M.","Williams N.R."],"v":"Translational Psychiatry","y":"2023","w":false,"u":"/papers/snt-tp/","s":"","ab":"Here, we investigated the brain functional connectivity (FC) changes following a novel accelerated theta burst stimulation protocol known as Stanford Neuromodulation Therapy (SNT) which demonstrated significant antidepressant efficacy in treatment-resistant depression (TRD). In a sample of 24 patients (12 active and 12 sham), active stimulation was associated with significant pre- and post-treatment modulation of three FC pairs, involving the default mode network (DMN), amygdala, salience network (SN) and striatum. The \u2026","f":"/images/papers/snt.png","th":2},{"t":"Brain mitochondrial diversity and network organization predict anxiety-like behavior in male mice","h":"","a":["Rosenberg A.","Saggar M.","Rogu P.","Sandi C.","Dumitriu D.","Anacker C.","Picard M."],"v":"Nature Communications","y":"2023","w":false,"u":"/papers/mito-brain/","s":"","ab":"The brain and behavior are under energetic constraints, limited by mitochondrial energy transformation capacity. However, the mitochondria-behavior relationship has not been systematically studied on a brain-wide scale. Here we examined the association between multiple features of mitochondrial respiratory chain capacity and stress-related behaviors in male mice with diverse behavioral phenotypes. Miniaturized assays of mitochondrial respiratory chain enzyme activities and mitochondrial DNA (mtDNA) content were deployed on 571 samples across 17 \u2026","f":"/images/papers/mito-brain.png","th":5,"ps":2021},{"t":"Cross-attractor modeling of resting-state functional connectivity in psychiatric disorders","h":"","a":["Sun Y.","Zhang M.","Saggar M."],"v":"NeuroImage","y":"2023","w":false,"u":"/papers/sun-ucla/","s":"","ab":"Resting-state functional connectivity (RSFC) is altered across various psychiatric disorders. Brain network modeling (BNM) has the potential to reveal the neurobiological underpinnings of such abnormalities by dynamically modeling the structure-function relationship and examining biologically relevant parameters after fitting the models with real data. Although innovative BNM approaches have been developed, two main issues need to be further addressed. First, previous BNM approaches are largely limited to simulating noise-driven dynamics near \u2026","f":"/images/papers/sun-ucla1.png","th":1,"ps":2022},{"t":"NeuroDesign - Greater than the Sum of Its Parts","h":"","a":["Auernhammer J.","Bruno J.","Booras A.","McIntyre C.","Hasegan D.","Saggar M."],"v":"Springer","y":"2023","w":false,"u":"/papers/jan-neurodesign/","s":"","ab":"This chapter outlines the recent developments, such as neuroscience on design, design neurocognition, and NeuroDesign, in the intersection of neuroscience and design. This intersection of diverse disciplines, including psychology, neurophysiology, engineering, interaction design, and architecture, provides various opportunities and challenges to advance areas, such as design thinking, neurotechnology, embodied artificial intelligence (AI), and human-centered AI. We outline some of the opportunities and challenges with several examples, such as methodological and \u2026","f":"/images/papers/neurodesign.png","th":4},{"t":"The control costs of human brain dynamics","h":"","a":["Ceballos E.G.","Luppi A.I.","Castrillon G.","Saggar M.","Misic B.","Riedl V."],"v":"Network Neuroscience","y":"2024","w":false,"u":"/papers/eric/","s":"","ab":"The human brain is a complex system with high metabolic demands and extensive connectivity that requires control to balance energy consumption and functional efficiency over time. How this control is manifested on a whole-brain scale is largely unexplored, particularly what the associated costs are. Using the network control theory, here, we introduce a novel concept, time-averaged control energy (TCE), to quantify the cost of controlling human brain dynamics at rest \u2026","f":"/images/papers/eric-cost.png","th":0},{"t":"Densely sampled stimulus-response map of human cortex with single pulse TMS-EEG and its relation to whole brain neuroimaging measures","h":"","a":["Sun Y.","Lucas M. V.","Cline C. C.","Menezes M. C.","Kim S.","Badami F. S.","Narayan M.","Wu W.","Daskalakis Z. J.","Etkin A.","Saggar M."],"v":"BioRxiv","y":"2024","w":true,"u":"/papers/yinming-dense/","s":"","ab":"Large-scale networks underpin brain functions. How such networks respond to focal stimulation can help decipher complex brain processes and optimize brain stimulation treatments. To map such stimulation-response patterns across the brain non-invasively, we recorded concurrent EEG responses from single-pulse transcranial magnetic stimulation (i.e., TMS-EEG) from over 100 cortical regions with two orthogonal coil orientations from one densely-sampled individual. We also acquired Human Connectome Project (HCP)-styled diffusion imaging scans (six), resting- \u2026","f":"/images/papers/yinming-dense.png","th":2},{"t":"Increased anti-correlation between the left dorsolateral prefrontal cortex and the default mode network following Stanford Neuromodulation Therapy (SNT) analysis of a double-blinded, randomized, sham-controlled trial","h":"","a":["Gajawelli N.","Geoly A. D.","Batail JM","Xiao X.","Maron-Katz A.","Cole E.","Azeez A.","Kratter I.H.","Saggar M.","Williams N.R."],"v":"Mental Health Research","y":"2024","w":false,"u":"/papers/niharika-atbs/","s":"","ab":"SNT is a high-dose accelerated intermittent theta-burst stimulation (iTBS) protocol coupled with functional-connectivity-guided targeting that is an efficacious and rapid-acting therapy for treatment-resistant depression (TRD). We used resting-state functional MRI (fMRI) data from a double-blinded sham-controlled randomized controlled trial1 to reveal the neural correlates of SNT-based symptom improvement. Neurobehavioral data were acquired at baseline, post-treatment, and 1-month follow-up. Our primary analytic objective was to investigate changes in seed-based functional connectivity \u2026","f":"/images/papers/niharika-atbs.png","th":2},{"t":"Deconstructing the Mapper algorithm to extract richer topological and temporal features from functional neuroimaging data","h":"","a":["Hasegan D.","Geniesse C.","Chowdhury S.","Saggar M."],"v":"Network Neuroscience","y":"2024","w":false,"u":"/papers/demapper/","s":"","ab":"Capturing and tracking large-scale brain activity dynamics holds the potential to deepen our understanding of cognition. Previously, tools from Topological Data Analysis, especially Mapper, have been successfully used to mine brain activity dynamics at the highest spatiotemporal resolutions. Even though it is a relatively established tool within the field of Topological Data Analysis, Mapper results are highly impacted by parameter selection. Given that non-invasive human neuroimaging data (e.g., from fMRI) \u2026","f":"/images/papers/demapper.png","th":0},{"t":"A Data-Driven Latent Variable Approach to Validating the Research Domain Criteria Framework","h":"","a":["Quah S.K.L.","Jo B.","Geniesse C.","Uddin L.Q.","Mumford J.A.","Barch D.M.","Fair D.A.","Gotlib I.H.","Poldrack R.A.","Saggar M."],"v":"Nature Communications","y":"2025","w":false,"u":"/papers/rdoc-valid/","s":"","ab":"Despite the widespread use of the Research Domain Criteria (RDoC) framework in psychiatry and neuroscience, recent studies suggest that the RDoC is insufficiently specific or excessively broad relative to the underlying brain circuitry it seeks to elucidate. To address these concerns, we employ a latent variable approach using bifactor analysis. We examine 84 whole-brain task-based fMRI (tfMRI) activation maps from 19 studies with 6192 participants. A curated subset of 37 \u2026","f":"/images/papers/shaun-rdoc.png","th":2},{"t":"Quantitative T1 mapping indicates elevated white matter myelin in children with RASopathies","h":"","a":["Plank J.R.","Gozdas E.","Bruno J.","McGhee C.A.","Wu H.","Raman M.M.","Saggar M.","Green G."],"v":"Biological Psychiatry","y":"2025","w":false,"u":"/papers/tamar-julia/","s":"","ab":"Background: Evidence suggests pathological roles of myelination in neurodevelopmental disorders, but our understanding is limited. We investigated quantitative T1 mapping (QT1) as a clinically feasible tool for measuring myelination in children with neurodevelopmental disorders of the RAS-MAPK signaling pathway (RASopathies). Methods: We collected QT1, diffusion-weighted, and structural MRI scans from 72 children (49 RASopathies, 23 typical developing (TD)). QT1 measures of myelin content included the macromolecular tissue volume (MTV) in \u2026","f":"/images/papers/julia-tamar.png","th":5},{"t":"Revealing Changes in Linear and Nonlinear Functional Connectivity After Psilocybin and Escitalopram Treatment in Patients with Depression","h":"","a":["Quah S.K.L.","Glick C.","Roseman L.","Pasquini L.","Carhart-Harris R.L.","Saggar M."],"v":"BioRxiv","y":"2025","w":true,"u":"/papers/shaun-psy/","s":"","ab":"Major Depressive Disorder (MDD) is typically characterized by altered linear functional connectivity (FC) across large-scale brain networks. Yet, it is unclear whether similar alterations are observed when nonlinear FC is examined. This study investigated how antidepressant treatment (i.e., psilocybin and escitalopram) modulates both linear FC and nonlinear FC in individuals with MDD. Here, we focused specifically on five key canonical brain networks: the Default Mode Network (DMN), Frontoparietal Network (FPN) \u2026","f":"/images/papers/shaun-psi.png","th":3},{"t":"A data-driven approach exploring the entrepreneurialmanagerial spectrum","h":"","a":["Booras A.","Auernhammer J.","Monlux K.","Bruno J.","Jahanikia S.","Xie H.","Sonalkar N.","Saggar M."],"v":"Frontiers in Organizational Psychology","y":"2025","w":false,"u":"/papers/ent-mgr/","s":"","ab":"Entrepreneurs are responsible for starting new ventures, often with high risk and innovation, while managers oversee existing organizations, optimize operations, and achieve predefined goals. Although frequently seen as a dichotomy, entrepreneurs and managers share responsibilities for building and sustaining a business, and hence, this could also be studied as a spectrum. Previous research has individually examined specific aspects of entrepreneurial (vs managerial) work, but limited studies have examined their effects \u2026","f":"/images/papers/ent-mgr.png","th":4},{"t":"Artificial Intelligence in Obsessive-Compulsive Disorder - A Systematic Review","h":"","a":["Kim J.","Pacheco J.P.G.","Golden A.","Aboujaoude E.","Roessel P.","Gandhi A.","Mukunda P.","Avanesyan T.","Xue H.","Adeli E.","Kim J.P.","Saggar M.","Stirman S.W.","Kuhn E.","Supekar K.","Pohl K.M.","Rodriguez C.I."],"v":"Current Treatment Options in Psychiatry","y":"2025","w":false,"u":"/papers/ai-ocd/","s":"","ab":"Purpose of Review Obsessive-compulsive disorder (OCD) is a chronic and disabling condition, often leading to significant functional impairments. Despite its early onset, there is an average delay of 17 years from symptom onset to diagnosis and treatment, resulting in poorer outcomes. This systematic review aims to synthesize current findings on the application of AI in OCD, highlighting opportunities for early symptom detection, scalable therapy training, clinical decision support, novel therapeutics \u2026","f":"/images/papers/ai-ocd.png","th":2},{"t":"The topological architecture of brain identity","h":"","a":["Poetto S.","Merritt H.","Santoro A.","Rabuffo G.","Battaglia D.A.","Vaccarino F.","Saggar M.","Brovelli A.","Petri G."],"v":"BioRxiv","y":"2025","w":true,"u":"/papers/scaffold/","s":"","ab":"Accurately identifying individuals from brain activity --functional fingerprinting-- is a powerful tool for understanding individual variability and detecting brain disorders. Most current approaches rely on functional connectivity (FC), which measures pairwise correlations between brain regions. However, FC is limited in capturing the higher-order, multiscale structure of brain organization. Here, we propose a novel fingerprinting method based on homological scaffolds, a topological representation derived from persistent homology of resting-state fMRI data \u2026","f":"/images/papers/scaffold.png","th":0},{"t":"Concurrent single-pulse TMS-fMRI dataset to reveal the causal connectome in healthy and patient populations","h":"","a":["Glick C.","Gajawelli N.","Sun Y.","Badami F.","Saggar M.","Etkin A."],"v":"Scientific Data","y":"2025","w":false,"u":"/papers/sptms/","s":"","ab":"Neuroimaging and cognitive neuroscience studies have identified neural circuits linked to anxiety, mood, and trauma-related symptoms and focused on their interaction with the medial prefrontal default mode circuitry. Despite these advances, developing new neuromodulatory treatments based on neurocircuitry remains challenging. It remains unclear which nodes within and controlling these circuits are affected and how their impairment is connected to psychiatric symptoms. Concurrent single-pulse (sp) TMS/fMRI offers a promising approach to \u2026","f":"/images/papers/sptmsfmri.png","th":2},{"t":"Magnesium\u2013ibogaine therapy effects on cortical oscillations and neural complexity in veterans with traumatic brain injury","h":"","a":["Lissemore J.I.","Chaiken A.","Cherian K.N.","Buchanan D.","Espil F.","Keynan J.N.","Sridhar M.","Rolle C.E.","Saggar M.","Keller C.J.","Williams N."],"v":"Nature Mental Health","y":"2025","w":false,"u":"/papers/ibogaine/","s":"","ab":"Traumatic brain injury can lead to chronic psychiatric and cognitive symptoms, coupled with changes to the nature of cortical oscillations and neural complexity. Treatment with magnesium\u2013ibogaine was recently found to improve the sequelae of traumatic brain injury, yet the effects of ibogaine on human cortical oscillations and complexity are unknown. Resting-state electroencephalography was performed prospectively before, 3.5 days after and 1 month after magnesium\u2013ibogaine therapy in an observational, open-label study \u2026","f":"/images/papers/ibogaine.png","th":3},{"t":"The Role of Meditation in Coping with Stress during the COVID-19 Lockdown A Cross-sectional Study of Undergraduates in India","h":"","a":["Munjal P.","Khurana N.","Saggar M.","Kumar L."],"v":"Frontiers in Psychiatry","y":"2025","w":false,"u":"/papers/sos-covid/","s":"","ab":"Background: The COVID-19 pandemic significantly impacted mental health worldwide, particularly among college students. This study aimed to evaluate the effects of regular meditation practice on stress and well-being during the COVID-19 lockdown in college students from Delhi, India. Methods: Data were collected from April 22 to June 3, 2020. Participants included college students aged 18\u201326, divided into two groups: those with regular meditation practice and those without prior meditation experience \u2026","f":"/images/papers/sos-covid.png","th":3},{"t":"Refining RDoC Using Individual-Level Task fMRI Factor Models Reveals Reproducible Brain-wide Motifs","h":"","a":["Quah S.K.L.","Madsen S.","Pirzada S.","Jo B.","Uddin L.Q.","Mumford J.A.","Barch D.M.","Gotlib I.H.","Fair D.A.","Poldrack R.A.","Saggar M."],"v":"BioRxiv","y":"2025","w":true,"u":"/papers/rdoc-ind/","s":"","ab":"The Research Domain Criteria (RDoC) framework was introduced to guide psychiatric research using biologically grounded, dimensional constructs of mental function. However, its current hierarchical domain structure remains largely unvalidated against individual-level brain imaging data. Building on our prior group-level work showing that data-driven bifactor models outperform RDoC-based models, we applied a multi-stage validation framework to Human Connectome Project (HCP) task fMRI data to test whether individual-level, empirically derived models more \u2026","f":"/images/papers/shaun-rdoc-ind.png","th":2},{"t":"Topological data analysis reveals rigid brain-state dynamics during self-viewing in trait rumination","h":"","a":["Geniesse C.","Jahanikia S.","Xie H.","Sonalkar N.","Williams L.M.","Saggar M."],"v":"BioRxiv","y":"2025","w":true,"u":"/papers/caleb-sv-tda/","s":"","ab":"Rumination \u2014 repetitive, negatively valenced, self-focused thought \u2014 is a maladaptive cognitive style linked to emotional dysregulation and psychiatric risk. To investigate its neural underpinnings in a naturalistic context, we developed an fMRI paradigm in which participants observed and reflected on videos of their own past group-based problem-solving sessions, a naturalistic self-relevant context rarely examined in fMRI studies. Thirty-two adults were recorded during collaborative design-thinking tasks in triads. In a \u2026","f":"/images/papers/caleb-sv-tda.png","th":0},{"t":"Neural correlates of ibogaine Evidence from functional neuroimaging of military veterans","h":"","a":["Sridhar M.","Azeez A.","Geoly A.D.","Lissemore J.I.","Faerman A.","Cherian K.","Buchanan D.M.","Hunegnaw S.","Keynan J.N.","Kratter I.H.","Rolle C.","Saggar M.","Williams N.R."],"v":"Biological Psychiatry Cognitive Neuroscience and Neuroimaging","y":"2026","w":false,"u":"/papers/malvika-ibogaine/","s":"","ab":"Background: Ibogaine was recently found to result in significant functional improvements in treating the sequelae of traumatic brain injury (TBI) among Special Operations Forces veterans (SOVs). In the present article, we use multimodal neuroimaging to elucidate the neural correlates of ibogaine in 30 male SOVs who received ibogaine treatment. Methods: Arterial spin labeling and blood oxygen level-dependent functional magnetic resonance imaging data were collected before, immediately after ibogaine treatment, and \u2026","f":"/images/papers/malvika-ibogaine.png","th":3},{"t":"Increased cortical thickness and decreased brain age among special operations veterans with blast TBI after a magnesium-ibogaine protocol","h":"","a":["Geoly A.D.","Coetzee J.P.","Buchanan D.M.","Struckmann W.","Kim B.","Sridhar M.","Azeez A.","Lissemore J.I.","Cherian K.","Faerman A.","Keynan J.N.","Singal P.","Shanbour A.","Bandeira I.D.","Kratter I.H.","Adamson M.M.","Saggar M.","Rolle C.","Williams N.R."],"v":"iScience","y":"2026","w":false,"u":"/papers/john-ibogaine/","s":"","ab":"Background: Ibogaine is a psychoactive alkaloid with therapeutic potential which may promote neuroplasticity. Its effects on human brain morphometry are unknown. Methods: Thirty Special Operations Forces veterans with prior blast-induced TBI participated in an observational study in which they received ibogaine co-administered with magnesium. Structural MRIs were collected at baseline (n=25), initial post-treatment (n=25), and 1-month post (n=22). Longitudinal analyses assessed cortical thickness, subcortical volume, and predicted brain age (pBA) \u2026","f":"/images/papers/john-ibogaine.png","th":3},{"t":"A fully remote randomized controlled trial of an ultra-brief digital meditation intervention reduces internalizing symptoms","h":"","a":["Glick C.C.","Pirzada S.T.","Quah S.K.","Feldman S.","Enabulele I.","Madsen S.","Billimoria N.","Feldman S.","Bhatia R.","Spiegel D.","Saggar M."],"v":"medRxiv","y":"2026","w":true,"u":"/papers/glick-meditation/","s":"","ab":"Background: Scalable, low-burden behavioral interventions are needed to address rising subclinical mental health symptoms. However, few randomized controlled trials have evaluated ultra-brief, remotely delivered, meditation using multimodal outcome assessment under real-world conditions. Methods: We conducted a fully remote randomized controlled trial (ClinicalTrials.gov: NCT06014281) evaluating a focused-attention meditation intervention delivered via brief instructor training and independent daily practice. A total of 299 meditation-naive adults were randomized to immediate intervention or waitlist \u2026","f":"/images/papers/glick-meditation.png","th":3},{"t":"Efficient Deep Learning Models for Predicting Individualized Task Activation From Resting-State Functional Connectivity","h":"","a":["Madsen S.","Lee Y.","Quah S.K.L.","Uddin L.Q.","Mumford J.A.","Barch D.M.","Fair D.A.","Gotlib I.H.","Poldrack R.A.","Kuceyeski A.","Saggar M."],"v":"Human Brain Mapping","y":"2026","w":false,"u":"/papers/rdoc-dl-hbm/","s":"","ab":"Deep learning models have demonstrated the potential to predict task-evoked brain activation from resting-state functional magnetic resonance imaging, offering a pathway toward individualized brain mapping without requiring task-based data. In this study, we systematically evaluate architectural strategies for improving the efficiency and scalability of such models. Using data from the Human Connectome Project, we replicate the BrainSurfCNN framework and introduce two extensions: BrainSERF, which incorporates channel-wise attention through squeeze-and-excitation modules \u2026","f":"/images/papers/rdoc-dl.png","th":1},{"t":"Evolution With Purpose: Hierarchy-Informed Optimization of Whole-Brain Models","h":"","a":["Shahrzad H.","Gajawelli N.","Maile K.","Saggar M.","Miikkulainen R."],"v":"GECCO '26 (Genetic and Evolutionary Computation Conference)","y":"2026","w":false,"u":"/papers/hormoz-ec/","s":"","ab":"Evolutionary search is well suited for large-scale biophysical brain modeling, where many parameters with nonlinear interactions and no tractable gradients need to be optimized. Standard evolutionary approaches achieve an excellent fit to MRI data; however, among many possible such solutions, it finds ones that overfit to individual subjects and provide limited predictive power. This paper investigates whether guiding evolution with biological knowledge can help. Focusing on whole-brain Dynamic Mean Field \u2026","f":"/images/papers/hormoz-ec.png","th":1},{"t":"Dynamic Substates of the Default Mode Network Are Associated with Mystical Experiences and Clinical Outcomes after Magnesium-Ibogaine Treatment in Veterans with Traumatic Brain Injury","h":"","a":["Shinozuka K.","Olash C.","Han T.","Azeez A.","Sridhar M.","Geoly A.D.","Daye C.","Hunegnaw S.","Cherian K.N.","Keynan J.N.","Brown R.E.","Buchanan D.M.","Coetzee J.P.","Kratter I.H.","Airan R.D.","Arns M.","Adamson M.M.","Saggar M.","Rolle C."],"v":"medRxiv","y":"2026","w":true,"u":"/papers/dmn-ibogaine/","s":"","ab":"Preliminary evidence suggests that the combination of magnesium and ibogaine, an atypical psychedelic, may be a promising treatment for post-traumatic stress disorder (PTSD), opioid use disorder, and traumatic brain injury (TBI). The \u201cmystical\u201d experience elicited by ibogaine, which is characterized by feelings of awe, selflessness, and transcendence, is correlated with improvements in PTSD symptoms. Mystical experiences with other psychedelics are associated with acute decreases in the activity and connectivity of \u2026","f":"/images/papers/ken-ibogaine.png","th":3},{"t":"Neurophysiological signatures of Stanford Neuromodulation Therapy in treatment resistant depression","h":"","a":["Momi D.","Buchanan D.","Wada M.","Geoly A.D.","Johnson N.J.","Cole E.J.","Maron-Katz A.","Tischler C.","Cline C.C.","Pizzagalli D.A.","Saggar M.","Voineskos D.","Griffiths J.D.","Rolle C.E.","Keller C.J.","Williams N."],"v":"Molecular Psychiatry","y":"2026","w":false,"u":"/papers/snt-modeling/","s":"","ab":"Treatment-resistant depression (TRD) affects approximately 30% of patients with major depressive disorder. Stanford Neuromodulation Therapy (SNT), a high-dose intermittent theta-burst transcranial magnetic stimulation protocol, produces rapid antidepressant effects, but its neurophysiological mechanisms remain unclear. Here, we used longitudinal TMS-EEG to characterize the progressive neurophysiological changes induced by SNT, assess their site-specificity, and explore whether baseline neural markers are associated with clinical response. We conducted a double-blind, randomized, sham-controlled trial at \u2026","f":"/images/papers/snt-model.png","th":2},{"t":"Excitation-Inhibition Balance and Fronto-Limbic Connectivity Distinguish TMS Treatment Outcomes in Refractory Depression","h":"","a":["Momi D.","Wang Z.","Oveisi M.P.","Kadak K.","Bastiaens S.P.","Lissemore J.I.","Noda Y.","Downar J.","Rodriguez F.V.","Strafella R.","Daskalakis Z.J.","Zrenner C.","Zomorrodi R.","Rolle C.E.","Saggar M.","Williams N.","Keller C.J.","Blumberger D.M.","Voineskos D.","Griffiths J.D."],"v":"Biological Psychiatry","y":"2026","w":false,"u":"/papers/davide-itbs/","s":"","ab":"Depression affects over 350 million people worldwide, with treatment resistance occurring in up to 30% of cases. Intermittent theta burst stimulation (iTBS) targeting the left dorsolateral prefrontal cortex (DLPFC) has emerged as a promising intervention, yet the neurophysiological mechanisms determining which patients will respond remain poorly understood. Here, we combined transcranial magnetic stimulation with electroencephalography and whole-brain computational modeling to uncover the mechanistic basis of treatment efficacy in 90 patients \u2026","f":"/images/papers/davide-itbs.png","th":1},{"t":"Topology of brain-wide co-fluctuations distinguishes task states and shows associations with personality and behavioral symptoms","h":"","a":["Siu C.","Pirzada S.","Glick C.","Betzel R.","Petri G.","Manning J.R.","Williams L.","Saggar M."],"v":"Communications Biology","y":"2026","w":false,"u":"/papers/chunyin-edgetimeseries-mapper/","s":"","ab":"Functional connectivity in network neuroscience is traditionally characterized using time-averaged correlations between brain regions. While these summaries capture stable large-scale organization, they do not fully reflect the temporal structure of moment-to-moment co-fluctuations. We investigate how the order of co-fluctuation used to represent brain dynamics shapes the organization recovered from neural data. We compare three representations of fMRI dynamics: regional activation (node time series), pairwise co-fluctuations (edge time series), and higher-order \u2026","f":"/images/papers/chunyin-edgetimeseries-mapper.png","th":0},{"t":"Calibrating a brain foundation model to individual viewers","h":"","a":["Hauser R.","Kavak E.","Lee Y.-E.","Saggar M."],"v":"bioRxiv","y":"2026","w":true,"u":"/papers/brain-foundation-model/","s":"","ab":"Brain foundation models predict stimulus-evoked neural responses across individuals, but their capacity for personalization remains poorly understood. Here, we investigated how individual calibration data improve predictions of cortical responses to naturalistic movies using the pretrained multimodal model TRIBE v2. Across two cohorts (HCP, N = 174; Spacetop, N = 79), a population readout fitted to the frozen representation improved upon zero-shot predictions. Adding a participant-specific ridge correction (ridge personalization) improved \u2026","f":"/images/papers/raphael-tribe.png","th":0}],"links":[[1,4,0.145,"decision, computational model, model"],[1,72,0.15,"prediction, learning, accuracy"],[1,78,0.139,"model, accuracy, prediction"],[2,4,0.104,"visual, object, fully"],[2,62,0.113,"learning, significantly improve, machine learning"],[3,12,0.117,"model, training, generate"],[3,45,0.134,"dynamics, model, prior knowledge"],[3,47,0.114,"physiology, physiological, states"],[3,73,0.112,"biological, nonlinear, model"],[4,5,0.541,"priming, repetition, repetition priming"],[5,12,0.13,"computational, computational modeling, modeling"],[5,30,0.114,"neuroimaging, neuroimaging computational, computational modeling"],[6,12,0.494,"meditation, retreat, eeg"],[6,22,0.142,"eeg, cognition characterized, longitudinal"],[6,66,0.157,"meditation, frequency, practice"],[6,71,0.149,"meditation, controlled, reductions"],[7,11,0.133,"paradigm, fmri paradigm, neural"],[7,16,0.417,"social, gestures, nonsocial"],[7,33,0.223,"social, paradigm, revealing neural"],[8,21,0.156,"connectivity, intrinsic connectivity, increased connectivity"],[8,23,0.189,"ica, risk, analysis ica"],[8,49,0.115,"youth, functional, control"],[8,69,0.125,"left, functional, connectivity"],[9,10,0.505,"creativity, lcbp, ccbp"],[9,20,0.347,"lcbp, ccbp, creativity"],[9,25,0.153,"creativity, creative, training"],[10,16,0.123,"personality, extraversion, scores"],[10,20,0.343,"creativity, lcbp, ccbp"],[10,25,0.239,"creativity, creative, training"],[10,61,0.192,"personality, capacity, creative capacity"],[10,71,0.186,"intervention, randomized controlled, randomized"],[11,20,0.333,"figural, spontaneous, figural creativity"],[11,33,0.269,"drawing, paradigm, neural correlates"],[11,34,0.166,"spontaneous, creativity, creative"],[13,14,0.356,"syndrome, scanner, neural correlates"],[13,19,0.168,"behavior, female, male"],[13,51,0.124,"behavior, behaviors, male"],[13,69,0.154,"neural correlates, correlates, neural"],[14,18,0.255,"fxs, fragile, fragile syndrome"],[14,44,0.269,"fxs, fragile syndrome, fragile"],[15,17,0.186,"thickness, cortical thickness, morphology"],[15,18,0.275,"fxs, structural, networks"],[15,23,0.154,"networks, genetic, individuals"],[15,44,0.172,"fxs, fragile syndrome, fragile"],[15,52,0.17,"approaches, disorders, networks"],[15,59,0.114,"neurodevelopmental disorders, neurodevelopmental, td"],[16,33,0.123,"social, fmri, increased"],[17,21,0.158,"young, age, years"],[17,59,0.13,"matter, cortical, volume"],[17,70,0.264,"thickness, cortical thickness, cortical"],[18,44,0.27,"fxs, fragile, fragile syndrome"],[19,26,0.15,"neural behavioral, sex, right"],[19,31,0.146,"males, prefrontal, males females"],[19,33,0.203,"hyperscanning, task, neural"],[19,51,0.171,"male, behavior, signatures"],[20,25,0.193,"creativity, creative, training"],[20,26,0.194,"creativity, creative, creative thinking"],[20,34,0.196,"spontaneous, creative, creativity"],[21,37,0.146,"hyperconnectivity, developing, connectivity"],[21,39,0.322,"children, connectivity children, mean age"],[22,23,0.173,"adhd, hyperactivity disorder, hyperactivity"],[22,71,0.231,"randomized, controlled trial, randomized controlled"],[23,39,0.148,"attention, networks, connectivity"],[24,27,0.338,"dynamical, dynamical organization, topological data"],[24,38,0.163,"topological, space, whole-brain activity"],[24,40,0.3,"dynamical organization, dynamical, organization"],[24,46,0.22,"dynamical, topological data, data analysis"],[24,77,0.226,"co-fluctuations, organization, topological"],[25,32,0.147,"creativity, shown, creative"],[25,35,0.233,"creativity, innovation, enhance"],[25,61,0.146,"creative, innovation, creative capacity"],[26,34,0.247,"creative thinking, thinking, creativity"],[26,48,0.142,"fnirs, near-infrared spectroscopy, near-infrared"],[27,30,0.153,"neuroimaging, neuroimaging data, psychiatric"],[27,40,0.508,"neuroimaging data, neuroimaging, representations"],[27,41,0.148,"examine, tda, data analysis"],[27,57,0.215,"mapper, neuroimaging data, neuroimaging"],[28,52,0.143,"parameters, disorders, local"],[28,72,0.134,"models, model, functional connectivity"],[28,73,0.254,"parameters, optimization, evolutionary"],[30,40,0.224,"neuroimaging, psychiatric neuroimaging, boundaries"],[30,67,0.117,"psychiatric, neuroimaging, domains"],[31,37,0.401,"autism, asd, high-functioning adults"],[31,44,0.187,"asd, autism, spectrum disorder"],[32,36,0.136,"design, design thinking, thinking"],[32,53,0.15,"design, researchers, importance"],[32,68,0.181,"reflection, rumination, dynamics"],[34,58,0.117,"latent, data-driven, validation"],[35,36,0.156,"neuroscience, field, practice"],[35,53,0.182,"neuroscience, researchers, diverse"],[35,62,0.114,"artificial intelligence, artificial, intelligence"],[36,53,0.36,"neurodesign, design, neuroscience design"],[37,44,0.15,"asd, autism, connectivity"],[38,57,0.169,"topological, features, dynamics"],[38,77,0.175,"states, topological, dynamics"],[39,59,0.285,"children, neurodevelopmental disorders, neurodevelopmental"],[40,41,0.137,"computational, framework, mapper"],[41,68,0.182,"data analysis, conditions, engagement"],[42,50,0.25,"trd, major, network"],[42,60,0.225,"depression, network, patients"],[42,64,0.145,"anxiety, healthy controls, healthy"],[42,75,0.222,"depression, trd, treatment resistant"],[43,45,0.156,"dynamics, transitions, attractor"],[43,52,0.283,"cross-attractor, energy, modeling"],[43,54,0.165,"energy, costs, dynamics"],[45,46,0.25,"transition, transitions, state"],[45,52,0.191,"attractor, modeling, characterizing"],[45,54,0.136,"temporal, dynamics, transitions"],[45,57,0.282,"mapper, transition, temporal"],[45,73,0.12,"subjects, approaches, modeling"],[45,77,0.194,"time series, mapper, series"],[46,57,0.259,"transition, topological, topological data"],[46,67,0.165,"reveals, precision, topological"],[46,68,0.197,"analysis reveals, reveals, topological data"],[47,61,0.128,"emotional, emotions, dynamic"],[47,68,0.114,"period, emotional, states"],[48,52,0.101,"psychiatric disorders, psychiatric, disorders"],[49,54,0.138,"hierarchical, control, requires"],[49,55,0.144,"densely sampled, densely, sampled"],[50,56,0.555,"snt, fc, therapy snt"],[50,60,0.276,"fc, network, dmn"],[50,75,0.38,"snt, stanford, stanford neuromodulation"],[50,76,0.212,"treatment-resistant, stimulation, tms treatment"],[51,77,0.144,"brain-wide, associations, organization"],[52,64,0.118,"healthy controls, healthy, controls"],[53,62,0.146,"ai, artificial intelligence, opportunities"],[55,64,0.168,"single-pulse, concurrent, scans"],[55,67,0.117,"project hcp, community detection, applied"],[56,75,0.483,"snt, sgacc, active"],[56,76,0.201,"stimulation, depression, post-treatment"],[57,68,0.216,"mapper, topological, mapper algorithm"],[58,67,0.363,"rdoc, domain, rdoc framework"],[60,63,0.186,"fc, revealing, integration"],[62,66,0.108,"mental health, health, mental"],[62,71,0.144,"mental health, health, mental"],[63,72,0.182,"variability, accuracy, capturing"],[63,77,0.171,"topological, pairwise, organization"],[65,69,0.341,"ibogaine, veterans, effects ibogaine"],[65,70,0.225,"ibogaine, veterans, cortical"],[65,74,0.387,"ibogaine, traumatic injury, traumatic"],[66,71,0.22,"meditation, stress, mental health"],[67,72,0.161,"models, task, performance"],[67,77,0.224,"brain-wide, task, representations"],[67,78,0.149,"models, hcp, cohorts"],[68,77,0.188,"mapper, topological, dynamics"],[69,70,0.279,"ibogaine, veterans, special operations"],[69,74,0.301,"ibogaine, veterans, treatment"],[70,74,0.222,"magnesium-ibogaine, ibogaine, veterans"],[72,78,0.175,"accuracy, models, prediction"],[75,76,0.296,"depression, neurophysiological, treatment"]]}, CSS = "/* research-map styles. Everything sits under .rmap, so the map keeps its look on any page and leaves\n   the page alone. Change the colors here; theme colors are in themes.yaml. */\n.rmap { --rmap-ink: #3d4950; --rmap-muted: #636d73; --rmap-title: #222; --rmap-link: #800000;\n  --rmap-line: rgba(11, 79, 108, .10); --rmap-mat: #fff;\n  position: relative; margin: 6px 0 12px; color: var(--rmap-ink); line-height: 1.6; }\n.rmap *, .rmap *::before, .rmap *::after { box-sizing: border-box; }\n.rmap a { color: var(--rmap-link); text-decoration: none; }\n.rmap a:hover { text-decoration: underline; }\n.rmap-wrap { position: relative; }\n.rmap-row { position: relative; display: flex; align-items: center; gap: 28px; }  /* timeline: beside */\n.rmap-row > .rmap-wrap { min-width: 0; }\n.rmap-svg { width: 100%; height: auto; display: block; overflow: visible; margin: 0 auto; }\n.rmap-key { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 18px; color: var(--rmap-muted); font-size: 13px; margin: 6px 0 0; }\n.rmap-views a.rmap-on { color: var(--rmap-ink); font-weight: 600; }\n.rmap-key .rmap-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: var(--rmap-muted); border: 2px solid var(--rmap-muted); margin: 0 4px -1px 10px; }\n.rmap-key .rmap-dot:first-child { margin-left: 0; }\n.rmap-key .rmap-dot.rmap-hollow { background: #fff; }\n.rmap-link { stroke: #9aa9b1; stroke-opacity: 0; fill: none; transition: stroke-opacity .2s; }\n.rmap-node { cursor: pointer; transition: opacity .2s; outline: none; }\n.rmap-node circle { stroke-width: 2.4; transition: transform .18s ease-out; }\n.rmap-node.rmap-hot circle { transform: scale(1.6); }\n.rmap-node:focus-visible circle { stroke-width: 4; }\n.rmap-label { font-size: 13.5px; font-weight: 600; text-anchor: middle; paint-order: stroke; stroke: #fff; stroke-width: 5px; stroke-linejoin: round; transition: opacity .4s; cursor: pointer; }\n.rmap-label:hover { text-decoration: underline; text-underline-offset: 3px; }\n.rmap-halo { fill-opacity: .09; cursor: pointer; transition: fill-opacity .2s, opacity .4s; }\n.rmap-halo:hover { fill-opacity: .17; }\n.rmap-halo { stroke-opacity: 0; }\n/* layout: overlap: each circle drawn with a thin edge, so the overlaps read */\n.rmap-venn .rmap-halo { fill-opacity: .1; stroke-opacity: .35; stroke-width: 1.2; }\n.rmap-venn .rmap-halo:hover { fill-opacity: .17; }\n.rmap-halo.rmap-held, .rmap-venn .rmap-halo.rmap-held { fill-opacity: .22; }\n.rmap-svg.rmap-grabbing, .rmap-svg.rmap-grabbing * { cursor: grabbing !important; -webkit-user-select: none; user-select: none; }\n/* the year a published paper first came out (posted:), shown on the timeline while you point at it */\n.rmap-ghost { pointer-events: none; }\n.rmap-ghost path { fill: none; stroke-width: 1.8; stroke-opacity: .8; }\n.rmap-ghost circle { fill: #fff; stroke-width: 2.4; stroke-dasharray: 3 2.4; }\n.rmap-band { fill: none; stroke: #c3cdd2; stroke-opacity: .7; stroke-linecap: round; pointer-events: none; }\n.rmap-bands { transition: opacity .4s; }\n.rmap-hover { font-size: 15px; fill: var(--rmap-ink); paint-order: stroke; stroke: #fff; stroke-width: 4px; stroke-linejoin: round; pointer-events: none; }\n.rmap-axis { opacity: 0; transition: opacity .4s; pointer-events: none; }\n.rmap-axis line { stroke: var(--rmap-line); }\n.rmap-axis .rmap-lane { font-size: 15px; font-weight: 600; text-anchor: end; dominant-baseline: middle; }\n.rmap-axis .rmap-year { font-size: 14.5px; fill: var(--rmap-muted); text-anchor: middle; }\n.rmap-axis .rmap-year-side { font-size: 12px; }\n.rmap-axis .rmap-lane-top { text-anchor: middle; dominant-baseline: auto; font-size: 12.5px; }\n.rmap-axis .rmap-year-side { text-anchor: end; }\n/* pointing at a dot, or showing one theme, dims the rest */\n.rmap-svg.rmap-dim .rmap-bands { opacity: .25; }\n.rmap-svg.rmap-dim .rmap-halo { opacity: .5; }\n.rmap-svg.rmap-dim .rmap-node { opacity: .2; }\n.rmap-svg.rmap-dim .rmap-node.rmap-on { opacity: 1; }\n.rmap-svg.rmap-dim .rmap-link.rmap-on { stroke-opacity: .85; stroke: #56656d; }\n.rmap-svg.rmap-dim .rmap-label { opacity: .35; }\n.rmap-svg.rmap-dim .rmap-label.rmap-on { opacity: 1; }\n/* the timeline hides the bubbles, bands and theme names */\n.rmap-svg.rmap-time .rmap-halos, .rmap-svg.rmap-time .rmap-bands { opacity: 0; pointer-events: none; }\n.rmap-svg.rmap-time .rmap-axis { opacity: 1; }\n.rmap-svg.rmap-time .rmap-label, .rmap-svg.rmap-time.rmap-dim .rmap-label { opacity: 0; pointer-events: none; }\n/* layout: network: each theme a solid hub with its name inside; each paper on a line from its hub, a few\n   words under its dot; a dotted line to another theme shows after a click on the paper or on a hub */\n.rmap-net .rmap-halo { fill-opacity: 1; }\n.rmap-net .rmap-halo:hover { fill-opacity: .86; }\n.rmap-net .rmap-halo.rmap-held { fill-opacity: .8; }\n.rmap-label.rmap-in { stroke: none; pointer-events: none; }\n.rmap-label.rmap-in:hover { text-decoration: none; }\n.rmap-spokes { pointer-events: none; transition: opacity .4s; }\n.rmap-spoke path { fill: none; stroke-linecap: round; transition: opacity .2s; }\n.rmap-spoke .rmap-main { stroke-width: 2.4; stroke-opacity: .55; }\n.rmap-spoke .rmap-also { stroke-width: 1.6; stroke-dasharray: 2 5; opacity: 0; }\n.rmap-spoke.rmap-open .rmap-also { opacity: 1; }\n.rmap-name { font-size: 11.5px; fill: var(--rmap-ink); text-anchor: middle; paint-order: stroke; stroke: #fff; stroke-width: 3px; stroke-linejoin: round; transition: opacity .3s; }\n.rmap-svg.rmap-dim .rmap-spoke { opacity: .15; }\n.rmap-svg.rmap-dim .rmap-spoke.rmap-on { opacity: 1; }\n.rmap-svg.rmap-dim .rmap-spoke.rmap-on .rmap-main { stroke-opacity: .9; }\n.rmap-svg.rmap-net.rmap-dim .rmap-halo { opacity: .4; }\n.rmap-svg.rmap-net.rmap-dim .rmap-halo.rmap-on { opacity: 1; }\n.rmap-svg.rmap-net.rmap-dim .rmap-label.rmap-in { opacity: 1; }\n.rmap-svg.rmap-time .rmap-spokes, .rmap-svg.rmap-time .rmap-name { opacity: 0; pointer-events: none; }\n/* where: buttons above the map; the papers set elsewhere fade, unless you point at one */\n.rmap-where { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 0 0 8px; font-size: 13px; color: var(--rmap-muted); }\n.rmap-where button { font: inherit; color: var(--rmap-title); background: #fff; border: 1px solid var(--rmap-title); border-radius: 4px; padding: 1px 8px; cursor: pointer; }\n.rmap-where button[aria-pressed=\"true\"] { background: var(--rmap-title); color: #fff; }\n.rmap-svg .rmap-node.rmap-out:not(.rmap-hot), .rmap-svg.rmap-dim .rmap-node.rmap-out.rmap-on:not(.rmap-hot) { opacity: .13; }\n.rmap-svg .rmap-spoke.rmap-out, .rmap-svg.rmap-dim .rmap-spoke.rmap-out.rmap-on { opacity: .1; }\n/* the card */\n.rmap-pop { position: absolute; z-index: 5; width: 540px; max-width: 100%; background: rgba(255,255,255,.97);\n  -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px); border: 1px solid #d3dee3; border-radius: 8px;\n  box-shadow: 0 8px 28px rgba(11, 79, 108, .16); padding: 20px 22px 16px; font-size: 15px; line-height: 1.6; }\n.rmap-pop[hidden] { display: none; }\n@media (hover: hover) { .rmap-pop { cursor: grab; } .rmap-pop a, .rmap-pop button { cursor: pointer; } }\n/* touch: a held finger scans or moves the map's dots and circles, and a finger drags the card, so no text\n   selection or press menu there */\n.rmap-svg, .rmap-pop { -webkit-touch-callout: none; }\n.rmap-pop { touch-action: none; }\n@media (hover: none) { .rmap-svg, .rmap-pop { -webkit-user-select: none; user-select: none; } }\n.rmap-pop.rmap-drag { cursor: grabbing; user-select: none; -webkit-user-select: none; box-shadow: 0 12px 36px rgba(11, 79, 108, .24); }\n.rmap-pop .rmap-x { position: absolute; top: 6px; right: 8px; border: 0; background: none; font-size: 24px; line-height: 1; color: var(--rmap-muted); cursor: pointer; padding: 4px; }\n.rmap-pop .rmap-head { display: grid; grid-template-columns: 180px 1fr; gap: 18px; align-items: start; padding-right: 14px; }\n.rmap-pop .rmap-head:not(:has(img)) { grid-template-columns: 1fr; }\n.rmap-pop img { width: 180px; height: 180px; object-fit: contain; background: var(--rmap-mat); border-radius: 4px; }\n.rmap-pop .rmap-tag { display: block; font-size: 13px; margin-bottom: 2px; font-weight: 600; }\n.rmap-pop .rmap-t { display: block; font-weight: 600; font-size: 18px; color: var(--rmap-title); line-height: 1.35; margin: 1px 0 6px; }\n.rmap-pop .rmap-au, .rmap-pop .rmap-ve { color: var(--rmap-muted); font-size: 14px; }\n.rmap-pop .rmap-s { margin: 14px 0 0; }\n.rmap-pop .rmap-ab { margin: 14px 0 0; color: var(--rmap-muted); font-size: 14px; }\n.rmap-pop .rmap-go { margin: 12px 0 0; font-weight: 600; }\n@media (prefers-reduced-motion: reduce) { .rmap-node circle { transition: none; } }\n/* narrow screens: a smaller card, the picture above the text */\n@media (max-width: 640px) {\n  .rmap-pop { padding: 14px 16px 12px; font-size: 14px; line-height: 1.5; }\n  .rmap-pop .rmap-head { grid-template-columns: 1fr; }\n  .rmap-pop img { width: 100%; height: 140px; }\n  .rmap-pop .rmap-t { font-size: 16.5px; }\n}\n/* the timeline's theme names choose a theme too */\n.rmap-svg.rmap-time .rmap-axis .rmap-lane { pointer-events: auto; cursor: pointer; transition: opacity .2s; }\n.rmap-svg.rmap-time .rmap-axis .rmap-lane:hover { text-decoration: underline; text-underline-offset: 3px; }\n.rmap-axis .rmap-lane.rmap-off { opacity: .35; }\n";
  if (!D) return;
  var script = document.currentScript;
  // images sit next to this file, wherever the page that shows the map is
  var here = script && script.src ? script.src.replace(/[^\/]*([?#].*)?$/, "") : "";

  // the map goes into the first empty <div data-research-map></div> on the page; without one, where
  // this script sits in the page, or at the end of the page if the script sits in <head>
  var draw = function (box) {
    box.dataset.rmapDone = "1";
    box.classList.add("rmap");
    if (!document.getElementById("rmap-style")) {
      var st = document.createElement("style");
      st.id = "rmap-style"; st.textContent = CSS;
      document.head.appendChild(st);
    }

    var T = D.themes, R = 8, NS = "http://www.w3.org/2000/svg", cur = {}, picked = null;  // picked: the theme the reader chose
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var safeUrl = function (u) {  // only web, mail and same-site addresses
      if (!u) return "";
      try { var p = new URL(u, location.href).protocol; } catch (e) { return ""; }
      return p === "http:" || p === "https:" || p === "mailto:" ? u : "";
    };
    var el = function (tag, attrs, parent) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(e);
      return e;
    };
    var short = function (t) { return t.split(/[:?]/)[0]; };
    // touch screens: a dot is smaller than a fingertip, so a tap opens the nearest dot within reach, and
    // the fake hover a browser sends after a tap is ignored
    var lastTouch = 0, touchy = navigator.maxTouchPoints > 0;
    document.addEventListener("touchstart", function () { lastTouch = Date.now(); }, { passive: true, capture: true });
    var fromTouch = function () { return Date.now() - lastTouch < 900; };
    // a finger held still for a moment, then slid: the page does not scroll, and the slide drives
    // start/move/end. A finger that moves first scrolls the page as usual.
    var hold = function (elm, ok, start, move, end) {
      elm.addEventListener("touchstart", function (e) {
        if (e.touches.length !== 1 || !ok(e)) return;
        var last = e.touches[0], x0 = last.clientX, y0 = last.clientY, on = false;
        var timer = setTimeout(function () { on = true; start(last); }, 250);
        var tm = function (m) {
          last = m.touches[0];
          if (on) { m.preventDefault(); move(last); }
          else if (Math.abs(last.clientX - x0) + Math.abs(last.clientY - y0) > 10) stop();
        };
        var stop = function () {
          clearTimeout(timer);
          elm.removeEventListener("touchmove", tm); window.removeEventListener("touchend", stop); window.removeEventListener("touchcancel", stop);
          if (!on) return;
          on = false; end();
          // the tap a browser may send when the finger lifts must not open or close a card
          var eat = function (c) { c.stopPropagation(); c.preventDefault(); };
          window.addEventListener("click", eat, true);
          setTimeout(function () { window.removeEventListener("click", eat, true); }, 500);
        };
        elm.addEventListener("touchmove", tm, { passive: false });
        window.addEventListener("touchend", stop); window.addEventListener("touchcancel", stop);
      }, { passive: true });
    };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && cur.esc) cur.esc(); });
    document.addEventListener("click", function (e) { if (cur.outside && !box.contains(e.target)) cur.outside(); });

    // the page around the map may show a list of the papers: it hears which theme was chosen, and can clear it
    var tell = function (k) {
      picked = k;
      window.dispatchEvent(new CustomEvent("research-map:theme", { detail: k === null ? null : { name: T[k].name, color: T[k].color } }));
    };
    window.addEventListener("research-map:clear", function () { picked = null; if (cur.clear) cur.clear(); });

    // where: buttons above the map; one place at a time, and the papers set elsewhere fade
    var place1 = "", MANY = "\u0000many";
    var inPlace = function (f) { var w = f.wh || []; return !place1 || (place1 === MANY ? w.length > 1 : w.indexOf(place1) >= 0); };
    var whereBar = function (panes) {
      var bar = document.createElement("p"), chips = [];
      bar.className = "rmap-where";
      bar.appendChild(document.createElement("span")).textContent = "Where:";
      var apply = function () {
        chips.forEach(function (c) { c.b.setAttribute("aria-pressed", c.v === place1); });
        panes.forEach(function (q) { q.where(inPlace); });
      };
      var add = function (name, v) {
        var was = place1; place1 = v;
        var n = D.papers.filter(inPlace).length;
        place1 = was;
        if (v === MANY && !n) return;
        var b = document.createElement("button");
        b.type = "button"; b.textContent = name + " " + n;
        b.addEventListener("click", function (e) { e.stopPropagation(); place1 = place1 === v ? "" : v; apply(); });
        bar.appendChild(b); chips.push({ b: b, v: v });
      };
      add("All", "");
      D.where.forEach(function (w) { add(w, w); });
      add("More than one", MANY);
      apply();
      return bar;
    };

    var render = function (mode) {
      var beside = mode === "beside", B = D.layouts[mode], panes = [];
      box.innerHTML = '<div class="' + (beside ? "rmap-row" : "rmap-wrap") + '"></div>' +
        '<p class="rmap-key"><span class="rmap-k"><i class="rmap-dot"></i>Published <i class="rmap-dot rmap-hollow"></i>Preprint</span>' +
        (beside ? "" : '<span class="rmap-views"><a href="#" data-mv="map" class="rmap-on">Map</a> \u00b7 <a href="#" data-mv="time">Timeline</a></span>') + "</p>";
      var host = box.firstChild;
      if (beside) {
        // the map and the timeline side by side, each pane as wide as its drawing, so both share one scale
        ["map", "time"].forEach(function (v) {
          var w = document.createElement("div");
          w.className = "rmap-wrap";
          w.style.flex = B[v].W + " 1 0";
          host.appendChild(w);
          panes.push(pane(w, host, B[v], v, panes));
        });
      } else panes.push(pane(host, host, B, "both", panes));
      if (D.where) box.insertBefore(whereBar(panes), host);
      cur.clear = function () { panes.forEach(function (q) { q.clear(); }); };
      if (picked !== null) panes.forEach(function (q) { q.peerTheme(picked); });  // keep the choice after a redraw
      cur.esc = function () { panes.forEach(function (q) { q.esc(); }); };
      cur.outside = function () { panes.forEach(function (q) { q.outside(); }); };
    };

    // one drawing: view "both" (the map, which switches to the timeline), "map" or "time". The card goes
    // in popHost, so a card opened on the timeline may reach over the map beside it. A pane tells the
    // other panes what the reader points at, opens or filters, and they show the same paper or theme.
    var pane = function (wrap, popHost, L, view, panes) {
      var W = L.W, H = L.H, Ht = L.Ht || L.H, M = L.map || L.time, TM = L.time || L.map, api = {};
      var others = function (fn) { panes.forEach(function (q) { if (q !== api) fn(q); }); };

      var venn = D.style === "overlap", net = D.style === "network" && !!L.halos;
      var count = T.map(function () { return 0; });
      var P = D.papers.map(function (f) {
        var ts = f.ts || [f.th];  // every theme the paper is in; f.th, its home theme, sets its color
        ts.forEach(function (k) { count[k]++; });
        return { f: f, theme: f.th, ts: ts, nb: {} };
      });
      P.forEach(function (p, i) { p.m = M[i]; p.tm = TM[i]; var at = view === "time" ? p.tm : p.m; p.x = at[0]; p.y = at[1]; });

      wrap.innerHTML = '<svg class="rmap-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' +
        (view === "time" ? "Timeline" : "Map") + " of " + P.length + ' papers, grouped by theme"></svg>';
      var svg = wrap.querySelector("svg"), pop = document.createElement("div");
      pop.className = "rmap-pop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", "Paper details"); pop.hidden = true;
      popHost.appendChild(pop);
      if (view === "time") svg.classList.add("rmap-time");
      svg.style.maxWidth = Math.round(W * 1.3) + "px";  // a small map is not blown up past 1.3 times its size
      if (venn) svg.classList.add("rmap-venn");
      if (net) svg.classList.add("rmap-net");

      var byLine = function (f) {
        return f.a.map(function (a) { return a === D.owner ? "<b>" + esc(a) + "</b>" : esc(a); }).join(", ");
      };
      var yearOf = function (f) { return f.y && f.v.toLowerCase().indexOf(String(f.y).toLowerCase()) < 0 ? (f.v ? ", " : "") + esc(f.y) : ""; };

      // timeline scaffolding. Wide: a lane per theme (names in the left margin), years along the bottom.
      // Tall: a column per theme (names on top), years down the left side.
      var A = L.axis || {}, span = Math.max(A.y1 - A.y0, 1), every = span > 12 ? 2 : 1;
      var axis = el("g", { class: "rmap-axis" }, svg), lanes = [];
      var laneClick = function (e, i) { lanes[i] = e; e.addEventListener("click", function (ev) { ev.stopPropagation(); showTheme(i); }); };
      if (!L.axis) {  // a map-only pane has no timeline
      } else if (A.tall) {
        T.forEach(function (t, i) {
          if (i) el("line", { x1: A.left + i * A.colw, x2: A.left + i * A.colw, y1: 4, y2: Ht - 4 }, axis);
          var e = el("text", { x: A.left + (i + .5) * A.colw, y: 16 + A.off[i], style: "fill:" + t.color + ";font-size:" + A.fs + "px", class: "rmap-lane rmap-lane-top" }, axis);
          laneClick(e, i);
          A.names[i].forEach(function (s, j) { el("tspan", { x: A.left + (i + .5) * A.colw, dy: j ? Math.round(A.fs * 1.2) : 0 }, e).textContent = s; });
        });
        el("line", { x1: 4, x2: W - 4, y1: A.top - 6, y2: A.top - 6 }, axis);
        A.years.forEach(function (yy) {
          if (yy[0] === A.y1 || (yy[0] - A.y0) % every === 0 && A.y1 - yy[0] >= every) el("text", { x: A.left - 8, y: yy[1] + 4, class: "rmap-year rmap-year-side" }, axis).textContent = yy[0];
        });
      } else {
        if ((W - A.left - A.right) / span < 34) every = 2;  // a label on every other year when years sit close
        var xOf = function (y) { return A.y1 > A.y0 ? A.left + (y - A.y0) / span * (W - A.left - A.right) : (A.left + W - A.right) / 2; };
        T.forEach(function (t, i) {
          el("line", { x1: 8, x2: W - 8, y1: A.top + i * A.lane, y2: A.top + i * A.lane }, axis);
          var e = el("text", { x: A.left - 30, y: A.top + (i + .5) * A.lane + 8, style: "fill:" + t.color, class: "rmap-lane" }, axis);
          e.textContent = t.name; laneClick(e, i);
        });
        el("line", { x1: 8, x2: W - 8, y1: A.top + T.length * A.lane, y2: A.top + T.length * A.lane }, axis);
        for (var y = A.y0; y <= A.y1; y++) if (y === A.y1 || (y - A.y0) % every === 0 && A.y1 - y >= every) el("text", { x: xOf(y), y: Ht - 18, class: "rmap-year" }, axis).textContent = y;
      }

      var spokeG = el("g", { class: "rmap-spokes" }, svg);
      var haloG = el("g", { class: "rmap-halos" }, svg), bandG = el("g", { class: "rmap-bands" }, svg);
      var linkG = el("g", {}, svg), labelG = el("g", {}, svg), ghostG = el("g", { class: "rmap-ghost" }, svg);
      var nodeG = el("g", {}, svg), hoverG = el("g", {}, svg);

      var tapNearest = function (ev) {
        var m = svg.getScreenCTM(); if (!m) return false;
        var pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
        var best = -1, bd = (R * 3.2) * (R * 3.2);
        P.forEach(function (p, j) { var dx = p.x - pt.x, dy = p.y - pt.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = j; } });
        if (best < 0) return false;
        if (pinned === best) closePop(); else openPop(best);
        return true;
      };

      // a click on a bubble or a theme name shows only that theme; a second click shows all again
      var themeOn = null, back = null, held = null;  // back: the theme to return to when a card closes
      //  // held: a paper whose card is open in the other pane
      var setTheme = function (k) {
        if (pinned !== null) { pinned = null; pop.hidden = true; moved = null; }
        held = null;
        themeOn = k;
        svg.classList.toggle("rmap-dim", k !== null);
        P.forEach(function (p) { p.g.classList.toggle("rmap-on", p.ts.indexOf(k) >= 0); });
        labels.forEach(function (e, j) { e.classList.toggle("rmap-on", j === k); });
        lanes.forEach(function (e, j) { e.classList.toggle("rmap-off", k !== null && j !== k); });
        sync();
      };
      var showTheme = function (k) {
        closePop();
        var to = themeOn === k ? null : k;
        setTheme(to);
        others(function (q) { q.peerTheme(to); });
        tell(to);
      };
      var haloEl = [];
      (L.halos || []).forEach(function (h, k) {
        var c = haloEl[k] = el("circle", { class: "rmap-halo", cx: h.x, cy: h.y, r: h.r, style: "fill:" + T[k].color + ";stroke:" + T[k].color }, haloG);
        el("title", {}, c).textContent = T[k].name + ": " + count[k] + (count[k] === 1 ? " paper" : " papers");
        c.addEventListener("click", function (ev) {
          ev.stopPropagation();
          if (touchy && fromTouch() && tapNearest(ev)) return;
          showTheme(k);
        });
      });
      // one soft band per pair of linked themes, thicker for more links; paper-to-paper lines show only for
      // the paper you point at
      var pair = {};
      if (!venn && !net && L.halos) D.links.forEach(function (l) {  // overlapping circles and hubs need no bands
        var a = P[l[0]], b = P[l[1]];
        if (a.theme === b.theme) return;
        var k = Math.min(a.theme, b.theme) + "-" + Math.max(a.theme, b.theme);
        pair[k] = (pair[k] || 0) + 1;
      });
      // the halos as drawn: a finger may move one for a moment (below)
      var H0 = (L.halos || []).map(function (h) { return { x: h.x, y: h.y, r: h.r }; });
      var bandPath = function (a, b) {
        var h1 = H0[a], h2 = H0[b];
        var dx = h2.x - h1.x, dy = h2.y - h1.y, d = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / d, uy = dy / d;
        var x1 = h1.x + ux * h1.r, y1 = h1.y + uy * h1.r, x2 = h2.x - ux * h2.r, y2 = h2.y - uy * h2.r;
        var bend = 0.12 * (d - h1.r - h2.r), cx = (x1 + x2) / 2 - uy * bend, cy = (y1 + y2) / 2 + ux * bend;
        return "M" + x1 + "," + y1 + " Q" + cx + "," + cy + " " + x2 + "," + y2;
      };
      var bands = Object.keys(pair).map(function (k) {
        var ab = k.split("-").map(Number);
        return { a: ab[0], b: ab[1], e: el("path", { class: "rmap-band", d: bandPath(ab[0], ab[1]), "stroke-width": Math.min(1 + 1.1 * pair[k], 14) }, bandG) };
      });
      var labels = !L.labels ? [] : T.map(function (t, k) {
        var lb = L.labels[k], lines = lb.lines || [t.name], size = lb.size || 13.5, an = lb.anchor || "middle";
        var wd = Math.max.apply(null, lines.map(function (s) { return s.length; })) * size * 0.56;
        var lo = an === "start" ? 6 : an === "end" ? wd + 6 : wd / 2 + 6, hi = an === "start" ? W - wd - 6 : an === "end" ? W - 6 : W - wd / 2 - 6;
        var x = Math.min(Math.max(lb.x, lo), hi);
        // layout: network: the name sits inside its hub, in white
        var e = el("text", { class: "rmap-label" + (lb.inside ? " rmap-in" : ""), x: x, y: lb.y, style: "fill:" + (lb.inside ? "#fff" : t.color) }, labelG);
        e.style.fontSize = size + "px";
        e.style.textAnchor = an;
        lines.forEach(function (s, i) { el("tspan", { x: x, dy: i ? size * 1.15 : 0 }, e).textContent = s; });
        e.addEventListener("click", function (ev) { ev.stopPropagation(); showTheme(k); });
        return e;
      });

      // layout: network: a line from each paper to its hub, and a dotted one to every other theme it is
      // in (shown after a click on the paper or on a hub). The lines follow dots and hubs as they move.
      var hubOff = T.map(function () { return [0, 0]; });  // a hub moved by a finger or the mouse
      var spokes = !net ? [] : P.map(function (p) {
        var g = el("g", { class: "rmap-spoke" }, spokeG);
        return { g: g, to: [p.theme].concat(p.ts.filter(function (k) { return k !== p.theme; })).map(function (k, m) {
          return { k: k, e: el("path", { class: m ? "rmap-also" : "rmap-main", style: "stroke:" + T[k].color }, g) };
        }) };
      });
      var drawSpokes = function () {
        spokes.forEach(function (s, i) {
          var p = P[i], x = p.x + p.dx, y = p.y + p.dy;
          s.to.forEach(function (o, m) {
            var h = H0[o.k], hx = h.x + hubOff[o.k][0], hy = h.y + hubOff[o.k][1];
            var dx = x - hx, dy = y - hy, d = Math.sqrt(dx * dx + dy * dy) || 1, d1 = "";
            if (d > h.r) {  // from the hub's edge, with a slight bend
              var sx = hx + dx / d * h.r, sy = hy + dy / d * h.r, bend = m ? 0.1 : 0.06;
              d1 = "M" + sx.toFixed(1) + "," + sy.toFixed(1) + " Q" + ((sx + x) / 2 - (y - sy) * bend).toFixed(1) + "," + ((sy + y) / 2 + (x - sx) * bend).toFixed(1) + " " + x.toFixed(1) + "," + y.toFixed(1);
            }
            o.e.setAttribute("d", d1);
          });
        });
      };
      // which lines and hubs stay lit: those of the lit papers; the dotted lines only for a paper whose
      // card is open, or for the papers of a hub that was clicked
      var lit = null;
      var sync = function () {
        if (!net) return;
        var on = {};
        if (themeOn !== null) P.forEach(function (p) { if (p.ts.indexOf(themeOn) >= 0) p.ts.forEach(function (k) { on[k] = 1; }); });
        else if (lit !== null) (pinned === lit || held === lit ? P[lit].ts : [P[lit].theme]).forEach(function (k) { on[k] = 1; });
        spokes.forEach(function (s, i) {
          s.g.classList.toggle("rmap-on", P[i].g.classList.contains("rmap-on"));
          s.g.classList.toggle("rmap-open", pinned === i || held === i || themeOn !== null && P[i].ts.indexOf(themeOn) >= 0);
        });
        haloEl.forEach(function (c, k) { c.classList.toggle("rmap-on", !!on[k]); labels[k].classList.toggle("rmap-on", !!on[k]); });
      };

      var pinned = null, links = [];
      P.forEach(function (p, i) {
        var c = T[p.theme].color;
        var g = el("g", { class: "rmap-node", transform: "translate(" + p.x + "," + p.y + ")", tabindex: 0, role: "button",
                          "aria-label": p.f.t + (p.f.y ? " (" + p.f.y + ")" : "") }, nodeG);
        el("circle", { r: R, style: "fill:" + (p.f.w ? "#fff" : c) + ";stroke:" + c }, g);  // inline, so the host page's CSS cannot recolor it
        if (net && p.f.n) el("text", { class: "rmap-name", y: R + 13 }, g).textContent = p.f.n;  // a few words under the dot
        // hover: the title at once; the card only on a click or tap
        g.addEventListener("mouseenter", function () { if (!fromTouch() && !grip) enter(i); });
        g.addEventListener("mouseleave", function () { if (!fromTouch() && !grip) leave(); });
        var toggle = function () { if (pinned === i) closePop(); else openPop(i); };
        g.addEventListener("click", function (ev) { ev.stopPropagation(); toggle(); });
        g.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggle(); } });
        p.g = g;
      });
      // touch: hold a finger on the map for a moment, then slide it; the paper nearest the finger shows as
      // if pointed at (its title and links), and lifting the finger clears it
      var touched = null;
      var nearest = function (t) {
        var m = svg.getScreenCTM(); if (!m) return null;
        var pt = new DOMPoint(t.clientX, t.clientY).matrixTransform(m.inverse()), best = null, bd = (R * 4) * (R * 4);
        P.forEach(function (p, j) { var dx = p.x - pt.x, dy = p.y - pt.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = j; } });
        return best;
      };
      var scrub = function (t) {
        var i = nearest(t);
        if (i === touched) return;
        if (touched !== null) leave();
        touched = i;
        if (i !== null) enter(i);
      };
      // on the map (not the timeline), a held finger on a dot picks it up and moves it, its title and links
      // showing; on a theme circle's empty space it moves the circle with its papers and name. Both glide back
      // home when the finger lifts. Elsewhere the finger scans, as above.
      var grip = null;
      var toMap = function (t) { var m = svg.getScreenCTM(); return m ? new DOMPoint(t.clientX, t.clientY).matrixTransform(m.inverse()) : null; };
      var showTheme1 = function (k, ox, oy) {  // draw circle k, its name and its bands moved by (ox, oy)
        var h = H0[k];
        haloEl[k].setAttribute("cx", h.x + ox); haloEl[k].setAttribute("cy", h.y + oy);
        if (labels[k]) labels[k].setAttribute("transform", "translate(" + ox + "," + oy + ")");
        H0[k] = { x: h.x + ox, y: h.y + oy, r: h.r };
        bands.forEach(function (b) { if (b.a === k || b.b === k) b.e.setAttribute("d", bandPath(b.a, b.b)); });
        H0[k] = h;
        if (net) { hubOff[k] = [ox, oy]; drawSpokes(); }
      };
      var circleHome = function (g) {
        var k = g.theme, ox = g.mx, oy = g.my;
        P.forEach(function (q) { if (q.theme === k) { q.x -= ox; q.y -= oy; q.dx += ox; q.dy += oy; } });
        kick();
        var step = function () {
          ox *= 0.86; oy *= 0.86;
          if (Math.abs(ox) + Math.abs(oy) < 0.3) ox = oy = 0;
          showTheme1(k, ox, oy);
          if (ox || oy) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };
      var gripStart = function (t, mouse) {  // mouse: no scan when the press is not on a dot or circle
        var pt = toMap(t); if (!pt) return;
        grip = null;
        if (!svg.classList.contains("rmap-time")) {
          var i = null, bd = (R * 2.4) * (R * 2.4);
          P.forEach(function (q, j) { var dx = q.x + q.dx - pt.x, dy = q.y + q.dy - pt.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; i = j; } });
          if (i !== null) {
            grip = { dot: i, ox: P[i].x - pt.x, oy: P[i].y - pt.y, hx: P[i].x, hy: P[i].y };
            enter(i);
            return;
          }
          for (var k = H0.length - 1; k >= 0; k--) {
            var h = H0[k];
            if ((h.x - pt.x) * (h.x - pt.x) + (h.y - pt.y) * (h.y - pt.y) < h.r * h.r) {
              grip = { theme: k, px: pt.x, py: pt.y, mx: 0, my: 0 };
              haloEl[k].classList.add("rmap-held");
              return;
            }
          }
        }
        if (!mouse) scrub(t);
      };
      var gripMove = function (t) {
        if (!grip) return scrub(t);
        var pt = toMap(t); if (!pt) return;
        if (grip.dot !== undefined) {
          var q = P[grip.dot];
          q.x = Math.max(R, Math.min(W - R, pt.x + grip.ox)); q.y = Math.max(R, Math.min(H - R, pt.y + grip.oy));
          nudge(grip.dot); hoverLabel(q); place();
        } else {
          var k = grip.theme, h = H0[k];
          var mx = Math.max(h.r - h.x, Math.min(W - h.r - h.x, grip.mx + pt.x - grip.px)), my = Math.max(h.r - h.y, Math.min(H - h.r - h.y, grip.my + pt.y - grip.py));
          var dx = mx - grip.mx, dy = my - grip.my;
          grip.mx = mx; grip.my = my; grip.px = pt.x; grip.py = pt.y;
          showTheme1(k, mx, my);
          P.forEach(function (q) { if (q.theme === k) { q.x += dx; q.y += dy; } });
          place();
        }
      };
      var gripEnd = function () {
        if (grip) {
          if (grip.theme !== undefined) { haloEl[grip.theme].classList.remove("rmap-held"); circleHome(grip); }
          else {
            var q = P[grip.dot];
            q.dx += q.x - grip.hx; q.dy += q.y - grip.hy; q.x = grip.hx; q.y = grip.hy;
            leave();
          }
          grip = null;
          return;
        }
        if (touched !== null) leave();
        touched = null;
      };
      hold(svg, function () { return true; }, gripStart, gripMove, gripEnd);
      // the mouse drags a dot or a circle too: press on it and move; a short wobble is still a click, and
      // what was moved glides back when the button is let go
      svg.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "touch" || e.button !== 0) return;
        var x0 = e.clientX, y0 = e.clientY, on = false;
        var off = function () { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
        var move = function (m) {
          if (!on) {
            var dx = m.clientX - x0, dy = m.clientY - y0;
            if (dx * dx + dy * dy < 16) return;
            gripStart({ clientX: x0, clientY: y0 }, true);
            if (!grip) { off(); return; }
            on = true; svg.classList.add("rmap-grabbing");
            var sel = window.getSelection && window.getSelection(); if (sel) sel.removeAllRanges();
          }
          m.preventDefault();
          gripMove(m);
        };
        var up = function () {
          off();
          if (!on) return;
          svg.classList.remove("rmap-grabbing");
          gripEnd();
          // the click that ends a drag must not open a card or a theme
          var eat = function (c) { c.stopPropagation(); c.preventDefault(); window.removeEventListener("click", eat, true); };
          window.addEventListener("click", eat, true);
          setTimeout(function () { window.removeEventListener("click", eat, true); }, 0);
        };
        window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
      });
      svg.addEventListener("click", function (ev) {
        if (touchy && fromTouch() && tapNearest(ev)) return;
        if (pinned !== null) closePop();
        else if (held !== null) others(function (q) { q.closePop(); });
        else if (themeOn !== null) showTheme(themeOn);
      });

      D.links.forEach(function (l) {
        var a = l[0], b = l[1];
        var e = el("line", { class: "rmap-link", "stroke-width": 0.6 + 5 * l[2] }, linkG);
        P[a].nb[b] = l[3]; P[b].nb[a] = l[3];
        links.push({ a: a, b: b, e: e });
      });
      var place = function () {
        P.forEach(function (p) { p.g.setAttribute("transform", "translate(" + (p.x + p.dx) + "," + (p.y + p.dy) + ")"); });
        links.forEach(function (l) {
          var a = P[l.a], b = P[l.b];
          l.e.setAttribute("x1", a.x + a.dx); l.e.setAttribute("y1", a.y + a.dy);
          l.e.setAttribute("x2", b.x + b.dx); l.e.setAttribute("y2", b.y + b.dy);
        });
        if (net) drawSpokes();
      };

      // the dots drift a little away from the pointer as it moves through them; a hovered dot grows and its
      // neighbours step aside; all settle back when the pointer leaves
      var GROW = 1.6, PUSH = 9, REACH = 46, DRIFT = 5, FIELD = 60, hot = null;
      var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      P.forEach(function (p) { p.dx = p.dy = p.tx = p.ty = 0; });
      var easing = false;
      var ease = function () {
        var moving = false;
        P.forEach(function (p) {
          p.dx += (p.tx - p.dx) * 0.14; p.dy += (p.ty - p.dy) * 0.14;
          if (Math.abs(p.tx - p.dx) > 0.05 || Math.abs(p.ty - p.dy) > 0.05) moving = true; else { p.dx = p.tx; p.dy = p.ty; }
        });
        place();
        easing = moving;
        if (moving) requestAnimationFrame(ease);
      };
      var kick = function () { if (!easing) { easing = true; requestAnimationFrame(ease); } };
      // a dot drifts away from the pointer, most at a third of FIELD and not at all right under it, so a dot
      // never slips away from the pointer that reaches for it
      var drift = function (mx, my) {
        if (still || hot !== null) return;
        P.forEach(function (q) {
          q.tx = q.ty = 0;
          if (mx === null) return;
          var ex = q.x - mx, ey = q.y - my, d = Math.sqrt(ex * ex + ey * ey) || 1;
          if (d >= FIELD) return;
          var u = d / FIELD, f = DRIFT * 6.75 * u * (1 - u) * (1 - u);
          q.tx = ex / d * f; q.ty = ey / d * f;
        });
        kick();
      };
      svg.addEventListener("mousemove", function (ev) {
        if (grip) return;  // a dragged dot or circle: no drift
        var m = svg.getScreenCTM();
        if (!m) return;
        var pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
        drift(pt.x, pt.y);
      });
      svg.addEventListener("mouseleave", function () { drift(null, null); });
      var nudge = function (i) {
        hot = i;
        P.forEach(function (q, j) {
          q.g.classList.toggle("rmap-hot", j === i);
          q.tx = q.ty = 0;
          if (i === null || j === i || still) return;
          var ex = q.x - P[i].x, ey = q.y - P[i].y, d = Math.sqrt(ex * ex + ey * ey) || 1;
          if (d >= REACH) return;
          var f = PUSH * (1 - d / REACH) * (1 - d / REACH) + (d < R * GROW + R ? R * GROW + R + 2 - d : 0);
          q.tx = ex / d * f; q.ty = ey / d * f;
        });
        kick();
      };

      var hoverLabel = function (p) {
        hoverG.textContent = "";
        if (net && p.f.n && !svg.classList.contains("rmap-time")) return;  // its name is already under the dot
        var s = p.f.h || short(p.f.t);  // a long title's short handle (papers.yaml, handle:)
        var t = el("text", { class: "rmap-hover", x: p.x, y: p.y - R * GROW - 5, "text-anchor": "middle" }, hoverG);
        t.textContent = s.length > 60 ? s.slice(0, 58) + "\u2026" : s;
        // keep it inside the box: shorten it if it is wider than the box, then slide it in from the edge
        var w = t.getComputedTextLength ? t.getComputedTextLength() : 0;
        while (w > W - 8 && s.length > 8) { s = s.slice(0, Math.floor(s.length * (W - 8) / w) - 1); t.textContent = s + "\u2026"; w = t.getComputedTextLength(); }
        if (w) t.setAttribute("x", Math.min(Math.max(p.x, w / 2 + 4), W - w / 2 - 4));
      };
      var enter = function (i) {
        if (pinned === null && themeOn === null && held === null) focus(i); else hoverLabel(P[i]);
        nudge(i);
        others(function (q) { q.peerHover(i); });
      };
      var leave = function () {
        nudge(null);
        if (pinned === null && themeOn === null && held === null) unfocus(); else hoverG.textContent = "";
        others(function (q) { q.peerLeave(); });
      };
      var focus = function (i, quiet) {  // quiet: no title (the reader points at the paper in the other pane)
        var p = P[i];
        svg.classList.add("rmap-dim");
        P.forEach(function (q, j) { q.g.classList.toggle("rmap-on", j === i || p.nb[j] !== undefined); });
        links.forEach(function (l) { l.e.classList.toggle("rmap-on", l.a === i || l.b === i); });
        if (quiet) hoverG.textContent = ""; else hoverLabel(p);
        showPosted(i);
        lit = i; sync();
      };
      // on the timeline, a published paper with posted: also shows the year it first came out (a hollow
      // dot in a slot kept free for it), joined to the published dot by a curve
      var G = {};
      (L.ghost || []).forEach(function (g) { G[g[0]] = [g[1], g[2]]; });
      var showPosted = function (i) {
        ghostG.textContent = "";
        var g = G[i], p = P[i];
        if (!g || !svg.classList.contains("rmap-time")) return;
        // an arc that bows over the dots between the two years (to the left of them on the tall timeline)
        var c = T[p.theme].color, x = p.tm[0], y = p.tm[1];
        var bow = Math.min(0.22 * Math.hypot(x - g[0], y - g[1]) + 8, A.tall ? 0.45 * A.colw : 0.45 * A.lane);
        var d = "M" + g[0] + "," + g[1] + " Q" + (A.tall ? Math.min(g[0], x) - 2 * bow + "," + (g[1] + y) / 2
                                                          : (g[0] + x) / 2 + "," + (Math.min(g[1], y) - 2 * bow)) + " " + x + "," + y;
        el("path", { d: d, style: "stroke:" + c }, ghostG);
        el("circle", { cx: g[0], cy: g[1], r: R, style: "stroke:" + c }, ghostG);
      };
      var unfocus = function () {
        hoverG.textContent = ""; ghostG.textContent = "";
        svg.classList.remove("rmap-dim");
        P.forEach(function (p) { p.g.classList.remove("rmap-on"); });
        links.forEach(function (l) { l.e.classList.remove("rmap-on"); });
        lit = null; sync();
      };

      // the card: opens beside the dot, inside the map's box, never over the dot
      var openPop = function (i) {
        var p = P[i], f = p.f, u = safeUrl(f.u), img = safeUrl(f.f);
        if (themeOn !== null) { back = themeOn; themeOn = null; labels.forEach(function (e) { e.classList.remove("rmap-on"); }); }
        pinned = i; held = null; focus(i);
        others(function (q) { q.peerPin(i); });
        pop.innerHTML =
          '<button type="button" class="rmap-x" aria-label="Close">\u00d7</button>' +
          '<div class="rmap-head">' + (img ? '<img src="' + esc(/^(https?:|\/)/i.test(img) ? img : here + img) + '" alt="">' : "") +
          '<div><span class="rmap-tag">' + p.ts.map(function (k) { return '<span style="color:' + esc(T[k].color) + '">' + esc(T[k].name) + "</span>"; }).join(" \u00b7 ") + "</span>" +
          (u ? '<a class="rmap-t" href="' + esc(u) + '">' + esc(f.t) + "</a>" : '<span class="rmap-t">' + esc(f.t) + "</span>") +
          '<div class="rmap-au">' + byLine(f) + '</div><div class="rmap-ve"><em>' + esc(f.v) + "</em>" + yearOf(f) + "</div>" +
          (f.ps ? '<div class="rmap-ve">Preprint ' + esc(f.ps) + " \u2192 published " + esc(f.y) + "</div>" : "") + "</div></div>" +
          (f.s ? '<p class="rmap-s">' + esc(f.s) + "</p>" : f.ab ? '<p class="rmap-ab">' + esc(f.ab) + "</p>" : "") +
          (u ? '<p class="rmap-go"><a href="' + esc(u) + '">Open paper page \u2192</a></p>' : "");
        pop.hidden = false;
        pop.querySelector(".rmap-x").addEventListener("click", function (e) { e.stopPropagation(); closePop(); });
        placePop(p);
      };
      pop.addEventListener("click", function (e) { e.stopPropagation(); });
      // drag the card with the mouse to see the dots under it; it then stays where it was put, for the
      // next paper too, until it is closed (a finger: hold it on the card first)
      var moved = null;
      pop.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "touch" || e.button !== 0 || e.target.closest("button")) return;
        var x0 = e.clientX, y0 = e.clientY, l0 = pop.offsetLeft, t0 = pop.offsetTop, on = false;
        var move = function (m) {
          var dx = m.clientX - x0, dy = m.clientY - y0;
          if (!on) {
            if (dx * dx + dy * dy < 16) return;  // a short wobble is still a click
            on = true; pop.classList.add("rmap-drag");
            var sel = window.getSelection && window.getSelection(); if (sel) sel.removeAllRanges();
          }
          m.preventDefault();
          var w = popHost.getBoundingClientRect();
          moved = [Math.max(0, Math.min(l0 + dx, w.width - pop.offsetWidth)), Math.max(0, Math.min(t0 + dy, w.height - 30))];
          pop.style.left = moved[0] + "px"; pop.style.top = moved[1] + "px";
        };
        var up = function () {
          window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up);
          if (!on) return;
          pop.classList.remove("rmap-drag");
          // the click that ends a drag must not close the card
          var eat = function (c) { c.stopPropagation(); window.removeEventListener("click", eat, true); };
          window.addEventListener("click", eat, true);
          setTimeout(function () { window.removeEventListener("click", eat, true); }, 0);
        };
        window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
      });
      // no ghost copy of the card's picture or link when the mouse drags the card
      pop.addEventListener("dragstart", function (e) { e.preventDefault(); });
      // a finger drags the card at once, from anywhere on it; a tap on its links still works
      var grab = null;
      pop.addEventListener("touchstart", function (e) {
        if (e.touches.length !== 1) { grab = null; return; }
        var t = e.touches[0]; grab = { x: t.clientX, y: t.clientY, l: pop.offsetLeft, t: pop.offsetTop, on: false };
      }, { passive: true });
      pop.addEventListener("touchmove", function (e) {
        if (!grab || e.touches.length !== 1) return;
        e.preventDefault();  // the page never scrolls under the card
        var t = e.touches[0], dx = t.clientX - grab.x, dy = t.clientY - grab.y;
        if (!grab.on) { if (Math.abs(dx) + Math.abs(dy) < 6) return; grab.on = true; pop.classList.add("rmap-drag"); }
        var w = popHost.getBoundingClientRect();
        moved = [Math.max(0, Math.min(grab.l + dx, w.width - pop.offsetWidth)), Math.max(0, Math.min(grab.t + dy, w.height - 30))];
        pop.style.left = moved[0] + "px"; pop.style.top = moved[1] + "px";
      }, { passive: false });
      pop.addEventListener("touchend", function () {
        if (grab && grab.on) {
          pop.classList.remove("rmap-drag");
          // the tap a browser may send when the finger lifts must not follow a link or close the card
          var eat = function (c) { c.stopPropagation(); c.preventDefault(); };
          window.addEventListener("click", eat, true);
          setTimeout(function () { window.removeEventListener("click", eat, true); }, 500);
        }
        grab = null;
      });
      var placePop = function (p) {
        if (moved) { pop.style.left = moved[0] + "px"; pop.style.top = moved[1] + "px"; return; }
        var r = svg.getBoundingClientRect(), w = popHost.getBoundingClientRect(), k = r.width / W;
        var x = r.left - w.left + (p.x + p.dx) * k, y = r.top - w.top + (p.y + p.dy) * k, pw = pop.offsetWidth, ph = pop.offsetHeight, gap = R * k + 14;
        // beside the dot if a side has room; otherwise above or below it
        var side = x + gap + pw <= w.width ? x + gap : x - gap - pw >= 0 ? x - gap - pw : null, top;
        if (side !== null) top = Math.max(0, Math.min(y - 40, w.height - ph));
        else {
          side = Math.max(0, Math.min(x - pw / 2, w.width - pw));
          var dn = y + R * GROW * k + 10, up = y - (R * GROW * k + 24) - ph;
          top = dn + ph <= w.height || up < 0 && w.height - y >= y ? dn : up;
        }
        pop.style.left = side + "px";
        pop.style.top = top + "px";
      };
      var closePop = function () {
        var was = pinned;
        pinned = null; pop.hidden = true; moved = null; unfocus();
        var k = back !== null ? back : themeOn; back = null;
        if (k !== null) setTheme(k);
        if (was !== null) others(function (q) { q.peerUnpin(); });
      };

      // Map / Timeline
      var animate = function (to, done) {
        var from = P.map(function (p) { return [p.x, p.y]; }), t0 = performance.now(), dur = still ? 1 : 650;
        var step = function (now) {
          var u = Math.min(1, (now - t0) / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          P.forEach(function (p, i) { p.x = from[i][0] + (to[i][0] - from[i][0]) * e; p.y = from[i][1] + (to[i][1] - from[i][1]) * e; });
          place();
          if (u < 1) requestAnimationFrame(step); else if (done) done();
        };
        requestAnimationFrame(step);
      };
      // the map and the timeline may differ in height: grow the box before the dots move, shrink it after
      var setH = function (h) { svg.setAttribute("viewBox", "0 0 " + W + " " + h); };
      box.querySelectorAll("[data-mv]").forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          box.querySelectorAll("[data-mv]").forEach(function (b) { b.classList.toggle("rmap-on", b === a); });
          closePop(); nudge(null);
          var time = a.dataset.mv === "time";
          svg.classList.toggle("rmap-time", time);
          var h = time ? Ht : H, now = +svg.getAttribute("viewBox").split(" ")[3];
          if (h > now) setH(h);
          animate(P.map(function (p) { return time ? p.tm : p.m; }), function () { setH(h); });
        });
      });
      // what the other pane asks for
      api.peerHover = function (i) { if (pinned === null && themeOn === null && held === null) focus(i, true); nudge(i); };
      api.peerLeave = function () { nudge(null); if (pinned === null && themeOn === null && held === null) unfocus(); };
      api.peerPin = function (i) { setTheme(null); held = i; focus(i, true); };
      api.peerUnpin = function () { held = null; if (pinned === null && themeOn === null) unfocus(); };
      api.peerTheme = function (k) { unfocus(); setTheme(k); };
      api.closePop = function () { closePop(); };
      api.clear = function () { back = null; themeOn = null; closePop(); setTheme(null); unfocus(); };
      api.where = function (ok) {
        P.forEach(function (p, i) {
          p.g.classList.toggle("rmap-out", !ok(p.f));
          if (spokes[i]) spokes[i].g.classList.toggle("rmap-out", !ok(p.f));
        });
      };
      api.esc = function () { if (pinned !== null) closePop(); else if (themeOn !== null) showTheme(themeOn); };
      api.outside = function () { if (pinned !== null) closePop(); };
      place();
      return api;
    };

    // a narrow box (a phone, or a narrow column) gets the tall layout; redraw when the width crosses over.
    // The switch point moves 20 px away from the current layout, so a scrollbar that comes and goes with
    // the new layout cannot flip it back and forth.
    // With timeline: beside, a box wide enough to show both at four fifths of their size or more gets them
    // side by side.
    var mode = null, S = D.layouts.beside;
    var fit = function () {
      var w = box.clientWidth, cut = mode === "wide" ? 580 : mode === "tall" ? 620 : 600;
      var m = w && w < cut ? "tall" : "wide";
      if (S && w >= 0.8 * (S.map.W + S.time.W + 28) + (mode === "beside" ? -20 : mode ? 20 : 0)) m = "beside";
      if (m !== mode) { mode = m; render(m); }
    };
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(box); else window.addEventListener("resize", fit);
  };
  var slot = function () {
    var s = document.querySelectorAll("[data-research-map]");
    for (var i = 0; i < s.length; i++) if (!s[i].dataset.rmapDone) return s[i];
    return null;
  };
  if (script && document.body && document.body.contains(script)) {
    var b = slot();
    if (!b) { b = document.createElement("div"); script.parentNode.insertBefore(b, script); }
    draw(b);
  } else {
    var later = function () {
      var b = slot();
      if (!b) { b = document.createElement("div"); document.body.appendChild(b); }
      draw(b);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", later); else later();
  }
})();
