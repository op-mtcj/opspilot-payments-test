import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const pk = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "(set NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)";

  async function handleBuy() {
    try {
      setLoading(true);
      const res = await fetch("/api/checkout", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Checkout error");
        console.error(data);
        setLoading(false);
      }
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  }

  return (
    <main style={{display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",flexDirection:"column",gap:"1rem",background:"#0b0f14",color:"#e6eef8",fontFamily:"system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica, Arial"}}>
      <h1 style={{fontSize:"2rem"}}>Ops Pilot – Payments Test</h1>
      <p style={{opacity:.9}}>Publishable key detected: <code>{pk.slice(0,8)}…</code></p>
      <button onClick={handleBuy} disabled={loading} style={{padding:"0.8rem 1.2rem",borderRadius:"12px",border:"1px solid #2e3a46",background:"#121a22",color:"#e6eef8",cursor:"pointer"}}>
        {loading ? "Opening checkout…" : "Upgrade – $9/mo"}
      </button>
      <p style={{opacity:.7, fontSize:".9rem"}}>After paying with test card <code>4242 4242 4242 4242</code>, you’ll land on Success, and a webhook will fire.</p>
    </main>
  );
}
