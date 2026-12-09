export const objectives = [
  {
    id: 'D1.3.1',
    level: 'SL',
    title: 'Define gene mutation',
    text: 'A gene mutation is a permanent structural change to the DNA of a gene. Only changes to the base sequence are replicated and inherited.',
    keyTerms: 'Gene mutation · base sequence · heritable'
  },
  {
    id: 'D1.3.2',
    level: 'SL',
    title: 'Predict substitution effects',
    text: 'Base substitutions may be silent, missense or nonsense, and their consequences may be neutral, deleterious or beneficial.',
    keyTerms: 'Same-sense · missense · nonsense · SNP'
  },
  {
    id: 'D1.3.3',
    level: 'SL',
    title: 'Track the reading frame',
    text: 'Insertions or deletions of a multiple of three bases keep the frame; other lengths cause a frameshift and change every codon downstream.',
    keyTerms: 'In-frame · frameshift · reading frame'
  },
  {
    id: 'D1.3.4',
    level: 'SL',
    title: 'Explain mutagens',
    text: 'Chemical mutagens and high-energy radiation increase the mutation rate above the natural background by damaging DNA or changing bases.',
    keyTerms: 'Chemical mutagen · radiation · UV'
  },
  {
    id: 'D1.3.5',
    level: 'SL',
    title: 'Justify randomness',
    text: 'Mutations occur at random positions and are not directed toward a beneficial outcome; some base changes are nevertheless more probable than others.',
    keyTerms: 'Random · background rate · replica plating'
  },
  {
    id: 'D1.3.6',
    level: 'SL',
    title: 'Compare cell lineages',
    text: 'Germ-cell mutations can be inherited; somatic-cell mutations affect only descendants of that body cell and may cause cancer.',
    keyTerms: 'Germ cell · somatic cell · germline · cancer'
  },
  {
    id: 'D1.3.7',
    level: 'SL',
    title: 'Link mutation to variation',
    text: 'Mutation is the original source of new alleles and therefore of the genetic variation on which natural selection acts.',
    keyTerms: 'Allele · gene pool · natural selection'
  },
  {
    id: 'D1.3.8',
    level: 'HL',
    title: 'Use gene knockout',
    text: 'Knockout organisms carry a non-functional version of one specific gene; comparing their phenotype with wild type can reveal the gene’s function.',
    keyTerms: 'Knockout · leptin · model organism'
  },
  {
    id: 'D1.3.9',
    level: 'HL',
    title: 'Explain CRISPR-Cas9',
    text: 'A guide RNA directs Cas9 to a complementary target; a modified Cas9 nicks one strand so reverse transcriptase can install a precise edit.',
    keyTerms: 'gRNA · Cas9 · reverse transcriptase'
  },
  {
    id: 'D1.3.10',
    level: 'HL',
    title: 'Interpret conservation',
    text: 'Conserved sequences are identical or similar across species or over long evolutionary time; selection or a lower mutation rate can explain them.',
    keyTerms: 'Conserved sequence · purifying selection · alignment'
  }
];

