export default function Home() {
  return (
    <main className="flex min-h-screen flex-1 flex-col items-center justify-center gap-4 bg-gray-50 px-6 py-24 text-center">
      <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
        Projeto-modelo da oficina
      </span>

      <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
        CRM de Clientes — Projeto-modelo da oficina
      </h1>

      <p className="max-w-xl text-base text-gray-600 sm:text-lg">
        Este projeto já vem com Next.js, Tailwind CSS e a conexão com o
        Supabase prontos. Durante a aula, a turma vai transformar a planilha
        de clientes em um aplicativo web de verdade, construindo a lista, a
        busca, o cadastro e a edição de clientes aqui.
      </p>

      <div className="mt-6 w-full max-w-xl rounded-lg border border-dashed border-gray-300 bg-white p-8 text-left text-gray-500">
        {/*
          AQUI a turma vai construir a lista e o formulário de clientes.

          Sugestão de passos:
          1. Buscar os clientes no Supabase usando o cliente de `lib/supabase.ts`
             (tabela "clientes", criada em `supabase/schema.sql`).
          2. Renderizar a lista de clientes nesta página (ou em uma nova rota,
             ex.: app/clientes/page.tsx).
          3. Criar um formulário para cadastrar novos clientes (nome, telefone,
             email, cidade, status, observações).
          4. Adicionar busca/filtro pela lista.
          5. Permitir editar e excluir um cliente existente.
        */}
        <p className="font-mono text-sm">
          {"// AQUI a turma vai construir a lista e o formulário de clientes"}
        </p>
      </div>
    </main>
  );
}
