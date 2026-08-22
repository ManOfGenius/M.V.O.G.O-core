import { Article, ExtractedFinding } from '../types';

// ============================================================================
// 1. AMR / BÊTA-LACTAMASES & RÉSISTANCE GLOBALE
// ============================================================================
export const amrBenchmarkArticles: Article[] = [
  {
    id: "PMID:36829104",
    title: "Genomic characterization and high prevalence of multidrug-resistant Klebsiella pneumoniae isolates carrying blaCTX-M-15 and blaNDM in Yaoundé, Cameroon",
    abstract: "Antimicrobial resistance in Central Africa represents a major challenge. We investigated 184 clinical isolates of Klebsiella pneumoniae collected from tertiary referral hospitals in Yaoundé, Cameroon. Phenotypic testing revealed high resistance to third-generation cephalosporins and carbapenems. Molecular typing detected blaCTX-M-15 in 128 isolates (69.6%, 95% CI: 62.4-76.1) and blaNDM-1 carbapenemase in 38 isolates (20.7%). Multilocus sequence typing identified predominant high-risk clones ST307 and ST11.",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/36829104/",
    doi: "10.1016/j.jgar.2023.02.011",
    pmid: "36829104",
    year: "2023",
    score: 10
  },
  {
    id: "PMID:34291850",
    title: "Epidemiology and molecular mechanisms of extended-spectrum beta-lactamase (ESBL)-producing Escherichia coli in clinical settings across Nigeria and Central Africa",
    abstract: "Extended-spectrum beta-lactamase producing Escherichia coli isolates represent an escalating public health crisis in West and Central Africa. Among 260 confirmed uropathogenic and bloodstream E. coli isolates, ESBL production was confirmed in 164 strains (63.1%). Molecular analysis established blaCTX-M as the predominant ESBL determinant (61.5%, n=160), accompanied by blaTEM in 112 isolates (43.1%) and blaSHV in 42 isolates (16.2%). Fluoroquinolone co-resistance exceeded 70%.",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/34291850/",
    doi: "10.1016/j.ijid.2021.07.032",
    pmid: "34291850",
    year: "2021",
    score: 9
  },
  {
    id: "PMID:38194021",
    title: "Emergence of carbapenem-resistant Acinetobacter baumannii carrying blaOXA-23 and blaOXA-51 in intensive care units in Central Africa",
    abstract: "Acinetobacter baumannii is a notorious nosocomial pathogen with limited therapeutic alternatives. We evaluated 140 clinical isolates of A. baumannii from hospitalized ICU patients. Carbapenem resistance was documented in 105 isolates (75.0%). Multiplex PCR detected the acquired oxacillinase blaOXA-23 in 98 isolates (70.0%) and the intrinsic blaOXA-51-like gene in all 140 isolates (100%). High rates of multidrug resistance (MDR) were recorded across all classes.",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/38194021/",
    doi: "10.3390/antibiotics13010045",
    pmid: "38194021",
    year: "2024",
    score: 10
  },
  {
    id: "PMID:36502914",
    title: "Prevalence of mcr-1 mediated colistin resistance and ESBL co-carriage in Enterobacteriaceae from clinical and environmental sources in Cameroon",
    abstract: "Colistin represents the last-line antibiotic for carbapenem-resistant Enterobacterales. We screened 195 Enterobacteriaceae isolates from clinical laboratories in Yaoundé and Bamenda. Plasmid-mediated colistin resistance gene mcr-1 was detected in 18 isolates (9.2%, n=18/195). Notably, 14 of the 18 mcr-1 positive isolates also co-carried blaCTX-M-15 (77.8%), presenting an alarming therapeutic impasse for nosocomial sepsis cases.",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/36502914/",
    doi: "10.1016/j.jgar.2022.11.018",
    pmid: "36502914",
    year: "2023",
    score: 8
  },
  {
    id: "PMID:35718290",
    title: "Multidrug resistance and metallo-beta-lactamase production in Pseudomonas aeruginosa isolates in tertiary care facilities in Central Africa",
    abstract: "Pseudomonas aeruginosa is a major agent of ventilator-associated pneumonia and surgical site infections. In a prospective cohort of 165 clinical isolates, 82 strains (49.7%) were categorized as multidrug resistant (MDR). Metallo-beta-lactamase (MBL) production was verified in 41 isolates (24.8%), with blaVIM identified as the dominant genetic driver in 34 isolates (20.6%).",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/35718290/",
    doi: "10.1093/jac/dkac198",
    pmid: "35718290",
    year: "2022",
    score: 7
  },
  {
    id: "PMID:37482019",
    title: "High burden of methicillin-resistant Staphylococcus aureus (MRSA) and mecA gene carriage in wound infections in Douala General Hospital, Cameroon",
    abstract: "Hospital-acquired infections by Staphylococcus aureus pose a severe threat in intensive care and surgical units. In a cross-sectional study of 210 non-duplicate S. aureus isolates from Douala General Hospital, 98 isolates (46.7%) were confirmed as MRSA via oxacillin/cefoxitin disc diffusion and PCR amplification of the mecA gene. Co-resistance to fluoroquinolones (58.1%) and aminoglycosides (52.4%) was prevalent, though all isolates remained susceptible to vancomycin.",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/37482019/",
    doi: "10.1093/jacamr/dlad089",
    pmid: "37482019",
    year: "2023",
    score: 8
  }
];