export const glossary = [
  {
    term: 'Gene mutation',
    zh: '基因突變',
    definition: 'A permanent change to the base sequence of a gene.',
    definitionZh: '基因鹼基序列發生的永久性改變。'
  },
  {
    term: 'Base substitution',
    zh: '鹼基取代',
    definition: 'A mutation in which one base is replaced by another base.',
    definitionZh: '一個鹼基被另一個鹼基取代的突變。'
  },
  {
    term: 'Insertion',
    zh: '插入',
    definition: 'A mutation in which one or more extra nucleotides are added to a gene.',
    definitionZh: '基因中增加一個或多個額外核苷酸的突變。'
  },
  {
    term: 'Deletion',
    zh: '缺失',
    definition: 'A mutation in which one or more nucleotides are removed from a gene.',
    definitionZh: '基因中移除一個或多個核苷酸的突變。'
  },
  {
    term: 'Frameshift mutation',
    zh: '移碼突變',
    definition: 'An insertion or deletion that is not a multiple of three bases, changing every codon downstream.',
    definitionZh: '插入或刪除的鹼基數不是三的倍數，導致下游每個密碼子都改變的突變。'
  },
  {
    term: 'Silent (same-sense) mutation',
    zh: '同義（沉默）突變',
    definition: 'A base substitution that changes a codon but not the amino acid it codes for.',
    definitionZh: '鹼基取代改變了密碼子，但沒有改變其編碼的胺基酸。'
  },
  {
    term: 'Missense mutation',
    zh: '錯義突變',
    definition: 'A base substitution that changes a codon so that it codes for a different amino acid.',
    definitionZh: '鹼基取代使密碼子改為編碼另一種胺基酸的突變。'
  },
  {
    term: 'Nonsense mutation',
    zh: '無義突變',
    definition: 'A base substitution that changes an amino-acid codon into a stop codon, ending translation early.',
    definitionZh: '鹼基取代使胺基酸密碼子變成終止密碼子，導致轉譯提前結束。'
  },
  {
    term: 'Single nucleotide polymorphism (SNP)',
    zh: '單核苷酸多型性',
    definition: 'A single-base position that varies among individuals and is present in at least 1% of a population.',
    definitionZh: '個體間存在單一鹼基差異，且在族群中至少 1% 的人帶有的變異位置。'
  },
  {
    term: 'Mutagen',
    zh: '致突變劑',
    definition: 'An agent that increases the mutation rate above the natural background level.',
    definitionZh: '使突變率高於自然背景值的因子。'
  },
  {
    term: 'Somatic cell',
    zh: '體細胞',
    definition: 'A body cell that cannot develop into a gamete; its mutations are not inherited by offspring.',
    definitionZh: '不能發育成配子的身體細胞；其突變不會遺傳給後代。'
  },
  {
    term: 'Germ cell',
    zh: '生殖細胞',
    definition: 'A gamete or a cell that can develop into gametes; a mutation in it can be inherited.',
    definitionZh: '配子或能發育成配子的細胞；其突變可遺傳給後代。'
  },
  {
    term: 'Genetic variation',
    zh: '遺傳變異',
    definition: 'Differences in alleles among individuals in a population.',
    definitionZh: '族群中個體之間等位基因的差異。'
  },
  {
    term: 'Gene knockout',
    zh: '基因剔除',
    definition: 'Genetically modifying an organism so that it has only non-functional versions of one specific gene.',
    definitionZh: '透過基因改造使生物只剩某一特定基因的無功能版本。'
  },
  {
    term: 'CRISPR-Cas9',
    zh: 'CRISPR-Cas9',
    definition: 'A gene-editing system in which a guide RNA directs the Cas9 nuclease to a target DNA sequence.',
    definitionZh: '由導引 RNA 引導 Cas9 核酸酶到目標 DNA 序列的基因編輯系統。'
  },
  {
    term: 'Guide RNA (gRNA)',
    zh: '導引 RNA',
    definition: 'An RNA with a spacer sequence complementary to the target DNA; it binds Cas9 and directs it to the target.',
    definitionZh: '含有與目標 DNA 互補的間隔序列的 RNA；可與 Cas9 結合並引導其到目標位置。'
  },
  {
    term: 'Conserved sequence',
    zh: '保守序列',
    definition: 'A DNA or protein sequence that is identical or nearly identical across species or over long periods of evolution.',
    definitionZh: '在不同物種間或長期演化中保持相同或幾乎相同的 DNA 或蛋白質序列。'
  },
  {
    term: 'Gene editing',
    zh: '基因編輯',
    definition: 'Deliberate insertion, deletion or substitution of DNA bases to produce a desired sequence.',
    definitionZh: '刻意插入、刪除或取代 DNA 鹼基，以產生所需序列。'
  },
  {
    term: 'Off-target edit',
    zh: '脫靶編輯',
    definition: 'An unintended edit at a site other than the intended target sequence.',
    definitionZh: '在非預定目標序列的其他位置發生的非預期編輯。'
  },
  {
    term: 'Informed consent',
    zh: '知情同意',
    definition: 'Permission given with full understanding of the risks and benefits; future generations cannot give it.',
    definitionZh: '在充分了解風險與益處後給予的同意；未來世代無法給予此同意。'
  }
];

