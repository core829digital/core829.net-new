import { ImageResponse } from "next/og";
import { getPost } from "@/lib/blog";

export const alt = "CORE829 Blog";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Anteprima social di un articolo: titolo e tag. */
export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const post = await getPost(locale, slug);
  const title = post?.title ?? "CORE829 Blog";
  const fontSize = title.length > 90 ? 52 : title.length > 60 ? 62 : 72;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#f8f8f8", color: "#141416" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 700 }}>
          <div style={{ display: "flex", width: 14, height: 14, borderRadius: 14, background: "#ff2743" }} />
          CORE829 Blog
        </div>
        <div style={{ fontSize, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#58585d" }}>
          <div>{post?.tags.join(" · ")}</div>
          <div>core829.net</div>
        </div>
        <div style={{ position: "absolute", right: 0, bottom: 0, width: 14, height: 630, background: "#ff2743" }} />
      </div>
    ),
    size
  );
}
