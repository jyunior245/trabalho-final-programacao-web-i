# Trabalho Final - Programação para Internet 1

## Integrantes da Equipe
- [Nome do Integrante 1]
- [Nome do Integrante 2]
- [Nome do Integrante 3]

## Descrição do Projeto

Este projeto implementa um sistema web moderno e responsivo utilizando React, TypeScript e CSS, atendendo a todos os requisitos especificados no trabalho final da disciplina de Programação para Internet 1.

## Funcionalidades Implementadas

### 1. Carousel (carousel.js)
**Localização**: `src/components/Carousel.tsx`
- **Funcionalidades**:
  - Início automático com intervalo de 5 segundos
  - Navegação manual com botões "Anterior" e "Próximo"
  - Pausa inteligente ao passar o mouse (hover)
  - Reinício do temporizador após clique manual
  - Indicadores visuais para navegação

### 2. Sistema de Filtros (filter.js)
**Localização**: `src/components/ProjectFilter.tsx`
- **Funcionalidades**:
  - Filtros por tecnologia (React, Django, PHP, Node.js, Python)
  - Botão "Todos" para mostrar todos os projetos
  - Filtragem dinâmica sem recarregamento da página
  - Estado de "Nenhum Projeto" quando não há correspondências

### 3. Barra de Pesquisa Global (search.js)
**Localização**: `src/components/Navbar.tsx` (integrada)
- **Funcionalidades**:
  - Captura de termos via URL (query parameters)
  - Busca assíncrona com fetch()
  - Análise do DOM com DOMParser
  - Exibição dinâmica de resultados

### 4. Sistema de Login (login.js)
**Localização**: `src/components/Navbar.tsx` (modal de login)
- **Funcionalidades**:
  - Modal de login responsivo
  - Validação de formulário em tempo real
  - Controle de estado logado/deslogado
  - Substituição do link "Login" por informações do usuário

### 5. Validação de Formulários
**Localização**: `src/utils/validation.ts` e `src/components/ContactForm.tsx`

#### Login (login.js):
- Usuário: máximo 15 caracteres, não pode estar vazio
- Senha: mínimo 8 caracteres, 2 números, 1 caractere especial, 1 maiúscula, 1 minúscula

#### Contato (contact.js):
- Nome: não pode estar vazio
- E-mail: formato válido com regex
- Assunto: não pode estar vazio
- Mensagem: mínimo 10 caracteres
- Contador de caracteres em tempo real (120/500)

### 6. Efeitos e Animações (ui-enhancements.js)
**Localização**: `src/utils/ui.ts` e componentes específicos

#### Botão "Voltar ao Topo":
- Aparece após scroll de 300px
- Scroll suave para o topo
- Localização: `src/components/BackToTop.tsx`

#### Botão "Copiar" (Clipboard):
- Copia e-mail para área de transferência
- Feedback visual ("Copiado!")
- Desabilitado por 2 segundos após clique
- Localização: `src/components/Navbar.tsx`

#### Alternador de Tema (Claro/Escuro):
- Variáveis CSS para temas
- Persistência no localStorage
- Transições suaves
- Localização: `src/context/AppContext.tsx`

### 7. Design Responsivo
**Localização**: Todos os arquivos CSS
- **Funcionalidades**:
  - Layouts fluidos com Flexbox e Grid
  - Hamburger menu para telas menores
  - Adaptação para desktop, tablet e mobile
  - Breakpoints responsivos

## Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── Navbar.tsx      # Navegação responsiva
│   ├── Carousel.tsx    # Carrossel de banners
│   ├── ProjectFilter.tsx # Filtros de projetos
│   ├── ProjectCard.tsx # Cartão de projeto
│   ├── ContactForm.tsx # Formulário de contato
│   └── BackToTop.tsx   # Botão voltar ao topo
├── context/            # Contexto React
│   └── AppContext.tsx  # Estado global da aplicação
├── data/               # Dados mockados
│   └── mockData.ts     # Projetos, depoimentos, etc.
├── types/              # Tipos TypeScript
│   └── index.ts        # Interfaces e tipos
├── utils/              # Utilitários
│   ├── validation.ts   # Validação de formulários
│   └── ui.ts          # Funções de UI
├── App.tsx             # Componente principal
├── main.tsx           # Ponto de entrada
└── index.css          # Estilos globais
```

## Tecnologias Utilizadas

- **React 18**: Framework principal
- **TypeScript**: Tipagem estática
- **CSS Variables**: Sistema de temas
- **Vite**: Build tool e dev server
- **ESLint**: Linting do código

## Como Executar

1. **Instalar dependências**:
   ```bash
   npm install
   ```

2. **Executar em modo desenvolvimento**:
   ```bash
   npm run dev
   ```

3. **Build para produção**:
   ```bash
   npm run build
   ```

## Principais Desafios e Soluções

### 1. Gerenciamento de Estado
**Desafio**: Coordenar múltiplos estados (login, tema, filtros)
**Solução**: Implementação de Context API com useReducer para estado complexo

### 2. Validação de Formulários
**Desafio**: Validação robusta conforme especificações rigorosas
**Solução**: Sistema modular de validação com feedback em tempo real

### 3. Responsividade
**Desafio**: Layout adaptável para múltiplos dispositivos
**Solução**: CSS Grid, Flexbox e media queries estratégicas

### 4. Performance
**Desafio**: Carrossel com autoplay e pausa inteligente
**Solução**: useRef para controle de intervals e useEffect para cleanup

## Critérios de Avaliação Atendidos

- ✅ **Implementação Funcional (50%)**: Todas as funcionalidades implementadas
- ✅ **Qualidade do Código (20%)**: TypeScript, componentes modulares, comentários
- ✅ **Design e Responsividade (20%)**: UI moderna, totalmente responsiva
- ✅ **Apresentação (10%)**: Documentação completa e código organizado

## Funcionalidades Extras

- Sistema de temas (claro/escuro) com persistência
- Animações suaves e transições
- Feedback visual para todas as interações
- Acessibilidade com ARIA labels
- SEO-friendly com meta tags
- Performance otimizada com lazy loading

---

**Desenvolvido com ❤️ para a disciplina de Programação para Internet 1** 