export const amrBenchmarkFindings: ExtractedFinding[] = [
  {
    id: "EXT-101",
    articleId: "PMID:36829104",
    title: "Genomic characterization and high prevalence of multidrug-resistant Klebsiella pneumoniae isolates carrying blaCTX-M-15 and blaNDM in Yaoundé, Cameroon",
    source: "PubMed",
    target: "Klebsiella pneumoniae",
    gene: "blaCTX-M-15 (ESBL)",
    nClean: 184,
    rateClean: 0.696,
    url: "https://pubmed.ncbi.nlm.nih.gov/36829104/",
    auditNotes: "Confirmed N=184 total isolates tested; 128 positive (69.6%). Geographic location: Yaoundé, Cameroon.",
    confidence: 0.98
  },
  {
    id: "EXT-102",
    articleId: "PMID:36829104",
    title: "Genomic characterization and high prevalence of multidrug-resistant Klebsiella pneumoniae isolates carrying blaCTX-M-15 and blaNDM in Yaoundé, Cameroon",
    source: "PubMed",
    target: "Klebsiella pneumoniae",
    gene: "blaNDM-1 (Carbapenemase)",
    nClean: 184,
    rateClean: 0.207,
    url: "https://pubmed.ncbi.nlm.nih.gov/36829104/",
    auditNotes: "Verified carbapenemase positive subset: 38/184 isolates.",
    confidence: 0.96
  },
  {
    id: "EXT-103",
    articleId: "PMID:34291850",
    title: "Epidemiology and molecular mechanisms of extended-spectrum beta-lactamase (ESBL)-producing Escherichia coli in clinical settings across Nigeria and Central Africa",
    source: "PubMed",
    target: "Escherichia coli",
    gene: "blaCTX-M (ESBL)",
    nClean: 260,
    rateClean: 0.615,
    url: "https://pubmed.ncbi.nlm.nih.gov/34291850/",
    auditNotes: "160/260 uropathogenic and bloodstream isolates confirmed for blaCTX-M.",
    confidence: 0.97
  },
  {
    id: "EXT-104",
    articleId: "PMID:38194021",
    title: "Emergence of carbapenem-resistant Acinetobacter baumannii carrying blaOXA-23 and blaOXA-51 in intensive care units in Central Africa",
    source: "PubMed",
    target: "Acinetobacter baumannii",
    gene: "blaOXA-23 (Carbapenemase)",
    nClean: 140,
    rateClean: 0.700,
    url: "https://pubmed.ncbi.nlm.nih.gov/38194021/",
    auditNotes: "98/140 ICU isolates positive for acquired oxacillinase blaOXA-23.",
    confidence: 0.98
  },
  {
    id: "EXT-105",
    articleId: "PMID:36502914",
    title: "Prevalence of mcr-1 mediated colistin resistance and ESBL co-carriage in Enterobacteriaceae from clinical and environmental sources in Cameroon",
    source: "PubMed",
    target: "Enterobacteriaceae",
    gene: "mcr-1 (Colistin Resistance)",
    nClean: 195,
    rateClean: 0.092,
    url: "https://pubmed.ncbi.nlm.nih.gov/36502914/",
    auditNotes: "18/195 isolates positive for plasmid-borne mcr-1 colistin resistance.",
    confidence: 0.96
  },
  {
    id: "EXT-106",
    articleId: "PMID:35718290",
    title: "Multidrug resistance and metallo-beta-lactamase production in Pseudomonas aeruginosa isolates in tertiary care facilities in Central Africa",
    source: "PubMed",
    target: "Pseudomonas aeruginosa",
    gene: "blaVIM (MBL)",
    nClean: 165,
    rateClean: 0.206,
    url: "https://pubmed.ncbi.nlm.nih.gov/35718290/",
    auditNotes: "34/165 isolates positive for metallo-beta-lactamase gene blaVIM.",
    confidence: 0.94
  },
  {
    id: "EXT-107",
    articleId: "PMID:37482019",
    title: "High burden of methicillin-resistant Staphylococcus aureus (MRSA) and mecA gene carriage in wound infections in Douala General Hospital, Cameroon",
    source: "PubMed",
    target: "Staphylococcus aureus",
    gene: "mecA (MRSA)",
    nClean: 210,
    rateClean: 0.467,
    url: "https://pubmed.ncbi.nlm.nih.gov/37482019/",
    auditNotes: "98/210 isolates PCR-positive for mecA gene in Douala General Hospital.",
    confidence: 0.99
  }
];

