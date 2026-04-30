const API_BASE = "";

export type SentimentScores = {
  Negative: number;
  Positive: number;
};

export type EmotionScores = {
  Anger: number;
  Fear: number;
  Happy: number;
  Love: number;
  Sadness: number;
};

export type KeywordScore = {
  keyword: string;
  score: number;
};

export type PredictResponse = {
  sentiment: string;
  sentiment_confidence: number;
  sentiment_scores: SentimentScores;
  emotion: string;
  emotion_confidence: number;
  emotion_scores: EmotionScores;
  keywords: string[];
  keyword_scores: KeywordScore[];
  hasil_defect: boolean;
  defect_confidence: number;
  match_score: number;
  is_match: boolean;
  skor_ketidakpuasan: number;
  kepastian_refund: string;
};

export type PredictRequest = {
  nama_produk: string;
  spesifikasi_produk: string;
  review_customer: string;
  rating_customer: number;
  gambar_before?: string;
  gambar_after?: string;
};

async function urlToFile(url: string, filename: string): Promise<File | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    return new File([blob], filename, { type: blob.type });
  } catch {
    return null;
  }
}

export async function predictReview(req: PredictRequest): Promise<PredictResponse> {
  const formData = new FormData();
  formData.append("nama_produk", req.nama_produk);
  formData.append("spesifikasi_produk", req.spesifikasi_produk);
  formData.append("review_customer", req.review_customer);
  formData.append("rating_customer", String(req.rating_customer));

  if (req.gambar_before) {
    const beforeFile = await urlToFile(req.gambar_before, "gambar_before.webp");
    if (beforeFile) formData.append("gambar_before", beforeFile);
  }

  if (req.gambar_after) {
    const afterFile = await urlToFile(req.gambar_after, "gambar_after.webp");
    if (afterFile) formData.append("gambar_after", afterFile);
  }

  const res = await fetch(`${API_BASE}/api/v1/predict`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "Unknown error");
    throw new Error(`API error ${res.status}: ${text}`);
  }

  return res.json();
}

export async function healthCheck(): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/`);
    return res.ok;
  } catch {
    return false;
  }
}
