import { GeoEpidemiologyNode } from '../types';

export interface TopicGeoData {
  nodes: GeoEpidemiologyNode[];
  summary: {
    totalCountriesMonitored: number;
    highestPrevalenceRegion: string;
    emergingHotspotsCount: number;
    globalAverageRate: number;
  };
}

export function getGeoEpidemiologyData(topicCode: string = 'amr', year: number = 2026): TopicGeoData {
  const baseNodes: Array<{
    id: string;
    country: string;
    city: string;
    countryCode: string;
    region: string;
    lat: number;
    lng: number;
    focalCenters: string[];
    activeHotspot: boolean;
    rates: Record<string, { baseRate: number; target: string; gene: string; baseN: number; annualGrowth: number }>;
  }> = [
    {
      id: 'GEO-CMR-YAO',
      country: 'Cameroun',
      city: 'Yaoundé (Centre)',
      countryCode: 'CMR',
      region: 'Afrique Centrale (CEMAC)',
      lat: 3.848,
      lng: 11.502,
      focalCenters: ['Hôpital Central de Yaoundé (HCY)', 'Centre Pasteur du Cameroun (CPC)', 'CHUY Melen'],
      activeHotspot: true,
      rates: {
        amr: { baseRate: 0.696, target: 'Klebsiella pneumoniae', gene: 'blaCTX-M-15 / blaNDM-1', baseN: 1840, annualGrowth: 0.035 },
        malaria: { baseRate: 0.450, target: 'Plasmodium falciparum', gene: 'Pfcrt K76T / Pfmdr1 N86Y', baseN: 3200, annualGrowth: -0.015 },
        nosocomial: { baseRate: 0.700, target: 'Acinetobacter baumannii', gene: 'blaOXA-23 / blaOXA-51', baseN: 1400, annualGrowth: 0.04 },
        tb: { baseRate: 0.125, target: 'Mycobacterium tuberculosis', gene: 'rpoB S531L (MDR-TB)', baseN: 3400, annualGrowth: 0.01 },
        cholera: { baseRate: 0.984, target: 'Vibrio cholerae O1 (Inaba/Ogawa)', gene: 'ctxA / SXT element', baseN: 2450, annualGrowth: 0.05 },
      },
    },
    {
      id: 'GEO-CMR-DLA',
      country: 'Cameroun',
      city: 'Douala (Littoral)',
      countryCode: 'CMR',
      region: 'Afrique Centrale (CEMAC)',
      lat: 4.051,
      lng: 9.767,
      focalCenters: ['Hôpital Laquintinie de Douala', 'Hôpital Général de Douala', 'Hôpital Militaire de Douala'],
      activeHotspot: true,
      rates: {
        amr: { baseRate: 0.672, target: 'Escherichia coli (UPEC)', gene: 'blaCTX-M-15 / blaTEM', baseN: 1650, annualGrowth: 0.03 },
        malaria: { baseRate: 0.420, target: 'Plasmodium falciparum', gene: 'Pfmdr1 / Pfdhfr S108N', baseN: 2800, annualGrowth: -0.01 },
        nosocomial: { baseRate: 0.680, target: 'Pseudomonas aeruginosa', gene: 'blaVIM / blaIMP (MBL)', baseN: 1250, annualGrowth: 0.035 },
        tb: { baseRate: 0.118, target: 'Mycobacterium tuberculosis', gene: 'katG S315T (INH-R)', baseN: 2900, annualGrowth: 0.008 },
        cholera: { baseRate: 0.965, target: 'Vibrio cholerae O1', gene: 'ctxB / gyrA S83I', baseN: 2200, annualGrowth: 0.045 },
      },
    },
    {
      id: 'GEO-CMR-NOR',
      country: 'Cameroun',
      city: 'Garoua / Maroua (Bassin Lac Tchad)',
      countryCode: 'CMR',
      region: 'Afrique Centrale (Zone Sahélienne)',
      lat: 9.300,
      lng: 13.397,
      focalCenters: ['Hôpital Régional de Garoua', 'Hôpital Régional de Maroua'],
      activeHotspot: true,
      rates: {
        amr: { baseRate: 0.610, target: 'Salmonella enterica', gene: 'blaCTX-M / qnrS1', baseN: 1200, annualGrowth: 0.028 },
        malaria: { baseRate: 0.580, target: 'Plasmodium falciparum', gene: 'Pfcrt K76T / Pfdhps A437G', baseN: 3900, annualGrowth: -0.005 },
        nosocomial: { baseRate: 0.590, target: 'Staphylococcus aureus', gene: 'mecA (MRSA)', baseN: 880, annualGrowth: 0.02 },
        tb: { baseRate: 0.105, target: 'Mycobacterium tuberculosis', gene: 'rpoB S531L', baseN: 1800, annualGrowth: 0.012 },
        cholera: { baseRate: 0.990, target: 'Vibrio cholerae O1 El Tor', gene: 'ctxA / SXT integron', baseN: 3100, annualGrowth: 0.06 },
      },
    },
    {
      id: 'GEO-CMR-NWD',
      country: 'Cameroun',
      city: 'Bamenda (Nord-Ouest)',
      countryCode: 'CMR',
      region: 'Afrique Centrale (Hauts Plateaux)',
      lat: 5.963,
      lng: 10.159,
      focalCenters: ['Bamenda Regional Hospital', 'Mbingo Baptist Hospital'],
      activeHotspot: false,
      rates: {
        amr: { baseRate: 0.540, target: 'Klebsiella pneumoniae', gene: 'blaSHV / blaCTX-M', baseN: 980, annualGrowth: 0.02 },
        malaria: { baseRate: 0.310, target: 'Plasmodium falciparum', gene: 'Pfcrt K76T', baseN: 2100, annualGrowth: -0.02 },
        nosocomial: { baseRate: 0.560, target: 'Enterococcus faecium', gene: 'vanA (VRE)', baseN: 670, annualGrowth: 0.015 },
        tb: { baseRate: 0.092, target: 'Mycobacterium tuberculosis', gene: 'rpoB S531L', baseN: 1500, annualGrowth: 0.005 },
        cholera: { baseRate: 0.620, target: 'Vibrio cholerae', gene: 'ctxA', baseN: 820, annualGrowth: 0.02 },
      },
    },
    {
      id: 'GEO-NGA-LOS',
      country: 'Nigéria',
      city: 'Lagos / Ibadan',
      countryCode: 'NGA',
      region: 'Afrique de l’Ouest / Golfe de Guinée',
      lat: 6.524,
      lng: 3.379,
      focalCenters: ['Lagos University Teaching Hospital (LUTH)', 'UCH Ibadan', 'NIMR Yaba'],
      activeHotspot: true,
      rates: {
        amr: { baseRate: 0.645, target: 'Escherichia coli', gene: 'blaCTX-M-15 / blaOXA-1', baseN: 3200, annualGrowth: 0.032 },
        malaria: { baseRate: 0.510, target: 'Plasmodium falciparum', gene: 'Pfdhps A437G / Pfcrt', baseN: 4800, annualGrowth: -0.01 },
        nosocomial: { baseRate: 0.685, target: 'Staphylococcus aureus', gene: 'mecA (MRSA ST8)', baseN: 2400, annualGrowth: 0.025 },
        tb: { baseRate: 0.155, target: 'Mycobacterium tuberculosis', gene: 'katG S315T / rpoB', baseN: 3900, annualGrowth: 0.014 },
        cholera: { baseRate: 0.910, target: 'Vibrio cholerae O1', gene: 'ctxA / gyrA S83Y', baseN: 3600, annualGrowth: 0.048 },
      },
    },
    {
      id: 'GEO-NGA-KAN',
      country: 'Nigéria',
      city: 'Kano / Abuja',
      countryCode: 'NGA',
      region: 'Afrique de l’Ouest (Zone Nord)',
      lat: 12.002,
      lng: 8.591,
      focalCenters: ['Aminu Kano Teaching Hospital', 'National Hospital Abuja'],
      activeHotspot: true,
      rates: {
        amr: { baseRate: 0.590, target: 'Klebsiella pneumoniae', gene: 'blaNDM-1 / blaCTX-M', baseN: 2100, annualGrowth: 0.028 },
        malaria: { baseRate: 0.540, target: 'Plasmodium falciparum', gene: 'Pfcrt / Pfmdr1', baseN: 3400, annualGrowth: -0.008 },
        nosocomial: { baseRate: 0.630, target: 'Pseudomonas aeruginosa', gene: 'blaVIM', baseN: 1400, annualGrowth: 0.02 },
        tb: { baseRate: 0.138, target: 'Mycobacterium tuberculosis', gene: 'rpoB S531L', baseN: 2700, annualGrowth: 0.01 },
        cholera: { baseRate: 0.930, target: 'Vibrio cholerae O1', gene: 'ctxA / SXT', baseN: 2900, annualGrowth: 0.05 },
      },
    },
    {
      id: 'GEO-TCD-NDJ',
      country: 'Tchad',
      city: 'N’Djamena (Bassin Lac Tchad)',
      countryCode: 'TCD',
      region: 'Afrique Centrale (CEMAC)',
      lat: 12.134,
      lng: 15.055,
      focalCenters: ['Hôpital Général de Référence Nationale de N\'Djamena', 'Hôpital de la Renaissance'],
      activeHotspot: true,
      rates: {
        amr: { baseRate: 0.582, target: 'Klebsiella pneumoniae', gene: 'blaCTX-M-15', baseN: 1300, annualGrowth: 0.025 },
        malaria: { baseRate: 0.440, target: 'Plasmodium falciparum', gene: 'Pfcrt K76T', baseN: 2600, annualGrowth: -0.01 },
        nosocomial: { baseRate: 0.610, target: 'Staphylococcus aureus', gene: 'mecA (MRSA)', baseN: 1100, annualGrowth: 0.02 },
        tb: { baseRate: 0.110, target: 'Mycobacterium tuberculosis', gene: 'katG S315T', baseN: 1600, annualGrowth: 0.015 },
        cholera: { baseRate: 0.940, target: 'Vibrio cholerae O1', gene: 'ctxA / SXT element', baseN: 2400, annualGrowth: 0.06 },
      },
    },
    {
      id: 'GEO-GAB-LBV',
      country: 'Gabon',
      city: 'Libreville / Franceville',
      countryCode: 'GAB',
      region: 'Afrique Centrale (CEMAC)',
      lat: 0.416,
      lng: 9.467,
      focalCenters: ['Centre Hospitalier Universitaire de Libreville (CHUL)', 'CIRMF Franceville'],
      activeHotspot: false,
      rates: {
        amr: { baseRate: 0.554, target: 'Enterobacteriaceae', gene: 'blaSHV / blaTEM', baseN: 1100, annualGrowth: 0.02 },
        malaria: { baseRate: 0.380, target: 'Plasmodium falciparum', gene: 'Pfmdr1 N86Y', baseN: 2200, annualGrowth: -0.02 },
        nosocomial: { baseRate: 0.580, target: 'Pseudomonas aeruginosa', gene: 'blaVIM (MBL)', baseN: 950, annualGrowth: 0.03 },
        tb: { baseRate: 0.098, target: 'Mycobacterium tuberculosis', gene: 'rpoB S531L', baseN: 1400, annualGrowth: 0.008 },
        cholera: { baseRate: 0.650, target: 'Salmonella enterica', gene: 'catA1 (MDR)', baseN: 890, annualGrowth: 0.02 },
      },
    },
    {
      id: 'GEO-COD-KIN',
      country: 'Rép. Dém. du Congo',
      city: 'Kinshasa (Pool Malebo)',
      countryCode: 'COD',
      region: 'Afrique Centrale / Bassin du Congo',
      lat: -4.441,
      lng: 15.266,
      focalCenters: ['Institut National de Recherche Biomédicale (INRB)', 'Cliniques Universitaires de Kinshasa'],
      activeHotspot: true,
      rates: {
        amr: { baseRate: 0.655, target: 'Escherichia coli', gene: 'blaCTX-M / blaOXA-48', baseN: 2800, annualGrowth: 0.032 },
        malaria: { baseRate: 0.490, target: 'Plasmodium falciparum', gene: 'Pfdhps / Pfmdr1', baseN: 4200, annualGrowth: 0.005 },
        nosocomial: { baseRate: 0.690, target: 'Acinetobacter baumannii', gene: 'blaOXA-23', baseN: 1700, annualGrowth: 0.035 },
        tb: { baseRate: 0.142, target: 'Mycobacterium tuberculosis', gene: 'rpoB S531L / gyrA', baseN: 3200, annualGrowth: 0.018 },
        cholera: { baseRate: 0.945, target: 'Vibrio cholerae O1', gene: 'ctxA / gyrA S83L', baseN: 3900, annualGrowth: 0.05 },
      },
    },
    {
      id: 'GEO-COD-GOM',
      country: 'Rép. Dém. du Congo',
      city: 'Goma (Nord-Kivu / Grands Lacs)',
      countryCode: 'COD',
      region: 'Afrique Centrale (Grands Lacs)',
      lat: -1.679,
      lng: 29.222,
      focalCenters: ['Hôpital Provincial du Nord-Kivu', 'Centre de Santé Heal Africa Goma'],
      activeHotspot: true,
      rates: {
        amr: { baseRate: 0.630, target: 'Klebsiella pneumoniae', gene: 'blaNDM-1 / blaCTX-M', baseN: 1900, annualGrowth: 0.03 },
        malaria: { baseRate: 0.460, target: 'Plasmodium falciparum', gene: 'Pfcrt K76T', baseN: 3100, annualGrowth: 0.01 },
        nosocomial: { baseRate: 0.650, target: 'Staphylococcus aureus', gene: 'mecA', baseN: 1200, annualGrowth: 0.025 },
        tb: { baseRate: 0.150, target: 'Mycobacterium tuberculosis', gene: 'rpoB / katG', baseN: 2100, annualGrowth: 0.02 },
        cholera: { baseRate: 0.960, target: 'Vibrio cholerae O1', gene: 'ctxA / SXT', baseN: 3500, annualGrowth: 0.055 },
      },
    },
    {
      id: 'GEO-CAF-BGF',
      country: 'République Centrafricaine',
      city: 'Bangui (Oubangui)',
      countryCode: 'CAF',
      region: 'Afrique Centrale (CEMAC)',
      lat: 4.394,
      lng: 18.558,
      focalCenters: ['Institut Pasteur de Bangui', 'Complexe Pédiatrique de Bangui'],
      activeHotspot: true,
      rates: {
        amr: { baseRate: 0.620, target: 'Enterobacter cloacae', gene: 'blaCTX-M-15', baseN: 950, annualGrowth: 0.028 },
        malaria: { baseRate: 0.520, target: 'Plasmodium falciparum', gene: 'Pfcrt / Pfdhps', baseN: 2400, annualGrowth: 0.005 },
        nosocomial: { baseRate: 0.640, target: 'Acinetobacter baumannii', gene: 'blaOXA-23', baseN: 720, annualGrowth: 0.03 },
        tb: { baseRate: 0.130, target: 'Mycobacterium tuberculosis', gene: 'rpoB S531L', baseN: 1600, annualGrowth: 0.015 },
        cholera: { baseRate: 0.880, target: 'Vibrio cholerae O1', gene: 'ctxA', baseN: 1400, annualGrowth: 0.04 },
      },
    },
    {
      id: 'GEO-COG-BZV',
      country: 'Congo',
      city: 'Brazzaville',
      countryCode: 'COG',
      region: 'Afrique Centrale (CEMAC)',
      lat: -4.263,
      lng: 15.283,
      focalCenters: ['Centre Hospitalier et Universitaire de Brazzaville (CHUB)', 'Laboratoire National de Santé Publique'],
      activeHotspot: false,
      rates: {
        amr: { baseRate: 0.560, target: 'Klebsiella pneumoniae', gene: 'blaCTX-M / blaTEM', baseN: 1200, annualGrowth: 0.022 },
        malaria: { baseRate: 0.430, target: 'Plasmodium falciparum', gene: 'Pfcrt K76T', baseN: 2200, annualGrowth: -0.015 },
        nosocomial: { baseRate: 0.570, target: 'Staphylococcus aureus', gene: 'mecA', baseN: 890, annualGrowth: 0.02 },
        tb: { baseRate: 0.110, target: 'Mycobacterium tuberculosis', gene: 'rpoB S531L', baseN: 1500, annualGrowth: 0.01 },
        cholera: { baseRate: 0.740, target: 'Vibrio cholerae', gene: 'ctxA', baseN: 1100, annualGrowth: 0.03 },
      },
    },
    {
      id: 'GEO-SEN-DKR',
      country: 'Sénégal',
      city: 'Dakar / Saint-Louis',
      countryCode: 'SEN',
      region: 'Afrique de l’Ouest',
      lat: 14.716,
      lng: -17.467,
      focalCenters: ['Institut Pasteur de Dakar', 'CHU de Fann Dakar', 'Hôpital Principal'],
      activeHotspot: false,
      rates: {
        amr: { baseRate: 0.420, target: 'Escherichia coli', gene: 'blaCTX-M-15', baseN: 1800, annualGrowth: 0.018 },
        malaria: { baseRate: 0.160, target: 'Plasmodium falciparum', gene: 'Pfcrt K76T', baseN: 2900, annualGrowth: -0.025 },
        nosocomial: { baseRate: 0.460, target: 'Staphylococcus aureus', gene: 'mecA', baseN: 1400, annualGrowth: 0.015 },
        tb: { baseRate: 0.072, target: 'Mycobacterium tuberculosis', gene: 'katG S315T', baseN: 2100, annualGrowth: -0.008 },
        cholera: { baseRate: 0.580, target: 'Vibrio cholerae', gene: 'ctxA', baseN: 1200, annualGrowth: 0.01 },
      },
    },
    {
      id: 'GEO-CIV-ABJ',
      country: 'Côte d’Ivoire',
      city: 'Abidjan (Cocody / Treichville)',
      countryCode: 'CIV',
      region: 'Afrique de l’Ouest',
      lat: 5.360,
      lng: -4.008,
      focalCenters: ['Institut Pasteur de Côte d’Ivoire (IPCI)', 'CHU de Treichville', 'CHU de Cocody'],
      activeHotspot: false,
      rates: {
        amr: { baseRate: 0.495, target: 'Klebsiella pneumoniae', gene: 'blaCTX-M-15 / blaOXA-48', baseN: 2100, annualGrowth: 0.025 },
        malaria: { baseRate: 0.380, target: 'Plasmodium falciparum', gene: 'Pfcrt / Pfdhps', baseN: 3300, annualGrowth: -0.015 },
        nosocomial: { baseRate: 0.530, target: 'Pseudomonas aeruginosa', gene: 'blaVIM', baseN: 1300, annualGrowth: 0.02 },
        tb: { baseRate: 0.095, target: 'Mycobacterium tuberculosis', gene: 'rpoB S531L', baseN: 2200, annualGrowth: 0.006 },
        cholera: { baseRate: 0.690, target: 'Vibrio cholerae', gene: 'ctxA', baseN: 1500, annualGrowth: 0.025 },
      },
    },
    {
      id: 'GEO-KEN-NBO',
      country: 'Kenya',
      city: 'Nairobi / Kisumu',
      countryCode: 'KEN',
      region: 'Afrique de l’Est',
      lat: -1.292,
      lng: 36.821,
      focalCenters: ['KEMRI Center for Microbiology Research', 'Kenyatta National Hospital'],
      activeHotspot: false,
      rates: {
        amr: { baseRate: 0.485, target: 'Klebsiella pneumoniae', gene: 'blaNDM-1 / blaCTX-M', baseN: 2300, annualGrowth: 0.02 },
        malaria: { baseRate: 0.280, target: 'Plasmodium falciparum', gene: 'Pfkelch13 (675V)', baseN: 4100, annualGrowth: 0.015 },
        nosocomial: { baseRate: 0.510, target: 'Pseudomonas aeruginosa', gene: 'blaVIM', baseN: 1600, annualGrowth: 0.02 },
        tb: { baseRate: 0.085, target: 'Mycobacterium tuberculosis', gene: 'rpoB S531L', baseN: 3100, annualGrowth: -0.005 },
        cholera: { baseRate: 0.720, target: 'Vibrio cholerae', gene: 'SXT element', baseN: 2100, annualGrowth: 0.02 },
      },
    },
    {
      id: 'GEO-ZAF-JNB',
      country: 'Afrique du Sud',
      city: 'Johannesburg / Cape Town',
      countryCode: 'ZAF',
      region: 'Afrique Australe',
      lat: -26.204,
      lng: 28.047,
      focalCenters: ['National Institute for Communicable Diseases (NICD)', 'Groote Schuur Hospital', 'Chris Hani Baragwanath'],
      activeHotspot: false,
      rates: {
        amr: { baseRate: 0.442, target: 'Klebsiella pneumoniae', gene: 'blaOXA-48-like / blaNDM', baseN: 4200, annualGrowth: 0.015 },
        malaria: { baseRate: 0.060, target: 'Plasmodium falciparum', gene: 'Pfcrt K76T', baseN: 1100, annualGrowth: -0.03 },
        nosocomial: { baseRate: 0.540, target: 'Staphylococcus aureus', gene: 'mecA (MRSA USA300)', baseN: 3400, annualGrowth: 0.01 },
        tb: { baseRate: 0.165, target: 'Mycobacterium tuberculosis', gene: 'rpoB S531L / pncA (XDR-TB)', baseN: 6200, annualGrowth: 0.005 },
        cholera: { baseRate: 0.410, target: 'Shigella flexneri', gene: 'blaOXA-1', baseN: 1600, annualGrowth: 0.01 },
      },
    },
    {
      id: 'GEO-IND-DEL',
      country: 'Inde',
      city: 'New Delhi / Mumbai',
      countryCode: 'IND',
      region: 'Asie du Sud (Global South)',
      lat: 28.613,
      lng: 77.209,
      focalCenters: ['All India Institute of Medical Sciences (AIIMS)', 'ICMR National Institute of Cholera & Enteric Diseases'],
      activeHotspot: true,
      rates: {
        amr: { baseRate: 0.735, target: 'Klebsiella pneumoniae', gene: 'blaNDM-5 / blaOXA-48 / blaCTX-M-15', baseN: 6200, annualGrowth: 0.04 },
        malaria: { baseRate: 0.290, target: 'Plasmodium falciparum', gene: 'Pfcrt / Pfmdr1', baseN: 3800, annualGrowth: -0.02 },
        nosocomial: { baseRate: 0.760, target: 'Acinetobacter baumannii', gene: 'blaNDM / blaOXA-23', baseN: 4400, annualGrowth: 0.04 },
        tb: { baseRate: 0.188, target: 'Mycobacterium tuberculosis', gene: 'rpoB / katG / gyrA (MDR/XDR)', baseN: 7900, annualGrowth: 0.015 },
        cholera: { baseRate: 0.960, target: 'Vibrio cholerae O1 (Haitian variant)', gene: 'ctxB7 / SXT element', baseN: 4900, annualGrowth: 0.03 },
      },
    },
    {
      id: 'GEO-VNM-HAN',
      country: 'Vietnam',
      city: 'Hanoi / Hô Chi Minh (Mékong)',
      countryCode: 'VNM',
      region: 'Asie du Sud-Est',
      lat: 10.823,
      lng: 106.629,
      focalCenters: ['Institut Pasteur de Ho Chi Minh Ville', 'National Institute of Hygiene and Epidemiology Hanoi'],
      activeHotspot: true,
      rates: {
        amr: { baseRate: 0.680, target: 'Escherichia coli', gene: 'mcr-1 (Colistine-R) / blaCTX-M-55', baseN: 3400, annualGrowth: 0.035 },
        malaria: { baseRate: 0.620, target: 'Plasmodium falciparum', gene: 'Pfkelch13 (C580Y Artemisinin-R)', baseN: 2700, annualGrowth: 0.05 },
        nosocomial: { baseRate: 0.690, target: 'Acinetobacter baumannii', gene: 'blaOXA-23', baseN: 2100, annualGrowth: 0.03 },
        tb: { baseRate: 0.115, target: 'Mycobacterium tuberculosis', gene: 'rpoB S531L', baseN: 2800, annualGrowth: 0.005 },
        cholera: { baseRate: 0.710, target: 'Campylobacter jejuni', gene: 'gyrA (T86I Quinolone-R)', baseN: 1700, annualGrowth: 0.02 },
      },
    },
    {
      id: 'GEO-BRA-SAO',
      country: 'Brésil',
      city: 'São Paulo / Rio de Janeiro',
      countryCode: 'BRA',
      region: 'Amérique Latine (Global South)',
      lat: -23.550,
      lng: -46.633,
      focalCenters: ['Fundação Oswaldo Cruz (Fiocruz)', 'Hospital das Clínicas da FMUSP'],
      activeHotspot: false,
      rates: {
        amr: { baseRate: 0.490, target: 'Klebsiella pneumoniae', gene: 'blaKPC-2 / blaNDM-1', baseN: 3800, annualGrowth: 0.02 },
        malaria: { baseRate: 0.180, target: 'Plasmodium falciparum / vivax', gene: 'Pfcrt K76T / Pvdhfr', baseN: 2300, annualGrowth: -0.015 },
        nosocomial: { baseRate: 0.520, target: 'Pseudomonas aeruginosa', gene: 'blaSPM-1 (MBL)', baseN: 1900, annualGrowth: 0.015 },
        tb: { baseRate: 0.065, target: 'Mycobacterium tuberculosis', gene: 'rpoB S531L', baseN: 2600, annualGrowth: -0.005 },
        cholera: { baseRate: 0.480, target: 'Enterotoxigenic E. coli (ETEC)', gene: 'blaCTX-M', baseN: 1500, annualGrowth: 0.01 },
      },
    },
    {
      id: 'GEO-FRA-PAR',
      country: 'France',
      city: 'Paris / Lyon',
      countryCode: 'FRA',
      region: 'Europe (Observatoire International)',
      lat: 48.856,
      lng: 2.352,
      focalCenters: ['Institut Pasteur Paris', 'Hospices Civils de Lyon', 'AP-HP'],
      activeHotspot: false,
      rates: {
        amr: { baseRate: 0.145, target: 'Klebsiella pneumoniae', gene: 'blaOXA-48 / blaCTX-M-15', baseN: 5100, annualGrowth: 0.005 },
        malaria: { baseRate: 0.005, target: 'Plasmodium falciparum (Importé)', gene: 'Pfcrt', baseN: 450, annualGrowth: 0.0 },
        nosocomial: { baseRate: 0.220, target: 'Staphylococcus aureus', gene: 'mecA (MRSA)', baseN: 3600, annualGrowth: -0.005 },
        tb: { baseRate: 0.021, target: 'Mycobacterium tuberculosis', gene: 'rpoB', baseN: 2400, annualGrowth: -0.002 },
        cholera: { baseRate: 0.080, target: 'Vibrio cholerae (Cas sentinelles)', gene: 'ctxA', baseN: 350, annualGrowth: 0.0 },
      },
    },
    {
      id: 'GEO-CHE-GVA',
      country: 'Suisse (Genève)',
      city: 'Genève (Siège OMS / HUG)',
      countryCode: 'CHE',
      region: 'Coordination Internationale OMS',
      lat: 46.204,
      lng: 6.143,
      focalCenters: ['Organisation Mondiale de la Santé (HQ)', 'Hôpitaux Universitaires de Genève (HUG)'],
      activeHotspot: false,
      rates: {
        amr: { baseRate: 0.110, target: 'Enterobacteriaceae', gene: 'blaCTX-M', baseN: 2900, annualGrowth: 0.002 },
        malaria: { baseRate: 0.002, target: 'Surveillance Globale', gene: 'Pfcrt', baseN: 300, annualGrowth: 0.0 },
        nosocomial: { baseRate: 0.180, target: 'Pseudomonas aeruginosa', gene: 'blaVIM', baseN: 1800, annualGrowth: -0.004 },
        tb: { baseRate: 0.015, target: 'Mycobacterium tuberculosis', gene: 'rpoB', baseN: 1200, annualGrowth: -0.001 },
        cholera: { baseRate: 0.050, target: 'Veille Internationale', gene: 'ctxA', baseN: 200, annualGrowth: 0.0 },
      },
    },
    {
      id: 'GEO-USA-ATL',
      country: 'États-Unis',
      city: 'Atlanta / Bethesda',
      countryCode: 'USA',
      region: 'Amérique du Nord (CDC / NIH)',
      lat: 33.749,
      lng: -84.387,
      focalCenters: ['Centers for Disease Control and Prevention (CDC)', 'National Institutes of Health (NIH)'],
      activeHotspot: false,
      rates: {
        amr: { baseRate: 0.185, target: 'Klebsiella pneumoniae', gene: 'blaKPC-2 / blaKPC-3', baseN: 7200, annualGrowth: 0.008 },
        malaria: { baseRate: 0.004, target: 'Plasmodium falciparum (Voyageurs)', gene: 'Pfcrt', baseN: 600, annualGrowth: 0.0 },
        nosocomial: { baseRate: 0.310, target: 'Staphylococcus aureus', gene: 'mecA (MRSA USA100/300)', baseN: 5400, annualGrowth: -0.002 },
        tb: { baseRate: 0.018, target: 'Mycobacterium tuberculosis', gene: 'rpoB', baseN: 3900, annualGrowth: -0.003 },
        cholera: { baseRate: 0.060, target: 'Vibrio vulnificus / cholerae', gene: 'ctxA', baseN: 500, annualGrowth: 0.002 },
      },
    },
  ];

  const yearOffset = year - 2026; // 0 for 2026, -5 for 2021

  const nodes: GeoEpidemiologyNode[] = baseNodes.map((b) => {
    const topicConfig = b.rates[topicCode] || b.rates.amr;
    // Calculate historical or projected prevalence based on annual growth rate
    const calculatedRate = Math.max(0.005, Math.min(0.99, topicConfig.baseRate + yearOffset * topicConfig.annualGrowth));
    const calculatedN = Math.max(100, Math.round(topicConfig.baseN * (1 + yearOffset * 0.08)));

    const alertLevel: 'critical' | 'high' | 'moderate' | 'stable' =
      calculatedRate >= 0.65 ? 'critical' : calculatedRate >= 0.45 ? 'high' : calculatedRate >= 0.20 ? 'moderate' : 'stable';

    // Build 6-year historical timeline evolution array (2021 to 2026)
    const evolution = [2021, 2022, 2023, 2024, 2025, 2026].map((yr) => {
      const yrOff = yr - 2026;
      return {
        year: yr,
        rate: Math.max(0.005, Math.min(0.99, topicConfig.baseRate + yrOff * topicConfig.annualGrowth)),
        n: Math.max(100, Math.round(topicConfig.baseN * (1 + yrOff * 0.08))),
      };
    });

    return {
      id: b.id,
      country: b.country,
      city: b.city,
      countryCode: b.countryCode,
      region: b.region,
      lat: b.lat,
      lng: b.lng,
      focalCenters: b.focalCenters,
      pooledRate: calculatedRate,
      totalN: calculatedN,
      studyCount: Math.max(3, Math.round(calculatedN / 180)),
      dominantTarget: topicConfig.target,
      dominantGene: topicConfig.gene,
      alertLevel,
      evolution,
      lastReportDate: `2026-08-${15 + (b.id.charCodeAt(6) % 10)}`,
      activeHotspot: b.activeHotspot && calculatedRate >= 0.5,
    };
  });

  const totalCountriesMonitored = nodes.length;
  const emergingHotspotsCount = nodes.filter((n) => n.activeHotspot).length;
  const globalAverageRate = nodes.reduce((acc, curr) => acc + curr.pooledRate, 0) / nodes.length;
  const highestPrevalenceRegion = nodes.slice().sort((a, b) => b.pooledRate - a.pooledRate)[0]?.city || 'Yaoundé (Centre)';

  return {
    nodes,
    summary: {
      totalCountriesMonitored,
      highestPrevalenceRegion,
      emergingHotspotsCount,
      globalAverageRate,
    },
  };
}
