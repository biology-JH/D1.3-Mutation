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
    definition: 'One base is replaced by another base.',
    definitionZh: '一個鹼基被另一個鹼基取代。'
  },
  {
    term: 'Insertion',
    zh: '插入',
    definition: 'One or more extra nucleotides are added to a gene.',
    definitionZh: '基因中增加一個或多個額外核苷酸。'
  },
  {
    term: 'Deletion',
    zh: '缺失',
    definition: 'One or more nucleotides are removed from a gene.',
    definitionZh: '基因中移除一個或多個核苷酸。'
  },
  {
    term: 'Frameshift',
    zh: '移碼突變',
    definition: 'An insertion or deletion not in a multiple of three, so every codon downstream changes.',
    definitionZh: '插入或刪除的鹼基數不是三的倍數，導致下游每個密碼子都改變。'
  },
  {
    term: 'Silent (same-sense)',
    zh: '同義（沉默）突變',
    definition: 'A substitution that changes a codon but not the amino acid.',
    definitionZh: '鹼基取代改變了密碼子，但沒有改變胺基酸。'
  },
  {
    term: 'Missense',
    zh: '錯義突變',
    definition: 'A substitution that makes a codon code for a different amino acid.',
    definitionZh: '鹼基取代使密碼子改為編碼另一種胺基酸。'
  },
  {
    term: 'Nonsense',
    zh: '無義突變',
    definition: 'A substitution that creates a stop codon and shortens the polypeptide.',
    definitionZh: '鹼基取代產生終止密碼子，使多肽鏈縮短。'
  },
  {
    term: 'SNP',
    zh: '單核苷酸多型性',
    definition: 'A single-base variant present in at least 1% of a population.',
    definitionZh: '在族群中至少 1% 的人帶有的單一鹼基變異。'
  },
  {
    term: 'Mutagen',
    zh: '致突變劑',
    definition: 'An agent that raises the mutation rate above the natural background.',
    definitionZh: '使突變率高於自然背景值的因子。'
  },
  {
    term: 'Somatic cell',
    zh: '體細胞',
    definition: 'A body cell; its mutations are not inherited by offspring.',
    definitionZh: '身體細胞；其突變不會遺傳給後代。'
  },
  {
    term: 'Germ cell',
    zh: '生殖細胞',
    definition: 'A gamete or a cell that forms gametes; its mutations can be inherited.',
    definitionZh: '配子或能形成配子的細胞；其突變可遺傳。'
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
    definition: 'Making one specific gene non-functional to study its phenotype.',
    definitionZh: '使某一特定基因失去功能，以研究其表型。'
  },
  {
    term: 'CRISPR-Cas9',
    zh: 'CRISPR-Cas9',
    definition: 'A gene-editing system in which guide RNA directs Cas9 to a target DNA sequence.',
    definitionZh: '由導引 RNA 引導 Cas9 到目標 DNA 序列的基因編輯系統。'
  },
  {
    term: 'Guide RNA (gRNA)',
    zh: '導引 RNA',
    definition: 'An RNA whose spacer is complementary to the target DNA and binds Cas9.',
    definitionZh: '間隔序列與目標 DNA 互補、並可與 Cas9 結合的 RNA。'
  },
  {
    term: 'Conserved sequence',
    zh: '保守序列',
    definition: 'A sequence that is identical or nearly identical across species or over long evolutionary time.',
    definitionZh: '在不同物種間或長期演化中保持相同或幾乎相同的序列。'
  }
];

