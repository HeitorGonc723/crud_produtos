import { api } from "@/api/axiosInstance";
import { useRouter } from "next/router";
import { useState } from "react";

export default function NovoProduto() {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [quantidade, setQuantidade] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await api.post("/produtos", {
        nome,
        descricao,
        preco: Number(preco),
        quantidade: Number(quantidade),
      });

      router.push("/produtos");
    } catch {
      alert("Nao foi possivel cadastrar o produto.");
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14, width: "100%", maxWidth: 520, background: "#fff8b8", border: "3px solid #111", padding: 20 }}>
        <h1 style={{ margin: 0, fontSize: 34 }}>Novo produto</h1>

        <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Nome" style={{ padding: "12px 12px" }} />
        <textarea value={descricao} onChange={(e) => setDescricao(e.target.value)} placeholder="Descricao" style={{ padding: "12px 12px", minHeight: 100 }} />
        <input type="number" step="0.01" value={preco} onChange={(e) => setPreco(e.target.value)} placeholder="Preco" style={{ padding: "12px 12px" }} />
        <input type="number" value={quantidade} onChange={(e) => setQuantidade(e.target.value)} placeholder="Quantidade" style={{ padding: "12px 12px" }} />

        <button type="submit" style={{ padding: "12px 16px", borderRadius: 4, border: "2px solid #111", background: "#ffcf33", color: "#111", cursor: "pointer" }}>Salvar</button>
      </form>
    </div>
  );
}
