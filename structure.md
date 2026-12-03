src/
├── core/                         # Configurações globais, clientes HTTP (Axios/Fetch), rotas
│   └── api/
│       └── httpClient.ts
│
├── shared/                       # Componentes visuais genéricos (Button, Input, Modal) e utilitários
│   └── components/
│
└── features/                     # Módulos do sistema separados por domínio
    └── auth/                     # Feature de Autenticação (Exemplo completo de MVVM)
        ├── models/               # [M] Estruturas de dados e regras de domínio
        │   └── User.ts
        │
        ├── repositories/         # [M] Comunicação externa (API, LocalStorage)
        │   └── AuthRepository.ts
        │
        ├── viewmodels/           # [VM] Estado da tela, validações de UI e orquestração
        │   └── useLoginViewModel.ts
        │
        └── views/                # [V] Componentes puramente visuais
            ├── LoginView.tsx
            └── LoginView.styles.ts