export const flashcards = [
  {
    term: 'Gene mutation',
    zh: '基因突變',
    answer: 'A permanent change to a gene’s base sequence.',
    answerZh: '基因鹼基序列的永久性改變。',
    image: '/assets/figures/hero-dna.jpg',
    imageAlt: 'Molecular model of a DNA double helix',
    imageFit: 'cover'
  },
  {
    term: 'Silent mutation',
    zh: '同義突變',
    answer: 'A substitution that leaves the amino acid unchanged.',
    answerZh: '取代後胺基酸仍不變的突變。',
    image: '/assets/figures/flashcards/silent-mutation.png',
    imageAlt: 'A silent base substitution leaves the amino acid unchanged',
    imageFit: 'cover',
    imageFocus: 'bottom'
  },
  {
    term: 'Missense mutation',
    zh: '錯義突變',
    answer: 'A substitution that changes one amino acid.',
    answerZh: '取代後改變一個胺基酸的突變。',
    image: '/assets/figures/flashcards/missense-mutation.jpg',
    imageAlt: 'A nucleotide substitution changes one amino acid in a protein',
    imageFit: 'cover'
  },
  {
    term: 'Frameshift',
    zh: '移碼突變',
    answer: 'An insertion or deletion not in a multiple of three; every later codon changes.',
    answerZh: '插入或刪除的鹼基數不是三的倍數；之後每個密碼子都改變。',
    image: '/assets/figures/flashcards/frameshift.jpg',
    imageAlt: 'Insertion shifts downstream codons and changes the protein',
    imageFit: 'contain'
  },
  {
    term: 'Germline mutation',
    zh: '生殖系突變',
    answer: 'A mutation in a gamete or germ cell that can be inherited.',
    answerZh: '配子或生殖細胞中可遺傳的突變。',
    image: '/assets/figures/flashcards/germline.png',
    imageAlt: 'Sperm beside an ovum, illustrating gametes that can pass mutations to offspring',
    imageFit: 'contain'
  },
  {
    term: 'Gene knockout',
    zh: '基因剔除',
    answer: 'Disabling one specific gene to see what phenotype appears.',
    answerZh: '使某一特定基因失去功能，以觀察出現的表型。',
    image: '/assets/figures/leptin-mouse.jpg',
    imageAlt: 'Leptin-knockout mice with different body masses',
    imageFit: 'cover'
  },
  {
    term: 'gRNA',
    zh: '導引 RNA',
    answer: 'A guide RNA that binds Cas9 and base-pairs with the target DNA.',
    answerZh: '與 Cas9 結合並以鹼基配對找到目標 DNA 的導引 RNA。',
    image: '/assets/figures/flashcards/grna-5f9r.jpeg',
    imageAlt: 'Cas9 protein shown bound to guide RNA and target DNA',
    imageFit: 'contain'
  },
  {
    term: 'Conserved sequence',
    zh: '保守序列',
    answer: 'A sequence that stays nearly identical across species or over long evolutionary time.',
    answerZh: '在不同物種間或長期演化中保持幾乎相同的序列。',
    image: '/assets/figures/flashcards/conserved-sequence.png',
    imageAlt: 'Aligned histone sequences showing conserved residues across species',
    imageFit: 'cover'
  }
];

export const quiz = [
  {
    id: 'q1', level: 'SL', command: 'Define',
    prompt: 'Which statement best defines a gene mutation?',
    options: ['A change in chromosome number', 'A permanent change to the base sequence of a gene', 'A temporary change in gene expression'],
    answer: 1,
    explanation: 'A gene mutation is a permanent change to the DNA base sequence of a gene.'
  },
  {
    id: 'q2', level: 'SL', command: 'Identify',
    prompt: 'GAG changes to GAA. Both codons code for glutamic acid. What type of mutation is this?',
    options: ['Silent (same-sense)', 'Missense', 'Nonsense'],
    answer: 0,
    explanation: 'The amino acid is unchanged, so the substitution is silent.'
  },
  {
    id: 'q3', level: 'SL', command: 'Identify',
    prompt: 'In β-globin, GAG (Glu) becomes GTG (Val). What type of mutation is this?',
    options: ['Silent', 'Missense', 'Frameshift'],
    answer: 1,
    explanation: 'One amino acid is replaced by another. This is the missense mutation behind sickle cell anaemia.'
  },
  {
    id: 'q4', level: 'SL', command: 'Predict',
    prompt: 'Four nucleotides are inserted into the middle of a coding sequence. What is the expected effect?',
    options: ['One extra amino acid and the rest is unchanged', 'A frameshift changes every codon downstream', 'No effect, because all insertions are repaired'],
    answer: 1,
    explanation: 'Four is not a multiple of three, so the reading frame shifts from that point onwards.'
  },
  {
    id: 'q5', level: 'SL', command: 'Distinguish',
    prompt: 'A mutation occurs in a skin cell. Which statement is correct?',
    options: ['It can be passed to offspring through gametes', 'It affects only descendants of that somatic cell', 'It will definitely cause cancer'],
    answer: 1,
    explanation: 'Somatic mutations are not inherited. They can contribute to cancer if they affect cell-cycle genes, but most do not.'
  },
  {
    id: 'q6', level: 'HL', command: 'Explain',
    prompt: 'A leptin knockout mouse becomes very obese. What is the best conclusion?',
    options: ['Leptin helps regulate fat deposition or energy metabolism', 'Leptin is the only gene that controls body mass', 'The knockout proves that leptin is harmful'],
    answer: 0,
    explanation: 'The loss-of-function phenotype suggests leptin normally helps regulate fat deposition or energy metabolism.'
  },
  {
    id: 'q7', level: 'HL', command: 'Outline',
    prompt: 'In CRISPR-Cas9, what is the role of the guide RNA?',
    options: ['It cuts both DNA strands', 'It binds Cas9 and guides it to a complementary target', 'It repairs the DNA after the cut'],
    answer: 1,
    explanation: 'The gRNA spacer is complementary to the target. Cas9 is the nuclease that cuts DNA.'
  },
  {
    id: 'q8', level: 'HL', command: 'Suggest',
    prompt: 'A 35-base sequence is almost identical in humans and rhesus monkeys. Which hypothesis is most reasonable?',
    options: ['The sequence has an important function, so harmful changes are removed by selection', 'The sequence must be non-coding', 'Mutation never occurs in this sequence'],
    answer: 0,
    explanation: 'Strong conservation suggests a functional constraint. A lower mutation rate is an alternative hypothesis.'
  }
];