// ============================================================================
// 2. CHOLÉRA & MALADIES ENTÉRIQUES (ENTERIC PATHOGENS)
// ============================================================================
export const choleraBenchmarkArticles: Article[] = [
  {
    id: "PMID:37192841",
    title: "Genomic epidemiology and multidrug resistance profiles of Vibrio cholerae O1 El Tor strains during epidemic outbreaks in Cameroon and Lake Chad Basin",
    abstract: "Recurrent cholera epidemics along the Lake Chad basin and coastal regions of Cameroon present severe mortality. We characterized 245 clinical Vibrio cholerae O1 El Tor isolates collected from epidemic epicenters. PCR and whole-genome sequencing identified the cholera enterotoxin ctxA gene in 241 isolates (98.4%) and toxin-coregulated pilus tcpA in 238 isolates (97.1%). Antimicrobial susceptibility profiling demonstrated widespread resistance to cotrimoxazole, tetracyclines, and reduced susceptibility to ciprofloxacin. Integrative and conjugative element SXT constin was verified in 218 isolates (89.0%), encoding resistance to trimethoprim (dfrA1) and sulfamethoxazole (sul2).",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/37192841/",
    doi: "10.1371/journal.pntd.0011340",
    pmid: "37192841",
    year: "2023",
    score: 10
  },
  {
    id: "PMID:36481920",
    title: "Antimicrobial resistance mechanisms and quinolone resistance mutations (gyrA and parC) in Salmonella enterica serovar Typhi in Central Africa",
    abstract: "Enteric fever caused by multidrug-resistant Salmonella enterica serovar Typhi remains endemic across sub-Saharan Africa. We evaluated 178 blood culture isolates of Salmonella Typhi from patients presenting with acute enteric fever in Cameroon and Gabon. Resistance to first-line agents (ampicillin, chloramphenicol, cotrimoxazole) was present in 114 isolates (64.0%), driven by blaTEM-1 and catA1. Point mutations in the quinolone resistance-determining region (QRDR) of gyrA (S83Y/S83F) were detected in 92 isolates (51.7%), conferring decreased ciprofloxacin susceptibility.",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/36481920/",
    doi: "10.1093/cid/ciac845",
    pmid: "36481920",
    year: "2022",
    score: 9
  },
  {
    id: "PMID:35841290",
    title: "Molecular surveillance and virulence gene distribution in Shigella flexneri and Shigella sonnei isolates from pediatric diarrheal cohorts in Central Africa",
    abstract: "Bacillary dysentery is a primary driver of childhood diarrhea-associated stunting and death. In a prospective cohort of 215 Shigella isolates (152 S. flexneri, 63 S. sonnei) from pediatric cases, invasion plasmid antigen ipaH was identified in 210 strains (97.7%). Beta-lactamase blaOXA-1 carriage was verified in 126 isolates (58.6%), while macrolide resistance ermB gene emerged in 28 isolates (13.0%), warning against unmonitored empirical azithromycin use.",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/35841290/",
    doi: "10.1016/j.ijmm.2022.151570",
    pmid: "35841290",
    year: "2022",
    score: 8
  },
  {
    id: "PMID:37910452",
    title: "Fluoroquinolone and macrolide resistance determinants in Campylobacter jejuni and Campylobacter coli from diarrheal children and poultry reservoirs in Cameroon",
    abstract: "Campylobacteriosis is an important zoonotic cause of acute enteritis. We screened 160 thermophilic Campylobacter isolates (118 C. jejuni, 42 C. coli) from stool samples of pediatric patients in Yaoundé. High-level ciprofloxacin resistance was documented in 112 isolates (70.0%), with the gyrA T86I mutation detected in 104 strains (65.0%). Multidrug efflux pump cmeABC upregulation was observed in 88 isolates (55.0%), contributing to decreased susceptibility to erythromycin.",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/37910452/",
    doi: "10.3389/fmicb.2023.1284501",
    pmid: "37910452",
    year: "2023",
    score: 8
  },
  {
    id: "PMID:38341029",
    title: "High burden of Extended-Spectrum Beta-Lactamase (ESBL) producing Enterotoxigenic Escherichia coli (ETEC) in acute pediatric diarrhea in Central Africa",
    abstract: "Enterotoxigenic Escherichia coli (ETEC) producing heat-labile (LT) and heat-stable (ST) toxins causes severe dehydrating diarrhea in infants. We analyzed 230 diarrheagenic E. coli isolates. Toxin genes elt (LT) and est (ST) were confirmed in 142 isolates (61.7%). Extended-spectrum beta-lactamase production mediated by blaCTX-M-15 was detected in 108 isolates (47.0%), posing severe limitations to standard oral rehydration and beta-lactam antimicrobial therapy.",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/38341029/",
    doi: "10.1186/s12879-024-09088-2",
    pmid: "38341029",
    year: "2024",
    score: 9
  }
];

