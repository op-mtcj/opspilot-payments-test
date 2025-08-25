export default function Success() {
  return (
    <main style={{display:"grid",placeItems:"center",minHeight:"100vh",background:"#0b0f14",color:"#e6eef8"}}>
      <div>
        <h1>Payment successful ✅</h1>
        <p>Webhook should mark your account Pro (we log it on the server in this test app).</p>
      </div>
    </main>
  );
}
