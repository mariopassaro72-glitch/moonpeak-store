export default function App() {
  const products = [
    { id: 1, name: "Luxury Hoodie", price: "€59" },
    { id: 2, name: "Urban Sneakers", price: "€89" },
    { id: 3, name: "Minimal Watch", price: "€129" },
  ];

  return (
    <div style={{fontFamily:"Arial",background:"#0a0a0a",color:"white",minHeight:"100vh"}}>
      <header style={{padding:"20px",borderBottom:"1px solid #222"}}>
        <h1>MoonPeak Store</h1>
        <p>Professional Online Shop</p>
      </header>

      <section style={{padding:"60px 20px"}}>
        <h2 style={{fontSize:"48px"}}>Luxury E-Commerce</h2>
        <p>Modern online store ready for Vercel deployment.</p>

        <div style={{display:"grid",gridTemplateColumns":"repeat(auto-fit,minmax(250px,1fr))",gap:"20px",marginTop:"40px"}}>
          {products.map((product) => (
            <div key={product.id} style={{background:"#111",padding:"20px",borderRadius:"20px"}}>
              <h3>{product.name}</h3>
              <p>{product.price}</p>
              <button style={{padding:"10px 20px",borderRadius:"10px",border:"none",cursor:"pointer"}}>
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </section>

      <section style={{background:"white",color:"black",padding:"60px 20px"}}>
        <h2>Payments</h2>
        <p>Compatible with Stripe, PayPal, Apple Pay and credit cards.</p>
      </section>

      <footer style={{padding:"20px",textAlign:"center"}}>
        © 2026 MoonPeak Store
      </footer>
    </div>
  );
}
