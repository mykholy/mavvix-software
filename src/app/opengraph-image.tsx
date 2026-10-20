import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const alt = "Mavvix Software — Websites, business systems and automation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public", "brand", "logo-dark.png"));
  const src = "data:image/png;base64," + logo.toString("base64");
  return new ImageResponse(
    <div style={{
      width:"100%", height:"100%", display:"flex", flexDirection:"column",
      justifyContent:"center", padding:"78px", gap:"42px",
      background:"linear-gradient(125deg,#071327,#103d66)",color:"#fff",fontFamily:"Arial"
    }}>
      {/* ImageResponse renders its own image tree; using a raster is intentional. */}
      <img src={src} width={470} height={116} alt="" style={{objectFit:"contain"}} />
      <div style={{fontSize:67,fontWeight:800,lineHeight:1.11,maxWidth:1010}}>
        Technology that moves your business forward.
      </div>
      <div style={{fontSize:24,color:"#bad1e7",letterSpacing:1}}>
        Websites · E-commerce · Business Systems · Automation
      </div>
    </div>,size
  );
}
