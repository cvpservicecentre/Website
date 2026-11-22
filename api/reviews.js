/* Vercel serverless function: GET /api/reviews
   Fetches your Google rating and up to 5 reviews from the Places API (New).
   Set two environment variables in Vercel > Project > Settings > Environment Variables:
     GOOGLE_API_KEY   (Places API (New) enabled, key restricted to that API)
     GOOGLE_PLACE_ID  (your shop's Place ID)
   The API key stays on the server and is never sent to visitors. */
module.exports = async (req, res) => {
  const key = process.env.GOOGLE_API_KEY;
  const id = process.env.GOOGLE_PLACE_ID;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (!key || !id) { res.status(200).end(JSON.stringify({ ok: false, reason: "not-configured" })); return; }
  try {
    const r = await fetch("https://places.googleapis.com/v1/places/" + encodeURIComponent(id), {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount,reviews", "Accept-Language": "en" }
    });
    if (!r.ok) throw new Error("places " + r.status);
    const d = await r.json();
    const reviews = (d.reviews || []).map(v => ({
      name: v.authorAttribution && v.authorAttribution.displayName || "Google user",
      photo: v.authorAttribution && v.authorAttribution.photoUri || "",
      url: v.authorAttribution && v.authorAttribution.uri || "",
      rating: v.rating || 5,
      when: v.relativePublishTimeDescription || "",
      text: (v.text && v.text.text) || (v.originalText && v.originalText.text) || ""
    })).filter(v => v.text);
    res.setHeader("Cache-Control", "s-maxage=21600, stale-while-revalidate=86400");
    res.status(200).end(JSON.stringify({ ok: true, rating: d.rating, total: d.userRatingCount, reviews }));
  } catch (e) {
    res.status(200).end(JSON.stringify({ ok: false, reason: "error" }));
  }
};
