import { ExtractedFinding, MetaAnalysisResult, StudyStat } from '../types';

/**
 * Clean sample size N
 */
export function cleanN(val: any): number {
  if (val === null || val === undefined) return NaN;
  const str = String(val).trim().toUpperCase();
  if (['ND', 'NONE', 'NULL', 'NAN', 'NA', ''].includes(str)) return NaN;
  const match = String(val).replace(/,/g, '').match(/\d+/);
  return match ? parseInt(match[0], 10) : NaN;
}

/**
 * Clean prevalence rate (converts to 0..1 scale)
 */
export function cleanRate(val: any): number {
  if (val === null || val === undefined) return NaN;
  const str = String(val).trim().toUpperCase();
  if (['ND', 'NONE', 'NULL', 'NAN', 'NA', ''].includes(str)) return NaN;
  const match = String(val).replace(/,/g, '.').match(/([0-9.]+)/);
  if (match) {
    const raw = match[1];
    if (raw === '.') return NaN;
    const num = parseFloat(raw);
    if (isNaN(num)) return NaN;
    return num <= 1 ? num : num / 100.0;
  }
  return NaN;
}

/**
 * Approximate Chi-square cumulative distribution function for Cochran's Q test p-value
 */
function chiSquarePValue(q: number, df: number): number {
  if (df <= 0 || isNaN(q) || q < 0) return 1.0;
  // Wilson-Hilferty transformation approximation
  const s = Math.sqrt(2 / (9 * df));
  const z = (Math.pow(q / df, 1 / 3) - (1 - 2 / (9 * df))) / s;
  // standard normal CDF approximation
  const normalCdf = (x: number) => {
    const b1 = 0.319381530;
    const b2 = -0.356563782;
    const b3 = 1.781477937;
    const b4 = -1.821255978;
    const b5 = 1.330274429;
    const p = 0.2316419;
    const c = 0.39894228;
    if (x >= 0) {
      const t = 1.0 / (1.0 + p * x);
      return 1.0 - c * Math.exp(-x * x / 2.0) * t * (t * (t * (t * (t * b5 + b4) + b3) + b2) + b1);
    } else {
      const t = 1.0 / (1.0 - p * x);
      return c * Math.exp(-x * x / 2.0) * t * (t * (t * (t * (t * b5 + b4) + b3) + b2) + b1);
    }
  };
  return Math.max(0, Math.min(1, 1 - normalCdf(z)));
}

/**
 * DerSimonian-Laird Random-Effects Meta-Analysis for Prevalence Proportions
 */
export function calculateDerSimonianLaird(findings: ExtractedFinding[]): MetaAnalysisResult | null {
  const validStudies: StudyStat[] = [];

  for (const item of findings) {
    const n = item.nClean;
    let p = item.rateClean;

    if (!isNaN(p) && !isNaN(n) && n > 0) {
      // Continuity correction for boundary proportions
      if (p <= 0) p = 0.0001;
      if (p >= 1) p = 0.9999;

      const variance = (p * (1 - p)) / n;
      const weightFixed = 1 / variance;

      validStudies.push({
        id: item.id || item.articleId,
        title: item.title,
        target: item.target,
        gene: item.gene,
        n,
        p,
        variance,
        weightFixed,
        weightRandom: 0,
        ciLower: Math.max(0, p - 1.96 * Math.sqrt(variance)),
        ciUpper: Math.min(1, p + 1.96 * Math.sqrt(variance)),
        url: item.url,
      });
    }
  }

  const k = validStudies.length;
  if (k === 0) return null;

  const totalN = validStudies.reduce((acc, s) => acc + s.n, 0);

  if (k === 1) {
    const single = validStudies[0];
    single.weightRandom = 100;
    return {
      studies: validStudies,
      pooledP: single.p,
      ciLower: single.ciLower,
      ciUpper: single.ciUpper,
      iSquared: 0,
      qStat: 0,
      df: 0,
      tauSquared: 0,
      pValueQ: 1,
      totalN,
      fixedP: single.p,
    };
  }

  // Fixed Effect Pooling
  const wFixedSum = validStudies.reduce((acc, s) => acc + s.weightFixed, 0);
  const pFixed = validStudies.reduce((acc, s) => acc + s.weightFixed * s.p, 0) / wFixedSum;

  // Cochran's Q statistic
  const qStat = validStudies.reduce((acc, s) => acc + s.weightFixed * Math.pow(s.p - pFixed, 2), 0);
  const df = k - 1;

  // Higgins & Thompson I²
  const iSquared = qStat > df ? ((qStat - df) / qStat) * 100 : 0.0;

  // DerSimonian-Laird constant C
  const sumWFixedSquared = validStudies.reduce((acc, s) => acc + Math.pow(s.weightFixed, 2), 0);
  const cConst = wFixedSum - (sumWFixedSquared / wFixedSum);

  // Between-study variance Tau²
  const tauSquared = cConst > 0 && qStat > df ? (qStat - df) / cConst : 0.0;

  // Random Effect Weights
  let wRandomSum = 0;
  let wpRandomSum = 0;

  for (const study of validStudies) {
    const wR = 1 / (study.variance + tauSquared);
    study.weightRandom = wR;
    wRandomSum += wR;
    wpRandomSum += wR * study.p;
  }

  // Pooled prevalence under random-effects model
  const pooledP = wpRandomSum / wRandomSum;
  const pooledSE = Math.sqrt(1 / wRandomSum);
  const ciLower = Math.max(0, pooledP - 1.96 * pooledSE);
  const ciUpper = Math.min(1, pooledP + 1.96 * pooledSE);

  const pValueQ = chiSquarePValue(qStat, df);

  return {
    studies: validStudies,
    pooledP,
    ciLower,
    ciUpper,
    iSquared,
    qStat,
    df,
    tauSquared,
    pValueQ,
    totalN,
    fixedP: pFixed,
  };
}
