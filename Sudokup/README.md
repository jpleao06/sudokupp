# SUDOKUP — Sistema Oficial do Campeonato (4ª Edição)

Aplicação web completa para gerenciamento e acompanhamento público do **SUDOKUP**, campeonato amador de futsal realizado em Brasília/DF.

---

## 🚀 Tecnologias (Stack)

* **Framework**: Next.js (App Router) + TypeScript
* **Estilização**: Tailwind CSS com Design Tokens Esportivos Oficiais
* **Ícones**: Lucide Icons
* **Banco de Dados & ORM**: Prisma ORM com SQLite (Dev local/Testes) e PostgreSQL (Supabase Produção)
* **Autenticação**: HTTP-Only Cookies / Supabase Auth
* **Storage**: Supabase Storage / Vercel Storage
* **Validação**: Zod & React Hook Form
* **Testes**: Vitest (Motor Esportivo Unitário) e Playwright (E2E)

---

## 🛠️ Requisitos Prévia

* Node.js v18.0.0 ou superior (Recomendado v20+)
* npm v9.0.0 ou superior

---

## 📦 Instalação e Setup Local

1. Clone ou navegue até o diretório do projeto:
```bash
cd Sudokup
```

2. Instale as dependências:
```bash
npm install
```

3. Configure o arquivo de variáveis de ambiente `.env`:
```bash
cp .env.example .env
```

Conteúdo padrão de desenvolvimento `.env`:
```env
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_SUPABASE_URL="https://seu-projeto.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="sua-chave-anon-aqui"
ADMIN_EMAIL="admin@sudokup.com.br"
ADMIN_PASSWORD="admin_sudokup_segura_123!"
```

4. Aplique o banco de dados e execute o seed da 4ª Edição:
```bash
npx prisma db push
npx tsx prisma/seed.ts
```

5. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```
Acesse [http://localhost:3000](http://localhost:3000) no seu navegador!

---

## 🧪 Testes

### Testes Unitários do Motor Esportivo (Vitest)
Executa 14 testes cobrindo 100% das regras esportivas de pontuação (3-2-1-0), pênaltis obrigatórios, fase reduzida, desempate em 5 critérios, suspensões automáticas por cartão vermelho e chaveamento do mata-mata:
```bash
npm test
```

### Build de Produção
```bash
npm run build
```

---

## 🔐 Acesso ao Painel Administrativo

* **URL**: `/admin/login`
* **E-mail**: `admin@sudokup.com.br`
* **Senha**: `admin_sudokup_segura_123!` (pode ser alterada no `.env`)

---

## 📖 Manual de Operação e Funcionalidades

### 1. Cadastrar Equipes
* Acesse `/admin/equipes`.
* Preencha o Nome Completo, Nome Curto (usado nos placares), Selecione o Grupo (A, B, C ou D) e insira a URL do escudo.
* O sistema valida o limite de 4 equipes por grupo e 16 equipes no total.

### 2. Cadastrar Atletas (Limite Estrito de 12 por Equipe)
* Acesse `/admin/atletas`.
* Selecione a equipe e preencha o Nome e o Número da Camisa.
* O sistema impede atômica e transacionalmente a inserção do 13º atleta com a mensagem: `"Esta equipe já possui o limite de 12 atletas inscritos."`.

### 3. Cadastrar ou Importar Jogos
* Acesse `/admin/partidas`.
* É possível colar um bloco CSV no formato:
  `2026-09-01, 19:00, GRUPOS, A, Falcões, Titãs, Ginásio Principal`
* O sistema valida os nomes das equipes e importa todas as partidas agendadas.

### 4. Lançar Resultado no Ginásio (Mobile-First)
* No celular, o administrador acessa `/admin` e clica em **"LANÇAR RESULTADO NA SÚMULA"** no jogo ativo.
* **Placar**: Altere os placares nos botões `+` e `-`.
* **Empate**: Se o placar terminar empatado (ex: 2 x 2), a seção de disputa de pênaltis se torna **obrigatoriamente exigida**. Não é possível encerrar partida empatada sem definir o vencedor dos pênaltis!
* **Gols**: Adicione gols indicando a equipe, o atleta e o minuto. Gols na disputa de pênaltis **não entram** no saldo nem na artilharia.
* **Cartões**: Registre cartões amarelos e vermelhos.
* **Encerrar**: Clique em `"ENCERRAR E SALVAR PARTIDA"`. 

### 5. Suspensões Automáticas por Cartão Vermelho
* Ao registrar um cartão vermelho, a `Sudokup Engine` automaticamente gera uma `Suspensao` vinculada à **próxima partida oficial disputada pela equipe**.
* O jogador expulso é marcado como suspenso na página pública de Disciplina (`/disciplina`).
* Ao encerrar a partida de cumprimento da punição, a suspensão é alterada para `CUMPRIDA`.
* Caso o resultado seja corrigido administrativamente e o cartão vermelho seja removido, a suspensão é **automaticamente recalculada e cancelada**.

### 6. Avanço Automático do Mata-Mata
* Assim que as 16 partidas da Fase de Grupos são encerradas, o sistema classifica os 2 melhores de cada grupo e gera automaticamente as **Quartas de Final** (QF1: 1ºA x 2ºB, QF2: 1ºC x 2ºD, QF3: 1ºB x 2ºA, QF4: 1ºD x 2ºC).
* Conforme as Quartas são encerradas, as **Semifinais na Opção A** (Vencedor QF1 x Vencedor QF2 | Vencedor QF3 x Vencedor QF4) são geradas automaticamente, seguidas pela **Grande Final**.

---

## 🌐 Deploy na Vercel & Supabase

1. Crie um projeto no **Supabase** e copie a Connection String do PostgreSQL.
2. No `prisma/schema.prisma`, substitua `provider = "sqlite"` por `provider = "postgresql"`.
3. Na Vercel, conecte o repositório GitHub e configure as Variáveis de Ambiente:
   * `DATABASE_URL`
   * `NEXT_PUBLIC_SUPABASE_URL`
   * `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   * `ADMIN_EMAIL`
   * `ADMIN_PASSWORD`
4. Execute `npx prisma db push` e `npx tsx prisma/seed.ts` apontando para o banco de produção.