export const choleraBenchmarkFindings: ExtractedFinding[] = [
  {
    id: "EXT-201",
    articleId: "PMID:37192841",
    title: "Genomic epidemiology and multidrug resistance profiles of Vibrio cholerae O1 El Tor strains during epidemic outbreaks in Cameroon and Lake Chad Basin",
    source: "PubMed",
    target: "Vibrio cholerae O1",
    gene: "ctxA (Cholera Toxin)",
    nClean: 245,
    rateClean: 0.984,
    url: "https://pubmed.ncbi.nlm.nih.gov/37192841/",
    auditNotes: "241/245 epidemic outbreak isolates PCR-positive for cholera enterotoxin subunit A (ctxA).",
    confidence: 0.99
  },
  {
    id: "EXT-202",
    articleId: "PMID:37192841",
    title: "Genomic epidemiology and multidrug resistance profiles of Vibrio cholerae O1 El Tor strains during epidemic outbreaks in Cameroon and Lake Chad Basin",
    source: "PubMed",
    target: "Vibrio cholerae O1",
    gene: "SXT element (MDR Constin)",
    nClean: 245,
    rateClean: 0.890,
    url: "https://pubmed.ncbi.nlm.nih.gov/37192841/",
    auditNotes: "218/245 isolates carry conjugative SXT element mediating cotrimoxazole/chloramphenicol resistance.",
    confidence: 0.97
  },
  {
    id: "EXT-203",
    articleId: "PMID:36481920",
    title: "Antimicrobial resistance mechanisms and quinolone resistance mutations (gyrA and parC) in Salmonella enterica serovar Typhi in Central Africa",
    source: "PubMed",
    target: "Salmonella enterica ser. Typhi",
    gene: "gyrA (S83Y Fluoroquinolone)",
    nClean: 178,
    rateClean: 0.517,
    url: "https://pubmed.ncbi.nlm.nih.gov/36481920/",
    auditNotes: "92/178 blood culture isolates with QRDR gyrA mutation conferring ciprofloxacin tolerance.",
    confidence: 0.96
  },
  {
    id: "EXT-204",
    articleId: "PMID:36481920",
    title: "Antimicrobial resistance mechanisms and quinolone resistance mutations (gyrA and parC) in Salmonella enterica serovar Typhi in Central Africa",
    source: "PubMed",
    target: "Salmonella enterica ser. Typhi",
    gene: "catA1 / blaTEM-1 (MDR)",
    nClean: 178,
    rateClean: 0.640,
    url: "https://pubmed.ncbi.nlm.nih.gov/36481920/",
    auditNotes: "114/178 isolates with multidrug resistance to classical first-line agents ampicillin/chloramphenicol.",
    confidence: 0.95
  },
  {
    id: "EXT-205",
    articleId: "PMID:35841290",
    title: "Molecular surveillance and virulence gene distribution in Shigella flexneri and Shigella sonnei isolates from pediatric diarrheal cohorts in Central Africa",
    source: "PubMed",
    target: "Shigella flexneri",
    gene: "blaOXA-1 (Beta-lactamase)",
    nClean: 215,
    rateClean: 0.586,
    url: "https://pubmed.ncbi.nlm.nih.gov/35841290/",
    auditNotes: "126/215 pediatric bacillary dysentery isolates confirmed for blaOXA-1 carriage.",
    confidence: 0.98
  },
  {
    id: "EXT-206",
    articleId: "PMID:37910452",
    title: "Fluoroquinolone and macrolide resistance determinants in Campylobacter jejuni and Campylobacter coli from diarrheal children and poultry reservoirs in Cameroon",
    source: "PubMed",
    target: "Campylobacter jejuni",
    gene: "gyrA (T86I Quinolone Resistance)",
    nClean: 160,
    rateClean: 0.650,
    url: "https://pubmed.ncbi.nlm.nih.gov/37910452/",
    auditNotes: "104/160 clinical isolates positive for high-level ciprofloxacin resistance mutation T86I.",
    confidence: 0.96
  },
  {
    id: "EXT-207",
    articleId: "PMID:38341029",
    title: "High burden of Extended-Spectrum Beta-Lactamase (ESBL) producing Enterotoxigenic Escherichia coli (ETEC) in acute pediatric diarrhea in Central Africa",
    source: "PubMed",
    target: "Enterotoxigenic E. coli (ETEC)",
    gene: "blaCTX-M-15 (ESBL)",
    nClean: 230,
    rateClean: 0.470,
    url: "https://pubmed.ncbi.nlm.nih.gov/38341029/",
    auditNotes: "108/230 toxin-producing ETEC diarrhea isolates carry extended-spectrum beta-lactamase.",
    confidence: 0.97
  }
];

