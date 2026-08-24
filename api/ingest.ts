import { XMLParser } from "fast-xml-parser";

const xmlParser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
});

const USER_AGENT = "MVOGO-Protocol/5.1 (mailto:mvogoeloundouguydieu@gmail.com) AcademicResearch";

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, error: "Method not allowed" });
  }

  const { query, maxResults = 50, thresholdScore = 4, source = "PubMed", demoMode = false, timeWindow = "realtime" } = req.body || {};

  try {
    const rawArticles: any[] = [];
    const querySources = source === "Agrégation Mondiale" || source === "Global Aggregation"
      ? ["PubMed", "EuropePMC"]
      : [source];

    let temporalSuffix = "";
    if (timeWindow === "realtime" || timeWindow === "last1y") {
      temporalSuffix = " AND (2024:2026[dp])";
    } else if (timeWindow === "last30d") {
      temporalSuffix = " AND (\"last 30 days\"[dp])";
    } else if (timeWindow === "last6m") {
      temporalSuffix = " AND (2025/08/01:2026/08/21[dp])";
    } else if (timeWindow === "last5y") {
      temporalSuffix = " AND (2021:2026[dp])";
    }

    const enrichedQuery = `${query || "antimicrobial resistance"}${temporalSuffix}`;

    const perSourceLimit = Math.min(
      Math.max(10, Math.floor(maxResults / querySources.length)),
      demoMode ? 15 : 60
    );

    for (const src of querySources) {
      if (src === "PubMed") {
        try {
          const esearchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(
            enrichedQuery
          )}&retmax=${perSourceLimit}&sort=relevance&retmode=json`;

          const sResp = await fetch(esearchUrl, {
            headers: { "User-Agent": USER_AGENT },
          });

          if (sResp.ok) {
            const sData = await sResp.json();
            const ids: string[] = sData?.esearchresult?.idlist || [];
            if (ids.length > 0) {
              const efetchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=${ids.join(
                ","
              )}&retmode=xml`;
              const fResp = await fetch(efetchUrl, {
                headers: { "User-Agent": USER_AGENT },
              });
              if (fResp.ok) {
                const xml = await fResp.text();
                const parsed = xmlParser.parse(xml);
                const pArticles = parsed?.PubmedArticleSet?.PubmedArticle;
                const arr = Array.isArray(pArticles)
                  ? pArticles
                  : pArticles
                  ? [pArticles]
                  : [];

                for (let i = 0; i < arr.length; i++) {
                  const art = arr[i];
                  const med = art?.MedlineCitation;
                  const pmid = med?.PMID?.["#text"] || med?.PMID || ids[i] || `PMID_${i}`;
                  const title =
                    med?.Article?.ArticleTitle?.["#text"] ||
                    med?.Article?.ArticleTitle ||
                    "Untitled Study";
                  const cleanTitle = typeof title === "string" ? title : String(title);

                  const abstractObj = med?.Article?.Abstract?.AbstractText;
                  let abstractText = "";
                  if (typeof abstractObj === "string") {
                    abstractText = abstractObj;
                  } else if (Array.isArray(abstractObj)) {
                    abstractText = abstractObj
                      .map((x) => (typeof x === "string" ? x : x?.["#text"] || ""))
                      .join(" ");
                  } else if (abstractObj?.["#text"]) {
                    abstractText = abstractObj["#text"];
                  }

                  const journal = med?.Article?.Journal?.Title || "";
                  const year =
                    med?.Article?.Journal?.JournalIssue?.PubDate?.Year ||
                    med?.Article?.ArticleDate?.Year ||
                    "2024";

                  rawArticles.push({
                    id: `PMID:${pmid}`,
                    title: cleanTitle.replace(/<[^>]+>/g, ""),
                    abstract: abstractText.replace(/<[^>]+>/g, ""),
                    source: "PubMed",
                    url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
                    pmid: String(pmid),
                    journal,
                    year: String(year),
                  });
                }
              }
            }
          }
        } catch (e) {
          console.warn("PubMed fetch error in Vercel function:", e);
        }
      }

      if (src === "Europe PMC" || src === "EuropePMC") {
        try {
          const epcUrl = `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(
            enrichedQuery
          )}&resultType=core&pageSize=${perSourceLimit}&format=json`;

          const epcResp = await fetch(epcUrl, {
            headers: { "User-Agent": USER_AGENT },
          });

          if (epcResp.ok) {
            const epcData = await epcResp.json();
            const list = epcData?.resultList?.result || [];
            for (const item of list) {
              const docId = item?.pmid || item?.doi || item?.id || "PMC";
              const title = item?.title || "Untitled";
              const abstract = (item?.abstractText || "").replace(/<[^>]+>/g, "");
              rawArticles.push({
                id: `PMC:${docId}`,
                title,
                abstract,
                source: "EuropePMC",
                url: item?.doi
                  ? `https://doi.org/${item.doi}`
                  : `https://europepmc.org/article/MED/${item.pmid || docId}`,
                doi: item?.doi,
                pmid: item?.pmid,
                journal: item?.journalTitle,
                year: item?.pubYear || "2024",
              });
            }
          }
        } catch (e) {
          console.warn("EuropePMC fetch error in Vercel function:", e);
        }
      }
    }

    if (rawArticles.length === 0) {
      return res.status(200).json({
        success: true,
        articles: [],
        message: "No articles found or network timeout",
      });
    }

    const seenTitles = new Set<string>();
    const uniqueArticles: any[] = [];
    for (const art of rawArticles) {
      const normalized = (art.title || "").toLowerCase().trim();
      if (!seenTitles.has(normalized)) {
        seenTitles.add(normalized);
        uniqueArticles.push(art);
      }
    }

    const pathogens = [
      "klebsiella", "acinetobacter", "plasmodium", "staphylococcus", "escherichia",
      "salmonella", "coli", "aureus", "falciparum", "pneumoniae", "pseudomonas",
      "enterobacter", "streptococcus", "mycobacterium", "tuberculosis", "vibrio",
    ];

    const markers = [
      "mdr", "xdr", "esbl", "mrsa", "resistance", "resistant", "bla", "kdr",
      "ndm", "oxa", "colistin", "msp2", "a437g", "a581g", "ctx-m", "mcr-1",
      "mecA", "pfcrt", "pfmdr1", "kelch13", "k13", "tem", "shv", "carbapenem",
    ];

    const scoredArticles = uniqueArticles.map((art) => {
      const fullText = `${art.title} ${art.abstract}`.toLowerCase();
      let pScore = 0;
      let mScore = 0;

      for (const p of pathogens) {
        if (fullText.includes(p)) pScore += 4;
      }
      for (const m of markers) {
        if (fullText.includes(m)) mScore += 2;
      }

      const totalScore = pScore + mScore;
      const isCritical = demoMode ? true : totalScore >= thresholdScore;

      return {
        ...art,
        score: totalScore,
        prisma: isCritical ? "CRITICAL" : "EXCLUDED",
      };
    });

    return res.status(200).json({
      success: true,
      articles: scoredArticles,
      totalCount: scoredArticles.length,
      criticalCount: scoredArticles.filter((a) => a.prisma === "CRITICAL").length,
    });
  } catch (err: any) {
    return res.status(500).json({ success: false, error: err?.message });
  }
}
