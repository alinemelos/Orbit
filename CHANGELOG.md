# Changelog

Todas as mudanças notáveis do projeto Orbit serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
e este projeto segue [Semantic Versioning](https://semver.org/pt-BR/).

## [1.0.0] - 2026-05-18

### Added
- 🚀 Interface inicial completa do Orbit
- 🎨 Design system com tema dark mode e glassmorphism
- 📊 Dashboard principal com overview de projetos
- 🎯 Sistema de criação e gerenciamento de tarefas
- 📋 Boards estilo Kanban para organização visual
- 🧭 Sidebar de navegação com acesso rápido
- 🔄 Integração básica com Zustand para gerenciamento de estado
- 💾 Service Worker para PWA (Progressive Web App)
- 📱 Responsividade para dispositivos móveis
- ⚡ Otimizações de performance (Vite + React)
- 🔐 Segurança com headers HTTP apropriados
- 📈 SEO otimizado com meta tags e schema.org
- 🎭 Animações e efeitos visuais suaves
- 📚 Documentação inicial do projeto
- 🧪 Estrutura de testes preparada

### Features
- Criação de projetos
- Organização de tarefas em boards
- Cards interativos com detalhes
- Filtro e busca de tarefas
- Temas customizáveis (em desenvolvimento)
- Atalhos de teclado (em desenvolvimento)

### Technical
- React 18+ com TypeScript
- Zustand para estado global
- CSS Modules para estilos modulares
- Vite como build tool
- ESLint + Prettier configurados
- Git hooks com Husky (em desenvolvimento)

## [0.9.0] - 2026-05-10

### Added
- Estrutura inicial do projeto
- Setup de ferramentas de desenvolvimento
- Componentes base do design system
- Configuração do TypeScript
- Estrutura de pastas e arquivos

## Roadmap Futuro

### [1.1.0] - Esperado para Junho 2026
- [ ] Drag and drop entre colunas
- [ ] Edição inline de tarefas
- [ ] Filtros avançados
- [ ] Views customizáveis
- [ ] Integração com calendário

### [1.2.0] - Esperado para Julho 2026
- [ ] Sistema de usuários e autenticação
- [ ] Colaboração em tempo real
- [ ] Comentários em tarefas
- [ ] Atribuição de responsáveis
- [ ] Priorização visual

### [1.3.0] - Esperado para Agosto 2026
- [ ] API REST completa
- [ ] Integração com ferramentas externas
- [ ] Webhooks
- [ ] Automações básicas
- [ ] Relatórios e analytics

### [2.0.0] - Esperado para Q4 2026
- [ ] Versão mobile app (React Native)
- [ ] Offline-first com sincronização
- [ ] Multiplayer em tempo real
- [ ] IA para sugestões de tarefas
- [ ] Extensões de terceiros
- [ ] Sistema de modelos (templates)

## Convenções de Commits

Seguimos [Conventional Commits](https://www.conventionalcommits.org/pt-br/):

- `feat:` Uma nova feature
- `fix:` Correção de bug
- `docs:` Mudanças na documentação
- `style:` Formatação, falta de ponto-e-vírgula, etc
- `refactor:` Refatoração de código sem mudança de funcionalidade
- `perf:` Melhorias de performance
- `test:` Adição ou atualização de testes
- `chore:` Atualizações de dependências, configuração, etc

Exemplo: `feat: adicionar busca de tarefas`

## Versioning

Seguimos Semantic Versioning: MAJOR.MINOR.PATCH

- **MAJOR:** Mudanças incompatíveis na API
- **MINOR:** Novas funcionalidades compatíveis
- **PATCH:** Correções de bugs

## Contribuindo

1. Faça um Fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feat/MinhaFeature`)
3. Commit suas mudanças (`git commit -am 'feat: adicionar MinhaFeature'`)
4. Push para a branch (`git push origin feat/MinhaFeature`)
5. Abra um Pull Request

Consulte [CONTRIBUTING.md](./CONTRIBUTING.md) para mais detalhes.

## Licença

Distribuído sob a licença MIT. Veja [LICENSE](./LICENSE) para mais informações.

## Contato

- Email: hello@orbit.app
- Twitter: [@OrbitApp](https://twitter.com/OrbitApp)
- GitHub: [orbit-app](https://github.com/yourusername/orbit)

---

**Última atualização:** 2026-05-18

Para sugestões, bugs ou features, abra uma [issue no GitHub](https://github.com/yourusername/orbit/issues).