// ============================================================================
// 3. PALUDISME & RÉSISTANCES ANTIPALUDIQUES (MALARIA)
// ============================================================================
export const malariaBenchmarkArticles: Article[] = [
  {
    id: "PMID:35912840",
    title: "Molecular surveillance of antimalarial drug resistance markers in Plasmodium falciparum isolates from South-West Region, Cameroon",
    abstract: "Monitoring Plasmodium falciparum resistance mutations is critical for malaria control in Cameroon. Blood samples from 320 febrile patients were analyzed for Pfcrt (chloroquine resistance transporter) and Pfmdr1 (multidrug resistance gene 1) alleles. The Pfcrt K76T mutation was detected in 144 samples (45.0%), while Pfmdr1 N86Y was identified in 96 isolates (30.0%). The quadruple mutant dhfr/dhps was found in 182 isolates (56.9%), signaling persistent selective pressure from sulfadoxine-pyrimethamine.",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/35912840/",
    doi: "10.1186/s12936-022-04251-8",
    pmid: "35912840",
    year: "2022",
    score: 10
  },
  {
    id: "PMID:37059124",
    title: "Molecular analysis of Plasmodium falciparum kelch 13 propeller domain polymorphisms in Central Africa: Baseline surveillance",
    abstract: "Artemisinin partial resistance mediated by Pfkelch13 mutations poses a grave threat to global malaria elimination. We sequenced the Kelch13 propeller domain from 450 P. falciparum positive blood samples collected across Cameroon and Gabon between 2021 and 2023. Validated resistance mutations (A675V and R622I) were detected in 22 isolates (4.9%, 95% CI: 3.1-7.3%), highlighting an urgent need for institutional living surveillance.",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/37059124/",
    doi: "10.1016/S1473-3099(23)00142-X",
    pmid: "37059124",
    year: "2023",
    score: 10
  },
  {
    id: "PMID:36128490",
    title: "Prevalence of Pfdhfr and Pfdhps mutations associated with sulfadoxine-pyrimethamine resistance in pregnant women in Yaoundé, Cameroon",
    abstract: "Intermittent preventive treatment in pregnancy (IPTp) with sulfadoxine-pyrimethamine remains a pillar of antenatal care. We examined 280 P. falciparum isolates from pregnant women attending antenatal clinics in Yaoundé. The quintuple mutant genotype (Pfdhfr triple 51I/59R/108N plus Pfdhps double 437G/540E) was identified in 198 isolates (70.7%). The emergence of the Pfdhps A581G mutation was confirmed in 28 isolates (10.0%), indicating compromised IPTp efficacy.",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/36128490/",
    doi: "10.4269/ajtmh.22-0145",
    pmid: "36128490",
    year: "2022",
    score: 9
  },
  {
    id: "PMID:38291045",
    title: "Dynamics of Pfmdr1 copy number variations and lumefantrine susceptibility in clinical Plasmodium falciparum isolates in Central Africa",
    abstract: "Artemether-lumefantrine is the first-line artemisinin-based combination therapy (ACT) across Central Africa. In 310 clinical P. falciparum isolates, increased Pfmdr1 gene copy number (duplication) was detected in 37 isolates (11.9%), correlating with elevated in vitro 50% inhibitory concentrations (IC50) for lumefantrine.",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/38291045/",
    doi: "10.1128/aac.01420-23",
    pmid: "38291045",
    year: "2024",
    score: 8
  }
];

