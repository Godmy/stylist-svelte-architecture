# stylist-svelte-architecture

Source module extracted from stylist-svelte (afb6258628fba28b6a9bfec6b959f1ea9dd3e4ea).

Domains: `graph`, `erd`, `idef`, `workspace`, `canvas`, `webgl`, and the embedded `treejs` repository.

Interface messages use EN/RU catalogs and the shared `LocaleProvider`. Provider locale and
database message overrides update labels, accessible descriptions, workspace tools, built-in
palette categories, graph filters and plural counts. Explicit host text and authored node/schema
content are preserved. New-node and duplicate actions resolve their default text when invoked.

ERD parser and migration messages are translated by component callbacks; standalone parser
functions keep their English defaults. SQL identifiers, type and constraint codes, pixel units,
keyboard shortcuts and WebGL compiler diagnostics retain their technical spelling. Catalogs
are included in the shared portable translation seed; `treejs` already uses this locale contract.

Part of the shared stylist-svelte package. Development, indexing and sandbox integration are managed by the umbrella repository.

`presentation` moved to [stylist-svelte-presentation](https://github.com/Godmy/stylist-svelte-presentation) (mounted at `modules/prototype/presentation`) with its history.
