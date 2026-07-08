import Link from "next/link";


export default function Home() {
  return (
    <main style={{ minHeight: "100vh", padding: 24 }}>
      <section style={{ width: "100%", maxWidth: 620, border: "3px solid #111", background: "#fff8b8", padding: 20 }}>
        <h1 style={{ margin: "0 0 12px", fontSize: 34 }}>CRUD de Produtos</h1>
        <p style={{ margin: "0 0 24px", color: "#111", lineHeight: 1.5, fontSize: 20 }}>
          Gerencie seus produtos pela listagem principal.
        </p>
        <Link
          href="/produtos"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "12px 18px",
            borderRadius: 4,
            border: "2px solid #111",
            background: "#ffcf33",
            color: "#111",
            textDecoration: "none",
          }}
        >
          Acessar produtos
        </Link>
      </section>
    </main>
  );
}
//