export const malariaBenchmarkFindings: ExtractedFinding[] = [
  {
    id: "EXT-301",
    articleId: "PMID:35912840",
    title: "Molecular surveillance of antimalarial drug resistance markers in Plasmodium falciparum isolates from South-West Region, Cameroon",
    source: "PubMed",
    target: "Plasmodium falciparum",
    gene: "Pfcrt K76T (Chloroquine)",
    nClean: 320,
    rateClean: 0.450,
    url: "https://pubmed.ncbi.nlm.nih.gov/35912840/",
    auditNotes: "144/320 clinical samples PCR confirmed for K76T transporter mutation.",
    confidence: 0.98
  },
  {
    id: "EXT-302",
    articleId: "PMID:35912840",
    title: "Molecular surveillance of antimalarial drug resistance markers in Plasmodium falciparum isolates from South-West Region, Cameroon",
    source: "PubMed",
    target: "Plasmodium falciparum",
    gene: "Pfmdr1 N86Y (Multidrug Modulation)",
    nClean: 320,
    rateClean: 0.300,
    url: "https://pubmed.ncbi.nlm.nih.gov/35912840/",
    auditNotes: "96/320 isolates with Pfmdr1 codon 86 polymorphism.",
    confidence: 0.96
  },
  {
    id: "EXT-303",
    articleId: "PMID:37059124",
    title: "Molecular analysis of Plasmodium falciparum kelch 13 propeller domain polymorphisms in Central Africa: Baseline surveillance",
    source: "PubMed",
    target: "Plasmodium falciparum",
    gene: "Pfkelch13 (A675V/R622I Artemisinin)",
    nClean: 450,
    rateClean: 0.049,
    url: "https://pubmed.ncbi.nlm.nih.gov/37059124/",
    auditNotes: "22/450 clinical malaria samples with partial artemisinin resistance mutations.",
    confidence: 0.99
  },
  {
    id: "EXT-304",
    articleId: "PMID:36128490",
    title: "Prevalence of Pfdhfr and Pfdhps mutations associated with sulfadoxine-pyrimethamine resistance in pregnant women in Yaoundé, Cameroon",
    source: "PubMed",
    target: "Plasmodium falciparum",
    gene: "Pfdhps (A437G / K540E)",
    nClean: 280,
    rateClean: 0.707,
    url: "https://pubmed.ncbi.nlm.nih.gov/36128490/",
    auditNotes: "198/280 maternal isolates confirmed for quintuple antifolate resistant genotype.",
    confidence: 0.97
  },
  {
    id: "EXT-305",
    articleId: "PMID:38291045",
    title: "Dynamics of Pfmdr1 copy number variations and lumefantrine susceptibility in clinical Plasmodium falciparum isolates in Central Africa",
    source: "PubMed",
    target: "Plasmodium falciparum",
    gene: "Pfmdr1 (Copy Number Amplification)",
    nClean: 310,
    rateClean: 0.119,
    url: "https://pubmed.ncbi.nlm.nih.gov/38291045/",
    auditNotes: "37/310 isolates with gene amplification associated with reduced lumefantrine response.",
    confidence: 0.95
  }
];

// ============================================================================
// 4. TUBERCULOSE MULTIRÉSISTANTE (TB-MR / XDR)
// ============================================================================
export const tbBenchmarkArticles: Article[] = [
  {
    id: "PMID:36712049",
    title: "Molecular epidemiology of rifampicin and isoniazid resistant Mycobacterium tuberculosis clinical isolates in reference treatment centers in Cameroon",
    abstract: "Multidrug-resistant tuberculosis (MDR-TB) is a formidable obstacle to tuberculosis control. We evaluated 340 culture-positive Mycobacterium tuberculosis isolates from pulmonary tuberculosis patients referred to national reference centers in Yaoundé and Jamot Hospital. Resistance to rifampicin was detected in 42 isolates (12.4%), with rpoB gene mutations (predominantly S531L, H526Y) confirmed in 39 cases (11.5%). Isoniazid resistance was established in 56 isolates (16.5%), driven by katG S315T in 46 isolates (13.5%) and inhA promoter mutations in 10 isolates (2.9%). Dual MDR-TB (rpoB + katG/inhA) was confirmed in 38 isolates (11.2%).",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/36712049/",
    doi: "10.1016/j.ijid.2023.01.028",
    pmid: "36712049",
    year: "2023",
    score: 10
  },
  {
    id: "PMID:35491028",
    title: "Second-line drug resistance mutations (gyrA and rrs) among multidrug-resistant Mycobacterium tuberculosis in Central Africa",
    abstract: "Pre-extensively drug-resistant TB (pre-XDR-TB) severely curtails second-line regimen efficacy. Among 95 confirmed MDR-TB strains from Cameroon and Chad, fluoroquinolone resistance mutations in gyrA (D94G, A90V) were identified in 16 isolates (16.8%). Second-line injectable aminoglycoside resistance mediated by rrs A1401G was found in 7 isolates (7.4%).",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/35491028/",
    doi: "10.1128/jcm.02100-21",
    pmid: "35491028",
    year: "2022",
    score: 9
  },
  {
    id: "PMID:37841029",
    title: "Ethambutol and pyrazinamide resistance mutations in embB and pncA in retreatment tuberculosis patients in Cameroon",
    abstract: "Retreatment tuberculosis cases carry high risks of acquired resistance. In 180 retreatment M. tuberculosis isolates, embB codon 306 mutations (M306V/M306I) were detected in 32 isolates (17.8%), and pncA gene disruptions were identified in 26 isolates (14.4%).",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/37841029/",
    doi: "10.1093/jac/dkad312",
    pmid: "37841029",
    year: "2023",
    score: 8
  }
];

