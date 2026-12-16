# Source layout

```text
src/
├── App.jsx                 # Route definitions and lazy page imports
├── main.jsx                # React entry point
├── styles.css              # Global styles and shared design tokens
├── components/             # Shared site shell: header, footer, brand intro
├── data/
│   └── navigation.js       # Shared navigation tree
├── features/
│   ├── about/              # About, story, board, management, vision and data
│   ├── branches/           # Branch directory, branch detail pages and data
│   ├── customer-service/   # FAQs, enquiries, grievances and data
│   ├── deposits/           # Deposit pages and product data
│   ├── financial-legal/    # Compliance pages and policy data
│   ├── home/               # Home page and home content data
│   ├── loans/              # Loan pages and product data
│   ├── updates/            # News, downloads, careers and data
│   └── shared/             # Styles shared by multiple feature pages
├── i18n/                   # Language context and translations
└── pages/shared/           # Reusable generic topic and not-found pages
```

Feature-specific page components, data, and local styles live together. `App.jsx` connects feature pages to URLs; `components/` contains UI shared across routes.
