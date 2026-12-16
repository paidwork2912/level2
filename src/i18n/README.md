# Website translations

Translations are stored by locale:

```text
locales/
  en/
    common.json
    about.json
    branches.json
  mr/
    common.json
    about.json
    branches.json
```

Each section is stored in a single JSON file per locale. For example,
`about.json` contains the former board, management, milestones, story, and
vision/mission entries. English phrases are the keys used by the current
`TranslateTree` helper. `resources.js` loads the files as namespaces and
provides a merged lookup.

For a future backend, reuse these JSON resources as shared catalogs or load the
same namespaces from an API. When text is migrated, prefer stable keys such as
`loan.emi.totalPayable` so content edits do not require key edits in both locales.
