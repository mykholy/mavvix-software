import { ImageResponse } from "next/og";
export const alt = "Mavvix Software — Digital solutions built around your business";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",padding:"76px",background:"linear-gradient(130deg,#071629,#0d3254)",color:"#fff",fontFamily:"Arial"}}>
      <div style={{display:"flex",flexDirection:"column",gap:25,width:"75%"}}>
        <div style={{fontSize:26,color:"#4ed9e6",fontWeight:700,letterSpacing:3}}>MAVVIX SOFTWARE</div>
        <div style={{fontSize:70,fontWeight:800,lineHeight:1.07}}>Technology that moves your business forward.</div>
        <div style={{fontSize:26,color:"#c5d4e7",lineHeight:1.4}}>Websites · E-commerce · Business Systems · Automation</div>
      </div>
      <div style={{display:"flex",width:190,height:190,alignItems:"center",justifyContent:"center",borderRadius:45,background:"linear-gradient(135deg,#1e7fff,#13dbc3)",fontSize:140,fontWeight:800,color:"#081729"}}>M</div>
    </div>, size
  );
}
