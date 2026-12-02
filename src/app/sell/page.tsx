export default function SellPage() {
  return (
    <main style={{minHeight:"100vh",background:"#f7f8f3",padding:"32px 18px",fontFamily:"Arial,Helvetica,sans-serif",color:"#1d2823"}}>
      <div style={{maxWidth:760,margin:"0 auto"}}>
        <a href="/" style={{fontWeight:900,fontSize:24,color:"#123d32",textDecoration:"none"}}>KASUWA</a>
        <section style={{marginTop:48,background:"#123d32",color:"white",borderRadius:18,padding:"36px 28px"}}>
          <p style={{color:"#d7ed9b",fontSize:11,fontWeight:800,letterSpacing:2}}>FOR NIGERIAN BUSINESSES</p>
          <h1 style={{fontSize:"clamp(34px,7vw,54px)",lineHeight:1.04,letterSpacing:-2,margin:"18px 0"}}>Take your shop<br/>to a bigger market.</h1>
          <p style={{lineHeight:1.8,color:"#d0ddd4",maxWidth:520}}>KASUWA is building a place where independent sellers can showcase products and, over time, manage stock, orders and business performance from one place.</p>
        </section>
        <section style={{padding:"28px 4px"}}>
          <h2 style={{fontSize:23,color:"#123d32"}}>Seller early access</h2>
          <p style={{lineHeight:1.8,color:"#68756c"}}>We are preparing the seller experience. At this stage, this page collects interest only; it does not create a shop or accept products and payments.</p>
          <a href="mailto:hello@kasuwa.ng?subject=KASUWA%20seller%20early%20access&body=Hello%20KASUWA%2C%0A%0AI%20am%20interested%20in%20joining%20as%20an%20early%20seller.%0A%0ABusiness%20name%3A%0ACity%2FState%3A%0AProduct%20category%3A%0APhone%20number%3A%0A" style={{display:"inline-block",marginTop:10,padding:"14px 18px",borderRadius:9,background:"#123d32",color:"white",fontWeight:700,textDecoration:"none"}}>Email us to register interest ↗</a>
          <p style={{fontSize:12,color:"#8a958c",marginTop:24}}>Please do not email passwords, bank details or identity documents.</p>
          <a href="/" style={{display:"inline-block",marginTop:12,color:"#1d5b48"}}>← Back to marketplace</a>
        </section>
      </div>
    </main>
  );
}
