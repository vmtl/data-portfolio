import { ImageResponse } from "next/og";

export const alt = "Eric Williams — From raw data to operational intelligence";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{display:"flex", flexDirection:"column", width:"100%", height:"100%", background:"#A1263D", color:"#FBF5EB", padding:48}}>
        <div style={{display:"flex", flexDirection:"column", flex:1, border:"2px solid #D4B578", padding:"48px 56px", justifyContent:"space-between"}}>
          <div style={{display:"flex", alignItems:"center", justifyContent:"space-between"}}>
            <div style={{display:"flex", fontSize:35, fontWeight:700, color:"#FFE4A6"}}>Eric Williams</div>
            <div style={{display:"flex", fontSize:20, color:"#FFE4A6"}}>PROFESSIONAL PORTFOLIO</div>
          </div>
          <div style={{display:"flex", flexDirection:"column"}}>
            <div style={{display:"flex", fontSize:65, fontWeight:700, letterSpacing:-2}}>From raw data to</div>
            <div style={{display:"flex", fontSize:65, fontWeight:700, letterSpacing:-2, color:"#FFE4A6"}}>operational intelligence.</div>
          </div>
          <div style={{display:"flex", borderTop:"1px solid #D4B578", paddingTop:23, fontSize:24, color:"#FBF5EB"}}>Data analytics / Data engineering / Business intelligence</div>
        </div>
      </div>
    ),
    size,
  );
}
