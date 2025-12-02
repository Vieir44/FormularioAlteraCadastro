"use client";

import { useState } from "react";

export default function AlterarCadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");

  function handleSalvar() {
    console.log({
      nome,
      email,
      cpf,
      telefone,
      senha,
    });
  }

  function handleExcluir() {
    setNome("");
    setEmail("");
    setCpf("");
    setTelefone("");
    setSenha("");
  }

  return (
    <div className="w-full min-h-screen flex flex-col items-center bg-white p-4">

      {/* BARRA SUPERIOR */}
      <div className="w-full max-w-md bg-[#fff8dd] p-3 rounded-lg shadow mb-4">
        <h2 className="text-center font-semibold text-lg">Olá, Gomes</h2>
      </div>

      {/* CONTEÚDO PRINCIPAL */}
      <div className="w-full max-w-md bg-[#fff8dd] p-4 rounded-lg shadow">

        {/* TÍTULO */}
        <h3 className="text-center font-semibold text-lg mb-4">Alterar Cadastro</h3>

        <div className="flex flex-col gap-3">

          {/* NOME */}
          <input
            className="p-3 border rounded bg-white hover:bg-gray-100 focus:bg-white transition-colors w-full"
            placeholder="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          {/* EMAIL */}
          <input
            className="p-3 border rounded bg-white hover:bg-gray-100 focus:bg-white transition-colors w-full"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* CPF + TELEFONE */}
          <div className="grid grid-cols-2 gap-3">
            <input
              className="p-3 border rounded bg-white hover:bg-gray-100 focus:bg-white transition-colors"
              placeholder="CPF"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
            />

            <input
              className="p-3 border rounded bg-white hover:bg-gray-100 focus:bg-white transition-colors"
              placeholder="Telefone"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
            />
          </div>

          {/* SENHA */}
          <input
            className="p-3 border rounded bg-white hover:bg-gray-100 focus:bg-white transition-colors w-full"
            placeholder="Senha"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />

          {/* BOTÕES */}
          <div className="flex justify-center gap-4 mt-4">
            <button
              className="bg-green-700 hover:bg-green-600 transition-colors text-white px-6 py-2 rounded"
              onClick={handleSalvar}
            >
              Salvar
            </button>

            <button
              className="bg-red-700 hover:bg-red-600 transition-colors text-white px-6 py-2 rounded"
              onClick={handleExcluir}
            >
              Excluir
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