export const flashcards = [
  { term: 'Gene mutation', zh: '基因突變', answer: 'A permanent structural change to the DNA of a gene — specifically, a change to its base sequence.', answerZh: '基因 DNA 的永久性結構改變，也就是鹼基序列的改變。' },
  { term: 'Frameshift', zh: '移碼突變', answer: 'An insertion or deletion not in a multiple of three; every codon downstream is changed.', answerZh: '插入或刪除的鹼基數不是三的倍數；下游每個密碼子都改變。' },
  { term: 'Silent mutation', zh: '同義突變', answer: 'A substitution that leaves the amino acid unchanged because the genetic code is redundant.', answerZh: '由於遺傳密碼具有簡併性，取代後胺基酸仍不變的突變。' },
  { term: 'Missense mutation', zh: '錯義突變', answer: 'A substitution that changes one codon so it codes for a different amino acid.', answerZh: '取代後使一個密碼子改為編碼不同胺基酸的突變。' },
  { term: 'Nonsense mutation', zh: '無義突變', answer: 'A substitution that creates a stop codon, producing a truncated polypeptide.', answerZh: '產生終止密碼子，使多肽鏈提前結束的突變。' },
  { term: 'Mutagen', zh: '致突變劑', answer: 'An agent such as a chemical or high-energy radiation that raises the mutation rate above background.', answerZh: '化學物質或高能輻射等使突變率高於背景值的因子。' },
  { term: 'SNP', zh: '單核苷酸多型性', answer: 'A single-base variant present in at least 1% of a population; it may be neutral, beneficial or deleterious.', answerZh: '在族群中至少 1% 的人帶有的單一鹼基變異；通常為中性或有益。' },
  { term: 'Somatic mutation', zh: '體細胞突變', answer: 'A mutation in a body cell; it is not inherited, but mutations in cell-cycle genes can lead to cancer.', answerZh: '身體細胞中的突變；不會遺傳，但細胞週期基因的突變可能導致癌症。' },
  { term: 'Germline mutation', zh: '生殖系突變', answer: 'A mutation in a gamete or germ cell; it can be passed to offspring and will be in every cell of the zygote.', answerZh: '配子或生殖細胞中的突變；可遺傳給後代，並存在於受精卵的每個細胞。' },
  { term: 'Gene knockout', zh: '基因剔除', answer: 'Disabling one specific gene to see what phenotype appears; leptin knockout mice become obese.', answerZh: '使某一特定基因失去功能，以觀察出現的表型；瘦素基因剔除小鼠會變得肥胖。' },
  { term: 'gRNA', zh: '導引 RNA', answer: 'A guide RNA with a spacer complementary to the target; it binds Cas9 and directs it by base pairing.', answerZh: '具有與目標互補之間隔序列的導引 RNA；與 Cas9 結合並以鹼基配對引導它。' },
  { term: 'Conserved sequence', zh: '保守序列', answer: 'A sequence that is identical or nearly identical across species or over long evolutionary time.', answerZh: '在不同物種間或長期演化中保持相同或幾乎相同的序列。' }
];