export const crisprSteps = [
  {
    n: '01',
    title: 'Load the guide',
    short: 'gRNA binds Cas9',
    text: 'A guide RNA binds Cas9. Its 5′ spacer is 17–20 bases long and complementary to the target DNA; the repeat region binds the enzyme.',
    focus: 'load'
  },
  {
    n: '02',
    title: 'Search the genome',
    short: 'Cas9 separates the strands',
    text: 'Cas9 separates the DNA strands and moves along the DNA, testing sequences for a match to the spacer.',
    focus: 'search'
  },
  {
    n: '03',
    title: 'Recognise the target',
    short: 'Spacer base-pairs with target',
    text: 'The target is recognised by complementary base pairing between the spacer and one DNA strand. Cas9 is now positioned over the correct site.',
    focus: 'target'
  },
  {
    n: '04',
    title: 'Nick one strand',
    short: 'A single-strand cut',
    text: 'The modified Cas9 nicks one DNA strand only, creating a 3′ end and a 5′ end at the target.',
    focus: 'nick'
  },
  {
    n: '05',
    title: 'Prime the new strand',
    short: 'Primer binding site pairs',
    text: 'The DNA strand on the 3′ side of the nick pairs with the primer binding site on the gRNA.',
    focus: 'primer'
  },
  {
    n: '06',
    title: 'Write the new DNA',
    short: 'Reverse transcriptase extends',
    text: 'Reverse transcriptase adds DNA nucleotides to the 3′ end, using the template sequence in the gRNA to write the desired sequence.',
    focus: 'extend'
  },
  {
    n: '07',
    title: 'Displace the old strand',
    short: 'A single-stranded flap forms',
    text: 'The gRNA detaches and the DNA strands re-pair. The new sequence displaces the original strand, which becomes a single-stranded flap.',
    focus: 'flap'
  },
  {
    n: '08',
    title: 'Remove and repair',
    short: 'The edit is installed',
    text: 'The flap is removed, and DNA repair enzymes correct any mispairing. The desired edit remains in the DNA.',
    focus: 'repair'
  }
];

export const somaticScenarios = [
  {
    id: 'skin',
    label: 'A UV-induced mutation in a skin cell',
    answer: 'somatic',
    explanation: 'Skin cells are body cells. The mutation is not inherited, but it may contribute to skin cancer.'
  },
  {
    id: 'sperm',
    label: 'A mutation in a sperm-producing cell',
    answer: 'germ',
    explanation: 'A germ-cell mutation can be carried by a gamete and inherited by the next generation.'
  },
  {
    id: 'cycle',
    label: 'A mutation in a cell-cycle gene in a lung cell',
    answer: 'somatic',
    explanation: 'This is somatic. It can contribute to a tumour, but it is not passed to offspring.'
  },
  {
    id: 'egg',
    label: 'A mutation in an egg cell',
    answer: 'germ',
    explanation: 'Egg cells are gametes, so the mutation can be inherited and copied into every cell of the embryo.'
  }
];
