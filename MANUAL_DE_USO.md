# Manual de Edição da Landing Page - ProfMaria Atividades

Este documento fornece instruções detalhadas sobre como editar, modificar e configurar a landing page. O projeto foi desenvolvido utilizando React, Tailwind CSS e TypeScript.

## 📂 Estrutura do Projeto

Os arquivos principais que você precisará editar estão localizados na pasta `client/src/components/landing/`. Cada seção da página corresponde a um arquivo específico:

*   **Hero.tsx**: Seção inicial (topo), contendo a logo, título principal, botão de ação e imagem do ebook.
*   **PainPoints.tsx**: Seção "O início do ano não precisa ser um caos".
*   **TargetAudience.tsx**: Seção "Para quem é?".
*   **TeacherMessage.tsx**: Seção com a mensagem da professora (fundo roxo).
*   **UsageGuide.tsx**: Seção "Como usar".
*   **Modules.tsx**: Seção "O que você vai encontrar" (Acordeão com os módulos).
*   **Tools.tsx**: Seção "Ferramentas Práticas".
*   **SocialProof.tsx**: Seção de depoimentos ("Quem já usou, aprovou").
*   **Author.tsx**: Seção "Sobre a Autora".
*   **Footer.tsx**: Rodapé da página.

As imagens estão localizadas na pasta `attached_assets` e são importadas utilizando o alias `@assets`.

---

## 🛠️ Como Executar o Projeto

Para visualizar suas alterações em tempo real, você precisa rodar o servidor de desenvolvimento.

1.  Abra o terminal na pasta do projeto.
2.  Execute o comando:
    ```bash
    npm run dev
    ```
3.  Acesse `http://localhost:5000` no seu navegador.

---

## ✏️ Edições Comuns

### 1. Alterar a Logo

A logo é definida no arquivo `client/src/components/landing/Hero.tsx`.

1.  Abra o arquivo `Hero.tsx`.
2.  Localize a importação no topo:
    ```typescript
    import logoUrl from "@assets/logo-professora_1766506123309.png";
    ```
3.  Para trocar a imagem, coloque o novo arquivo na pasta `attached_assets`.
4.  Altere o nome do arquivo na importação.

### 2. Alterar a Imagem da Autora

A imagem da autora está em `client/src/components/landing/Author.tsx`.

1.  Abra o arquivo `Author.tsx`.
2.  Localize a importação:
    ```typescript
    import authorUrl from "@assets/professora-maria.png";
    ```
3.  Substitua o arquivo na pasta `attached_assets` ou altere o nome na importação.

### 3. Alterar Links (Instagram, Botões de Compra)

*   **Instagram**: No arquivo `Author.tsx`, procure pela tag `<a>` que contém o link do Instagram:
    ```tsx
    <a 
      href="https://www.instagram.com/profmariaativividades/" 
      target="_blank" 
      ...
    >
    ```
    Altere o valor de `href` para o novo link.

*   **Botões de Compra**: Os botões estão presentes em `Hero.tsx` e `Footer.tsx`. Procure pela tag `<button>` e adicione ou altere a lógica de clique (atualmente são apenas visuais, você pode envolver o botão em uma tag `<a>` para criar um link externo).

    Exemplo para transformar botão em link:
    ```tsx
    <a href="SEU_LINK_DE_CHECKOUT_AQUI" target="_blank">
      <button className="...">
        👉 Garanta agora o seu ebook
      </button>
    </a>
    ```

### 4. Editar Textos

Para alterar qualquer texto, basta abrir o arquivo do componente correspondente (ex: `Hero.tsx` para o título principal) e editar o texto que está entre as tags HTML.

Exemplo em `Hero.tsx`:
```tsx
<h1>
  Planejar o início do ano <span>não precisa ser pesado</span>
</h1>
```

### 5. Alterar Cores

As cores principais estão configuradas no Tailwind, mas muitas são aplicadas diretamente como classes utilitárias (ex: `bg-brand-purple`, `text-brand-yellow`).

Se quiser alterar uma cor específica em um elemento:
1.  Encontre o elemento no código.
2.  Troque a classe de cor. Exemplo: de `text-brand-purple` para `text-blue-600`.

### 6. Alterar o Favicon

O ícone da aba do navegador é o arquivo `client/public/favicon.svg`. Para alterá-lo, substitua este arquivo por outro arquivo SVG com o mesmo nome, ou altere o link no arquivo `client/index.html`.

---

## 🚀 Como Gerar a Versão Final (Build)

Quando terminar as edições e quiser colocar o site no ar:

1.  No terminal, execute:
    ```bash
    npm run build
    ```
2.  Isso criará uma pasta `dist` com os arquivos otimizados para produção.

---

## 📞 Suporte do Desenvolvedor

Este projeto foi desenvolvido por **AndreSD**.
Para dúvidas ou suporte, entre em contato via WhatsApp clicando no link do rodapé da página.