export const quiz = [
  {
    id: 'q1', level: 'SL', command: 'Define',
    prompt: 'Which statement best defines a gene mutation?',
    options: ['A change in the number of chromosomes in a cell', 'A permanent change to the base sequence of a gene', 'A temporary change in gene expression caused by the environment'],
    answer: 1,
    explanation: 'A gene mutation is a permanent structural change to the DNA of a gene. The base sequence is what is replicated and inherited.'
  },
  {
    id: 'q2', level: 'SL', command: 'Identify',
    prompt: 'A mutation changes the DNA codon GAG to GAA. Both codons code for glutamic acid. What type of mutation is this?',
    options: ['Silent (same-sense)', 'Missense', 'Nonsense'],
    answer: 0,
    explanation: 'The amino acid is unchanged, so the substitution is silent (same-sense). Redundancy of the genetic code makes this possible.'
  },
  {
    id: 'q3', level: 'SL', command: 'Identify',
    prompt: 'In the beta-globin gene, GAG (glutamic acid) becomes GTG (valine). Which type of mutation is this?',
    options: ['Silent', 'Missense', 'Frameshift'],
    answer: 1,
    explanation: 'One amino acid is replaced by a different amino acid. This is the missense mutation responsible for sickle cell anaemia.'
  },
  {
    id: 'q4', level: 'SL', command: 'Predict',
    prompt: 'A substitution changes an amino-acid codon into UAG. What is the most likely consequence?',
    options: ['Translation stops early and a truncated polypeptide is made', 'Every later codon is read in a new reading frame', 'The amino acid sequence is completely unchanged'],
    answer: 0,
    explanation: 'UAG is a stop codon. A nonsense mutation terminates translation before the full polypeptide is completed.'
  },
  {
    id: 'q5', level: 'SL', command: 'Deduce',
    prompt: 'Four nucleotides are inserted into the middle of a coding sequence. What is the expected effect?',
    options: ['One extra amino acid is added and the rest is unchanged', 'A frameshift changes every codon from the insertion onwards', 'No effect, because all insertions are repaired'],
    answer: 1,
    explanation: 'Four is not a multiple of three, so the reading frame shifts. Every codon downstream is changed.'
  },
  {
    id: 'q6', level: 'SL', command: 'State',
    prompt: 'Which is a chemical mutagen?',
    options: ['Benzene', 'Beta particles from iodine-131', 'Ultraviolet light'],
    answer: 0,
    explanation: 'Benzene is a chemical mutagen. Beta particles and UV are forms of mutagenic radiation.'
  },
  {
    id: 'q7', level: 'SL', command: 'Explain',
    prompt: 'Why is mutation described as random?',
    options: ['Because it always happens in non-coding DNA', 'Because no natural mechanism targets a particular gene to create a beneficial change', 'Because every mutation produces a different phenotype'],
    answer: 1,
    explanation: 'Mutations occur in any gene and are not directed toward a need. Organisms can influence overall mutation rate, but not which specific mutation occurs.'
  },
  {
    id: 'q8', level: 'SL', command: 'Distinguish',
    prompt: 'A mutation occurs in a skin cell. Which statement is correct?',
    options: ['It can be passed to offspring through gametes', 'It affects only descendants of that somatic cell and is not inherited', 'It will definitely cause cancer'],
    answer: 1,
    explanation: 'Somatic cells cannot form gametes, so their mutations are not inherited. Mutations in cell-cycle genes can contribute to cancer, but most somatic mutations do not cause cancer, and cancer usually requires several changes in the same cell lineage.'
  },
  {
    id: 'q9', level: 'HL', command: 'Explain',
    prompt: 'A leptin knockout mouse becomes very obese. What is the best conclusion?',
    options: ['Leptin has a role in regulating fat deposition or energy metabolism', 'Leptin is the only gene that controls body mass', 'The knockout proves that leptin is harmful'],
    answer: 0,
    explanation: 'The loss-of-function phenotype suggests leptin normally helps regulate fat deposition or energy metabolism. Other genes and compensation may also contribute.'
  },
  {
    id: 'q10', level: 'HL', command: 'Outline',
    prompt: 'In CRISPR-Cas9, what is the role of the guide RNA?',
    options: ['It cuts both DNA strands', 'It binds Cas9 and guides it to a complementary target sequence by base pairing', 'It repairs the DNA after Cas9 cuts it'],
    answer: 1,
    explanation: 'The spacer of the gRNA is complementary to the target. Cas9 itself is the nuclease that cuts DNA.'
  },
  {
    id: 'q11', level: 'HL', command: 'Suggest',
    prompt: 'A 35-base sequence is identical in humans and rhesus monkeys, whose ancestors diverged about 25 million years ago. Which hypothesis is most reasonable?',
    options: ['The sequence has an important function, so mutations that change it are removed by natural selection', 'The sequence must be non-coding because it has not changed', 'Mutation never occurs in this sequence'],
    answer: 0,
    explanation: 'Strong conservation usually implies a functional constraint, although a lower mutation rate is an alternative hypothesis. Conservation does not prove the sequence is non-coding or mutation-free.'
  }
];

