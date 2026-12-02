# Dra. Clara Mendes — Estética & Bem-Estar (React + TypeScript + Vite)

Landing page moderna e interativa desenvolvida para clínica de estética facial e corporal em início de carreira.

## Stack Tecnológica

- **React 18** + **TypeScript**
- **Vite 6** (build ultrarrápido e servidor de desenvolvimento)
- **Tailwind CSS 3** (estilização responsiva e design tokens personalizados)
- **Framer Motion** (animações suaves de entrada, transições de filtro e microinterações)
- **Lucide React** (ícones vetoriais modernos)

## Funcionalidades Interativas

- **Widget Flutuante de WhatsApp:** Mini-chat interativo no canto inferior direito com opções rápidas de agendamento e campo de mensagem personalizada que abre o WhatsApp com o texto pré-preenchido.
- **Tabela de Valores com Filtros Animados:** Filtragem dinâmica entre *Todos*, *Estética Facial*, *Corporal & Bem-Estar* e *Pacotes de Boas-Vindas*, com botão de agendamento rápido via WhatsApp ou sincronização automática com o formulário.
- **Formulário de Agendamento Inteligente:** Máscara automática de telefone brasileiro, estado compartilhado com a tabela de preços e redirecionamento direto para o WhatsApp com os dados preenchidos.

## Como rodar no VS Code

1. Extraia o arquivo ZIP e abra a pasta `clinica-clara-mendes-react` no **VS Code**.
2. Abra o terminal integrado (`Ctrl + '`) e instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Acesse o endereço exibido no terminal (geralmente `http://localhost:5173`).

## Como subir para o GitHub

```bash
git init
git add .
git commit -m "feat: landing page interativa em React + TypeScript + Tailwind + Framer Motion"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

> **Dica:** Para alterar o número de WhatsApp da clínica, basta editar a constante `WHATSAPP_NUMBER` em `src/data/clinicData.ts`.
