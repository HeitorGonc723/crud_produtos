import { api } from "@/api/axiosInstance";
import Link from "next/link";
import { useEffect, useState } from "react";

type Produto = {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  quantidade: number;
};

export default function Produtos() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [busca, setBusca] = useState("");

  const carregarProdutos = async (termo = "") => {
    try {
      const response = await api.get("/produtos", { params: { q: termo } });
      setProdutos(response.data.data || []);
    } catch {
      setProdutos([]);
    }
  };

  useEffect(() => {
    let ativo = true;

    api
      .get("/produtos")
      .then((response) => {
        if (ativo) {
          setProdutos(response.data.data || []);
        }
      })
      .catch(() => {
        if (ativo) {
          setProdutos([]);
        }
      });

    return () => {
      ativo = false;
    };
  }, []);

  const handleExcluir = async (id: number) => {
    if (!window.confirm("Deseja excluir este produto?")) return;

    try {
      await api.delete(`/produtos/${id}`);
      carregarProdutos(busca);
    } catch {
      alert("Nao foi possivel excluir o produto.");
    }
  };

  return (
    <div style={{ padding: 24, fontFamily: "Arial, sans-serif", maxWidth: 980 }}>
      <h1 style={{ marginBottom: 16, fontSize: 34 }}>Produtos</h1>

      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        <input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar por nome"
          style={{ padding: "12px 12px", flex: 1, minWidth: 220 }}
        />
        <button
          onClick={() => carregarProdutos(busca)}
          style={{ padding: "12px 16px", borderRadius: 4, border: "2px solid #111", background: "#ffcf33", color: "#111", cursor: "pointer" }}
        >
          Buscar
        </button>
        <Link href="/produtos/novo" style={{ padding: "12px 16px", borderRadius: 4, border: "2px solid #111", background: "#8ee66b", color: "#111", textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
          Cadastrar produto
        </Link>
      </div>

      <div style={{ overflowX: "auto", background: "#fff", border: "3px solid #111" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 18 }}>
          <thead>
            <tr style={{ background: "#d9f99d" }}>
              <th style={{ borderBottom: "2px solid #111", padding: 12, textAlign: "left" }}>Nome</th>
              <th style={{ borderBottom: "2px solid #111", padding: 12, textAlign: "left" }}>Preco</th>
              <th style={{ borderBottom: "2px solid #111", padding: 12, textAlign: "left" }}>Quantidade</th>
              <th style={{ borderBottom: "2px solid #111", padding: 12, textAlign: "left" }}>Acoes</th>
            </tr>
          </thead>
          <tbody>
            {produtos.map((produto) => (
              <tr key={produto.id}>
                <td style={{ borderBottom: "1px solid #999", padding: 12 }}>{produto.nome}</td>
                <td style={{ borderBottom: "1px solid #999", padding: 12 }}>R$ {produto.preco}</td>
                <td style={{ borderBottom: "1px solid #999", padding: 12 }}>{produto.quantidade}</td>
                <td style={{ borderBottom: "1px solid #999", padding: 12 }}>
                  <Link href={`/produtos/${produto.id}`} style={{ color: "#0645ad", marginRight: 12 }}>
                    Editar
                  </Link>
                  <button onClick={() => handleExcluir(produto.id)} style={{ border: "2px solid #111", background: "#ffb3b3", color: "#111", cursor: "pointer", padding: "6px 10px" }}>
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