export const videos = [
  {
    id: 'vl6Vlf2thvI',
    level: 'SL',
    title: 'Mutations (Updated)',
    source: 'Amoeba Sisters',
    note: 'Gene and chromosome mutations, the three gene-mutation types, and why mutations matter for variation.'
  },
  {
    id: '6tw_JVz_IEc',
    level: 'HL',
    title: 'How CRISPR lets you edit DNA',
    source: 'TED-Ed · Andrea M. Henle',
    note: 'How a guide RNA and Cas9 find a target, cut DNA, and open the door to precise editing.'
  }
];

export const crisprSteps = [
  {
    n: '01',
    title: 'Load the guide',
    short: 'gRNA binds Cas9',
    text: 'A guide RNA binds to the Cas9 enzyme. Its spacer sequence is complementary to the target DNA sequence.',
    focus: 'load'
  },
  {
    n: '02',
    title: 'Search the genome',
    short: 'Cas9 separates the strands',
    text: 'Cas9 separates the two DNA strands and moves along the DNA molecule, searching for a sequence that matches the spacer.',
    focus: 'search'
  },
  {
    n: '03',
    title: 'Recognise the target',
    short: 'Spacer base-pairs with target',
    text: 'The target sequence is recognised by complementary base pairing with the spacer at the end of the gRNA. Cas9 then begins the editing process.',
    focus: 'target'
  },
  {
    n: '04',
    title: 'Nick one strand',
    short: 'A single-strand cut',
    text: 'With the spacer bound to one DNA strand, the modified Cas9 makes a nick in the other strand. This creates a 3′ end and a 5′ end.',
    focus: 'nick'
  },
  {
    n: '05',
    title: 'Prime the new strand',
    short: 'Primer binding site pairs',
    text: 'The DNA strand on the 3′ side of the nick links to the primer binding site on the gRNA by complementary base pairing.',
    focus: 'primer'
  },
  {
    n: '06',
    title: 'Write the new DNA',
    short: 'Reverse transcriptase extends',
    text: 'Reverse transcriptase adds DNA nucleotides to the 3′ end of the DNA strand, using the template sequence in the gRNA to determine the base sequence.',
    focus: 'extend'
  },
  {
    n: '07',
    title: 'Displace the old strand',
    short: 'A single-stranded flap forms',
    text: 'The gRNA detaches from Cas9 and the two DNA strands pair up again. The newly assembled sequence displaces the original sequence, which becomes a single-stranded flap.',
    focus: 'flap'
  },
  {
    n: '08',
    title: 'Remove and repair',
    short: 'The edit is installed',
    text: 'Nucleotides in the flap are removed, so the original base sequence is edited out. DNA repair enzymes correct any mispairing between the target and the new strand.',
    focus: 'repair'
  }
];

export const somaticScenarios = [
  {
    id: 'skin',
    label: 'A UV-induced mutation in a skin cell',
    answer: 'somatic',
    explanation: 'Skin cells are body cells. The mutation affects only their mitotic descendants and cannot be passed to offspring — but it may contribute to skin cancer.'
  },
  {
    id: 'sperm',
    label: 'A mutation in a sperm-producing cell',
    answer: 'germ',
    explanation: 'A mutation in a germ cell can be carried by a gamete and inherited. It will then be present in every cell of the zygote.'
  },
  {
    id: 'cycle',
    label: 'A mutation in a cell-cycle control gene in a lung cell',
    answer: 'somatic',
    explanation: 'This is somatic. If the mutation allows uncontrolled division, it can contribute to a tumour; the mutation itself is not inherited.'
  },
  {
    id: 'egg',
    label: 'A mutation in an egg cell',
    answer: 'germ',
    explanation: 'Egg cells are gametes. A mutation here can be passed to the next generation and will be copied into every cell of the developing embryo.'
  }
];
