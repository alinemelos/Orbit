# Orbit

<div align="center">

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![CSS Modules](https://img.shields.io/badge/CSS%20Modules-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-7B3FF2?style=for-the-badge&logo=zustand&logoColor=white)

Um dashboard de produtividade moderno e responsivo inspirado em Trello, Notion e Linear. Organize seus projetos, tarefas e workflows com uma interface futurista com tema espacial.

[🚀 Ver Demo](#demo) • [📖 Documentação](#instalação) • [🛠️ Tecnologias](#tecnologias-utilizadas) • [📝 Licença](#licença)

</div>

---

## 🎯 Sobre o Projeto

**Orbit** é uma aplicação React que simula um ambiente de trabalho digital completo com foco em organização, clareza e experiência do usuário. O projeto foi desenvolvido com objetivo de demonstrar domínio em desenvolvimento front-end moderno, boas práticas de componentização, gerenciamento de estado global e construção de um produto com cara de SaaS real.

Com uma interface intuitiva, responsiva e visualmente atraente, você pode criar projetos, organizar tarefas em boards estilo Kanban, acompanhar progresso e gerenciar fluxos de trabalho de forma eficiente e envolvente.

---

## ✨ Funcionalidades

- 🎯 **Criação de Projetos** - Crie novos projetos e organize-os em um workspace centralizado
- 📊 **Boards Kanban** - Organize tarefas em colunas (To Do, In Progress, Done) com suporte visual
- 📝 **Gestão de Tarefas** - Crie, edite e delete tarefas com detalhes completos
- 🗂️ **Cards Interativos** - Visualize informações detalhadas de cada tarefa (título, descrição, data, prioridade)
- 🔍 **Busca e Filtros** - Encontre tarefas rapidamente com busca por nome ou filtros por status
- 📈 **Dashboard** - Visão geral de todos os projetos com estatísticas e progresso
- 🧭 **Navegação Fluida** - Sidebar intuitiva para acesso rápido aos espaços de trabalho
- 🎨 **Tema Dark Mode** - Interface escura com efeitos glassmorphism e glow/neon
- 📱 **Layout Responsivo** - Funciona perfeitamente em desktop, tablet e mobile
- ⚡ **Performance Otimizada** - Carregamento rápido com Vite e React
- 🌙 **Glassmorphism Suave** - Design moderno com efeitos visuais sofisticados
- ✨ **Transições Suaves** - Animações elegantes entre interações

---

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 18** - Biblioteca para construção de interfaces com componentes reutilizáveis e hooks
- **Vite** - Build tool ultrarrápido para desenvolvimento moderno
- **TypeScript** - Tipagem estática para maior segurança e autocompletar
- **Zustand** - Gerenciamento de estado global leve e eficiente
- **CSS Modules** - Estilos isolados e sem conflitos de nomenclatura

### Desenvolvimento
- **JavaScript ES6+** - Sintaxe moderna com arrow functions, destructuring, async/await
- **npm/pnpm** - Gerenciador de dependências
- **Git** - Controle de versão

### Ferramentas
- **Vercel** - Deploy em produção
- **GitHub Pages** - Documentação e showcase
- **PWA** - Suporte para Progressive Web App (offline-first)

---

## 📁 Estrutura de Pastas

```
src/
├── components/
│   ├── Dashboard/             # Componente principal do dashboard
│   │   ├── Dashboard.tsx
│   │   └── dashboard.module.css
│   ├── Sidebar/               # Navegação lateral
│   │   ├── Sidebar.tsx
│   │   └── sidebar.module.css
│   ├── Board/                 # Board Kanban
│   │   ├── Board.tsx
│   │   └── board.module.css
│   ├── TaskCard/              # Card individual de tarefa
│   │   ├── TaskCard.tsx
│   │   └── taskCard.module.css
│   ├── Modal/                 # Modal para criação/edição
│   │   ├── Modal.tsx
│   │   └── modal.module.css
│   └── Button/                # Componente Button reutilizável
│       ├── Button.tsx
│       └── button.module.css
│
├── pages/
│   ├── HomePage.tsx           # Página inicial
│   ├── DashboardPage.tsx      # Página do dashboard
│   ├── ProjectsPage.tsx       # Página de projetos
│   ├── NotFoundPage.tsx       # Página 404
│
├── store/
│   ├── taskStore.ts           # Store Zustand de tarefas
│   ├── projectStore.ts        # Store Zustand de projetos
│   └── uiStore.ts             # Store Zustand de UI (temas, estados)
│
├── routes/
│   └── routes.tsx             # Configuração de rotas
│
├── types/
│   ├── project.ts             # Tipos de projeto
│   ├── task.ts                # Tipos de tarefa
│   └── ui.ts                  # Tipos de UI
│
├── hooks/
│   ├── useTasks.ts            # Hook customizado para tarefas
│   ├── useProjects.ts         # Hook customizado para projetos
│   └── useLocalStorage.ts     # Hook para persistência local
│
├── layouts/
│   └── MainLayout.tsx         # Layout principal da aplicação
│
├── styles/
│   ├── global.css             # Estilos globais
│   ├── variables.css          # Variáveis CSS (cores, fonts, etc)
│   └── animations.css         # Animações globais
│
├── assets/
│   ├── icons/                 # Ícones SVG
│   ├── images/                # Imagens estáticas
│   └── fonts/                 # Fontes customizadas
│
├── utils/
│   ├── formatters.ts          # Funções de formatação
│   └── validators.ts          # Funções de validação
│
├── App.tsx                    # Componente raiz
└── main.tsx                   # Entry point da aplicação
```

### 📂 Propósito de Cada Pasta

| Pasta | Descrição |
|-------|-----------|
| **components/** | Componentes reutilizáveis (Dashboard, Board, Cards, etc) |
| **pages/** | Componentes que representam páginas completas da aplicação |
| **store/** | Gerenciamento de estado global com Zustand |
| **routes/** | Configuração do React Router e navegação |
| **types/** | Definições de tipos TypeScript |
| **hooks/** | React Hooks customizados para lógica reutilizável |
| **layouts/** | Layouts que envolvem múltiplas páginas |
| **styles/** | Estilos globais, variáveis CSS e animações |
| **assets/** | Recursos estáticos (ícones, imagens, fonts) |
| **utils/** | Funções utilitárias compartilhadas |

---

## 🚀 Instalação

### Pré-requisitos
- Node.js 18+ instalado
- npm ou pnpm
- Git
- Editor de código (VS Code recomendado)

### Passo a Passo

#### 1️⃣ Clone o repositório
```bash
git clone https://github.com/seu-usuario/orbit.git
cd orbit
```

#### 2️⃣ Instale as dependências
```bash
npm install
# ou
pnpm install
```

#### 3️⃣ Inicie o servidor de desenvolvimento
```bash
npm run dev
# ou
pnpm dev
```

A aplicação abrirá automaticamente em `http://localhost:5173`

#### 4️⃣ Build para produção
```bash
npm run build
# ou
pnpm build
```

O build será gerado na pasta `dist/`

#### 5️⃣ Preview da build
```bash
npm run preview
# ou
pnpm preview
```

---

## 🎓 Objetivos de Aprendizado

Este projeto foi desenvolvido com foco nos seguintes objetivos:

### ✅ Arquitetura Front-End Moderna
- Estrutura escalável e modular
- Separação clara de responsabilidades
- Componentes reutilizáveis e compostos
- Boas práticas de organização de código

### ✅ Gerenciamento de Estado Global
- **Zustand** - State management leve e eficiente
- Ações e reducers
- Persistência de dados com localStorage
- Compartilhamento de estado entre componentes

### ✅ React Hooks
- **useState** - Gerenciar estado local dos componentes
- **useEffect** - Efeitos colaterais e ciclo de vida
- **useContext** - Compartilhar dados entre componentes
- **useCallback** - Memoização de funções
- **useMemo** - Memoização de valores
- **Hooks customizados** - Criar lógica reutilizável

### ✅ TypeScript
- Tipagem estática para maior segurança
- Interfaces e tipos customizados
- Genéricos para máxima flexibilidade
- Melhor autocompletar em desenvolvimento

### ✅ Design de Interface
- Design system consistente
- Componentização visual
- Responsividade mobile-first
- Acessibilidade básica (WCAG)

### ✅ UX/UI Moderna
- Design responsivo e intuitivo
- Estados de carregamento e vazio
- Mensagens de erro clara
- Transições e animações suaves
- Feedback visual para interações

### ✅ Boas Práticas
- Nomenclatura consistente
- Código limpo e legível
- Performance otimizada
- Tratamento de erros robusto
- Documentação clara

---

## 💾 Persistência de Dados

Orbit utiliza **localStorage** para persistir dados localmente no navegador:

```javascript
// store/taskStore.ts
const useTaskStore = create(
  persist(
    (set) => ({
      tasks: [],
      addTask: (task) => set((state) => ({
        tasks: [...state.tasks, task]
      }))
    }),
    {
      name: 'orbit-tasks',
      storage: localStorage
    }
  )
);
```

**Dados persistidos:**
- Projetos criados
- Tarefas e seu status
- Preferências de UI
- Temas e configurações

---

## 🎨 Tema Visual

### Paleta de Cores
```css
--primary: #6366f1       /* Roxo principal */
--secondary: #818cf8     /* Roxo secundário */
--accent: #a5b4fc       /* Roxo accent */
--dark-bg: #0a0e27      /* Background escuro */
--dark-card: #1a1f3a    /* Card escuro */
--text-primary: #e0e0e0 /* Texto principal */
--text-secondary: #a0a0a0 /* Texto secundário */
--border: #2d3748       /* Borda */
--success: #10b981      /* Sucesso */
--warning: #f59e0b      /* Aviso */
--danger: #ef4444       /* Erro */
```

### Tipografia
- **Font**: Inter (Google Fonts)
- **Heading 1**: 32px, bold
- **Heading 2**: 24px, semibold
- **Body**: 16px, regular
- **Small**: 14px, regular

### Componentes Visuais
- **Glassmorphism**: Efeito de vidro fosco com backdrop blur
- **Glow Effects**: Efeitos de brilho sutis em elementos
- **Shadows**: Sombras para profundidade
- **Rounded Corners**: 8px-12px para modernidade

---

## 🚀 Deploy

### Vercel (Recomendado)

**Passo 1:** Faça push do seu repositório para GitHub

**Passo 2:** Acesse [vercel.com](https://vercel.com)

**Passo 3:** Clique em "New Project" e selecione seu repositório

**Passo 4:** Vercel detectará automaticamente que é um projeto Vite + React

**Passo 5:** Clique em "Deploy"

```bash
# Alternativo: Deploy via CLI
npm install -g vercel
vercel
```

### Netlify

**Passo 1:** Build o projeto
```bash
npm run build
```

**Passo 2:** Acesse [netlify.com](https://netlify.com)

**Passo 3:** Drag & drop da pasta `dist` ou conecte seu GitHub

**Passo 4:** Configure as seguintes variáveis:

```env
VITE_APP_ENV=production
```

```bash
# Alternativo: Deploy via CLI
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=dist
```

---

## 📸 Screenshots

### Dashboard Principal
Visão geral de todos os projetos com estatísticas e progresso visual.

### Board Kanban
Organização de tarefas em colunas com design intuitivo.

### Detalhes de Tarefa
Modal com informações completas e opções de edição.

---

## 🎯 Melhorias Futuras

- [ ] 🌓 **Tema Dark/Light Toggle** - Switch entre temas com preferência salva
- [ ] 👥 **Colaboração** - Compartilhar projetos e tarefas com outros usuários
- [ ] 📅 **Integração com Calendário** - Visualizar tarefas em calendário
- [ ] 🔔 **Notificações** - Alertas para prazos e atualizações
- [ ] 📊 **Gráficos Analytics** - Visualização de progresso e produtividade
- [ ] 🏷️ **Labels e Tags** - Organizar tarefas com categorias
- [ ] 📎 **Anexos** - Adicionar arquivos às tarefas
- [ ] 💬 **Comentários** - Discussão diretamente nas tarefas
- [ ] 🔄 **Integração com APIs** - Sincronizar com Google Calendar, Slack, etc
- [ ] 🎨 **Customização de Temas** - Criar temas personalizados
- [ ] ♾️ **Infinite Scroll** - Carregamento automático de mais tarefas
- [ ] 🧪 **Testes Automatizados** - Jest + React Testing Library
- [ ] 📱 **Aplicativo Mobile** - React Native ou Flutter
- [ ] 🐳 **Docker** - Containerização da aplicação
- [ ] 🌐 **Internacionalização** - Suporte para múltiplos idiomas
- [ ] 🔐 **Backend** - API Node.js para dados na nuvem
- [ ] 🎤 **Voice Commands** - Criar tarefas por voz
- [ ] 🤖 **IA Integrada** - Sugestões inteligentes de tarefas

---

## 💡 Dicas para Desenvolvimento

### Debug do State
Use o Zustand DevTools para monitorar mudanças no estado:

```javascript
import { devtools } from 'zustand/middleware';

const useStore = create(
  devtools((set) => ({
    // seu estado
  }), { name: 'TaskStore' })
);
```

### Performance
Use React DevTools Profiler para identificar renders desnecessários:

```bash
# Instale a extensão Chrome
# Chrome Web Store > React Developer Tools
```

### Logs
Adicione logs informativos para debugging:

```javascript
console.log('Adicionando tarefa:', task);
console.time('Renderização');
// ... código
console.timeEnd('Renderização');
```

### ESLint
Execute linter antes de commitar:

```bash
npm run lint
```

---

## 🧪 Testes (Futuro)

Estrutura preparada para testes com Jest e React Testing Library:

```bash
npm run test
npm run test:coverage
```

Exemplo de teste:

```typescript
// components/Button.test.tsx
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

describe('Button Component', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });
});
```

---

## 📚 Referências

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev/guide/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [CSS Modules](https://github.com/css-modules/css-modules)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Web.dev Performance](https://web.dev/performance/)

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Siga os passos abaixo:

1. Faça um Fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/NovaFeature`)
3. Commit suas mudanças seguindo [Conventional Commits](https://www.conventionalcommits.org/pt-br/)
   - `feat: adiciona nova funcionalidade`
   - `fix: corrige bug`
   - `docs: atualiza documentação`
4. Push para a branch (`git push origin feature/NovaFeature`)
5. Abra um Pull Request com descrição clara

### Conventions
- Use nomes descritivos para branches
- Escreva mensagens de commit claras
- Adicione testes para novas features
- Atualize documentação se necessário

---

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

## 👨‍💻 Autor

**Seu Nome**

Desenvolvedor Full Stack em formação, apaixonado por React, TypeScript e design de produtos SaaS.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/seu-perfil)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/seu-usuario)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:seu.email@exemplo.com)

---

## 🙏 Agradecimentos

- Inspiração em ferramentas como Trello, Notion e Linear
- Comunidade React e Zustand
- Todos que contribuem com feedback e melhorias

---

<div align="center">

### 🌟 Se este projeto foi útil, considere deixar uma estrela! ⭐

Desenvolvido com ❤️ com foco em excelência front-end

**[⬆ Voltar ao topo](#orbit)**

</div>