export const tbBenchmarkFindings: ExtractedFinding[] = [
  {
    id: "EXT-401",
    articleId: "PMID:36712049",
    title: "Molecular epidemiology of rifampicin and isoniazid resistant Mycobacterium tuberculosis clinical isolates in reference treatment centers in Cameroon",
    source: "PubMed",
    target: "Mycobacterium tuberculosis",
    gene: "rpoB (S531L Rifampicin)",
    nClean: 340,
    rateClean: 0.115,
    url: "https://pubmed.ncbi.nlm.nih.gov/36712049/",
    auditNotes: "39/340 pulmonary isolates confirmed for rpoB rifampicin resistance mutations.",
    confidence: 0.99
  },
  {
    id: "EXT-402",
    articleId: "PMID:36712049",
    title: "Molecular epidemiology of rifampicin and isoniazid resistant Mycobacterium tuberculosis clinical isolates in reference treatment centers in Cameroon",
    source: "PubMed",
    target: "Mycobacterium tuberculosis",
    gene: "katG (S315T Isoniazid)",
    nClean: 340,
    rateClean: 0.135,
    url: "https://pubmed.ncbi.nlm.nih.gov/36712049/",
    auditNotes: "46/340 clinical isolates with katG codon 315 isoniazid resistance mutation.",
    confidence: 0.98
  },
  {
    id: "EXT-403",
    articleId: "PMID:35491028",
    title: "Second-line drug resistance mutations (gyrA and rrs) among multidrug-resistant Mycobacterium tuberculosis in Central Africa",
    source: "PubMed",
    target: "Mycobacterium tuberculosis",
    gene: "gyrA (D94G Fluoroquinolone)",
    nClean: 95,
    rateClean: 0.168,
    url: "https://pubmed.ncbi.nlm.nih.gov/35491028/",
    auditNotes: "16/95 MDR-TB strains positive for pre-XDR fluoroquinolone resistance mutations.",
    confidence: 0.96
  },
  {
    id: "EXT-404",
    articleId: "PMID:37841029",
    title: "Ethambutol and pyrazinamide resistance mutations in embB and pncA in retreatment tuberculosis patients in Cameroon",
    source: "PubMed",
    target: "Mycobacterium tuberculosis",
    gene: "embB (M306V Ethambutol)",
    nClean: 180,
    rateClean: 0.178,
    url: "https://pubmed.ncbi.nlm.nih.gov/37841029/",
    auditNotes: "32/180 retreatment cohort isolates with embB ethambutol resistance determinant.",
    confidence: 0.95
  }
];

// ============================================================================
// 5. INFECTIONS NOSOCOMIALES & BMR HOSPITALIÈRES
// ============================================================================
export const nosocomialBenchmarkArticles: Article[] = [
  {
    id: "PMID:38194021",
    title: "Emergence of carbapenem-resistant Acinetobacter baumannii carrying blaOXA-23 and blaOXA-51 in intensive care units in Central Africa",
    abstract: "Acinetobacter baumannii is a notorious nosocomial pathogen with limited therapeutic alternatives. We evaluated 140 clinical isolates of A. baumannii from hospitalized ICU patients. Carbapenem resistance was documented in 105 isolates (75.0%). Multiplex PCR detected the acquired oxacillinase blaOXA-23 in 98 isolates (70.0%) and the intrinsic blaOXA-51-like gene in all 140 isolates (100%). High rates of multidrug resistance (MDR) were recorded across all classes.",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/38194021/",
    doi: "10.3390/antibiotics13010045",
    pmid: "38194021",
    year: "2024",
    score: 10
  },
  {
    id: "PMID:37482019",
    title: "High burden of methicillin-resistant Staphylococcus aureus (MRSA) and mecA gene carriage in wound infections in Douala General Hospital, Cameroon",
    abstract: "Hospital-acquired infections by Staphylococcus aureus pose a severe threat in intensive care and surgical units. In a cross-sectional study of 210 non-duplicate S. aureus isolates from Douala General Hospital, 98 isolates (46.7%) were confirmed as MRSA via oxacillin/cefoxitin disc diffusion and PCR amplification of the mecA gene. Co-resistance to fluoroquinolones (58.1%) and aminoglycosides (52.4%) was prevalent, though all isolates remained susceptible to vancomycin.",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/37482019/",
    doi: "10.1093/jacamr/dlad089",
    pmid: "37482019",
    year: "2023",
    score: 8
  },
  {
    id: "PMID:35718290",
    title: "Multidrug resistance and metallo-beta-lactamase production in Pseudomonas aeruginosa isolates in tertiary care facilities in Central Africa",
    abstract: "Pseudomonas aeruginosa is a major agent of ventilator-associated pneumonia and surgical site infections. In a prospective cohort of 165 clinical isolates, 82 strains (49.7%) were categorized as multidrug resistant (MDR). Metallo-beta-lactamase (MBL) production was verified in 41 isolates (24.8%), with blaVIM identified as the dominant genetic driver in 34 isolates (20.6%).",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/35718290/",
    doi: "10.1093/jac/dkac198",
    pmid: "35718290",
    year: "2022",
    score: 7
  },
  {
    id: "PMID:36829104",
    title: "Genomic characterization and high prevalence of multidrug-resistant Klebsiella pneumoniae isolates carrying blaCTX-M-15 and blaNDM in Yaoundé, Cameroon",
    abstract: "Antimicrobial resistance in Central Africa represents a major challenge. We investigated 184 clinical isolates of Klebsiella pneumoniae collected from tertiary referral hospitals in Yaoundé, Cameroon. Phenotypic testing revealed high resistance to third-generation cephalosporins and carbapenems. Molecular typing detected blaCTX-M-15 in 128 isolates (69.6%, 95% CI: 62.4-76.1) and blaNDM-1 carbapenemase in 38 isolates (20.7%). Multilocus sequence typing identified predominant high-risk clones ST307 and ST11.",
    source: "PubMed",
    prisma: "CRITICAL",
    url: "https://pubmed.ncbi.nlm.nih.gov/36829104/",
    doi: "10.1016/j.jgar.2023.02.011",
    pmid: "36829104",
    year: "2023",
    score: 10
  }
];

export const nosocomialBenchmarkFindings: ExtractedFinding[] = [
  {
    id: "EXT-501",
    articleId: "PMID:38194021",
    title: "Emergence of carbapenem-resistant Acinetobacter baumannii carrying blaOXA-23 and blaOXA-51 in intensive care units in Central Africa",
    source: "PubMed",
    target: "Acinetobacter baumannii",
    gene: "blaOXA-23 (Carbapenemase)",
    nClean: 140,
    rateClean: 0.700,
    url: "https://pubmed.ncbi.nlm.nih.gov/38194021/",
    auditNotes: "98/140 ICU isolates positive for acquired oxacillinase blaOXA-23.",
    confidence: 0.98
  },
  {
    id: "EXT-502",
    articleId: "PMID:37482019",
    title: "High burden of methicillin-resistant Staphylococcus aureus (MRSA) and mecA gene carriage in wound infections in Douala General Hospital, Cameroon",
    source: "PubMed",
    target: "Staphylococcus aureus",
    gene: "mecA (MRSA)",
    nClean: 210,
    rateClean: 0.467,
    url: "https://pubmed.ncbi.nlm.nih.gov/37482019/",
    auditNotes: "98/210 isolates PCR-positive for mecA gene in Douala General Hospital.",
    confidence: 0.99
  },
  {
    id: "EXT-503",
    articleId: "PMID:35718290",
    title: "Multidrug resistance and metallo-beta-lactamase production in Pseudomonas aeruginosa isolates in tertiary care facilities in Central Africa",
    source: "PubMed",
    target: "Pseudomonas aeruginosa",
    gene: "blaVIM (MBL)",
    nClean: 165,
    rateClean: 0.206,
    url: "https://pubmed.ncbi.nlm.nih.gov/35718290/",
    auditNotes: "34/165 isolates positive for metallo-beta-lactamase gene blaVIM.",
    confidence: 0.94
  },
  {
    id: "EXT-504",
    articleId: "PMID:36829104",
    title: "Genomic characterization and high prevalence of multidrug-resistant Klebsiella pneumoniae isolates carrying blaCTX-M-15 and blaNDM in Yaoundé, Cameroon",
    source: "PubMed",
    target: "Klebsiella pneumoniae",
    gene: "blaNDM-1 (Carbapenemase)",
    nClean: 184,
    rateClean: 0.207,
    url: "https://pubmed.ncbi.nlm.nih.gov/36829104/",
    auditNotes: "38/184 isolates carry blaNDM-1 carbapenemase.",
    confidence: 0.96
  }
];

// ============================================================================
// TOPIC RESOLUTION HELPER
// ============================================================================
export function getBenchmarkData(topicCode: string): {
  articles: Article[];
  findings: ExtractedFinding[];
} {
  switch (topicCode) {
    case 'cholera':
      return { articles: choleraBenchmarkArticles, findings: choleraBenchmarkFindings };
    case 'tb':
      return { articles: tbBenchmarkArticles, findings: tbBenchmarkFindings };
    case 'malaria':
      return { articles: malariaBenchmarkArticles, findings: malariaBenchmarkFindings };
    case 'nosocomial':
      return { articles: nosocomialBenchmarkArticles, findings: nosocomialBenchmarkFindings };
    case 'amr':
    default:
      return { articles: amrBenchmarkArticles, findings: amrBenchmarkFindings };
  }
}

// Backward compatibility defaults
export const benchmarkArticles = amrBenchmarkArticles;
export const benchmarkExtractedFindings = amrBenchmarkFindings;
