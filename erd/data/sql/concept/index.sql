-- Variant C. owner is the source language, lang is the display language.
-- Bind Axiom bits as signed int64. Duplicate keys fail for manual resolution.
-- Enable foreign keys on every connection. Bootstrap the first language and
-- its concept in one transaction, e.g. (owner, id) = (1001, 1001) in both.
PRAGMA foreign_keys = ON;

BEGIN IMMEDIATE;

CREATE TABLE IF NOT EXISTS languages (
    id        INTEGER NOT NULL PRIMARY KEY,
    owner     INTEGER NOT NULL,
    code      TEXT NOT NULL UNIQUE COLLATE NOCASE CHECK (length(trim(code)) > 0),
    direction TEXT NOT NULL DEFAULT 'ltr' CHECK (direction IN ('ltr', 'rtl')),
    FOREIGN KEY (owner, id) REFERENCES concept_nodes(owner, id)
        DEFERRABLE INITIALLY DEFERRED
) WITHOUT ROWID;

CREATE INDEX IF NOT EXISTS idx_languages_owner ON languages(owner, id);

CREATE TABLE IF NOT EXISTS concept_nodes (
    owner      INTEGER NOT NULL REFERENCES languages(id) DEFERRABLE INITIALLY DEFERRED,
    id         INTEGER NOT NULL,
    parent_id  INTEGER CHECK (parent_id <> id),
    next_id    INTEGER CHECK (next_id <> id),
    prev_id    INTEGER CHECK (prev_id <> id),
    PRIMARY KEY (owner, id),
    CHECK (prev_id <> next_id),
    FOREIGN KEY (owner, parent_id) REFERENCES concept_nodes(owner, id)
        DEFERRABLE INITIALLY DEFERRED,
    FOREIGN KEY (owner, next_id) REFERENCES concept_nodes(owner, id)
        DEFERRABLE INITIALLY DEFERRED,
    FOREIGN KEY (owner, prev_id) REFERENCES concept_nodes(owner, id)
        DEFERRABLE INITIALLY DEFERRED
) WITHOUT ROWID;

CREATE INDEX IF NOT EXISTS idx_concept_nodes_parent ON concept_nodes(owner, parent_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_concept_nodes_next_id
    ON concept_nodes(owner, next_id) WHERE next_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_concept_nodes_prev_id
    ON concept_nodes(owner, prev_id) WHERE prev_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS concept_terms (
    owner      INTEGER NOT NULL,
    id         INTEGER NOT NULL,
    lang       INTEGER NOT NULL REFERENCES languages(id),
    term       TEXT NOT NULL,
    PRIMARY KEY (owner, id, lang),
    FOREIGN KEY (owner, id) REFERENCES concept_nodes(owner, id) ON DELETE CASCADE
) WITHOUT ROWID;

CREATE INDEX IF NOT EXISTS idx_concept_terms_lang_term ON concept_terms(lang, term);

CREATE TABLE IF NOT EXISTS concept_property_nodes (
    owner      INTEGER NOT NULL,
    concept_id INTEGER NOT NULL,
    id         INTEGER NOT NULL,
    parent_id  INTEGER CHECK (parent_id <> id),
    next_id    INTEGER CHECK (next_id <> id),
    prev_id    INTEGER CHECK (prev_id <> id),
    PRIMARY KEY (owner, concept_id, id),
    CHECK (prev_id <> next_id),
    FOREIGN KEY (owner, concept_id) REFERENCES concept_nodes(owner, id) ON DELETE CASCADE,
    FOREIGN KEY (owner, concept_id, parent_id) REFERENCES concept_property_nodes(owner, concept_id, id)
        DEFERRABLE INITIALLY DEFERRED,
    FOREIGN KEY (owner, concept_id, next_id) REFERENCES concept_property_nodes(owner, concept_id, id)
        DEFERRABLE INITIALLY DEFERRED,
    FOREIGN KEY (owner, concept_id, prev_id) REFERENCES concept_property_nodes(owner, concept_id, id)
        DEFERRABLE INITIALLY DEFERRED
) WITHOUT ROWID;

CREATE INDEX IF NOT EXISTS idx_concept_property_nodes_parent ON concept_property_nodes(owner, concept_id, parent_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_concept_property_nodes_next_id
    ON concept_property_nodes(owner, concept_id, next_id) WHERE next_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_concept_property_nodes_prev_id
    ON concept_property_nodes(owner, concept_id, prev_id) WHERE prev_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS concept_property_terms (
    owner      INTEGER NOT NULL,
    concept_id INTEGER NOT NULL,
    id         INTEGER NOT NULL,
    lang       INTEGER NOT NULL REFERENCES languages(id),
    term       TEXT NOT NULL,
    PRIMARY KEY (owner, concept_id, id, lang),
    FOREIGN KEY (owner, concept_id, id) REFERENCES concept_property_nodes(owner, concept_id, id) ON DELETE CASCADE
) WITHOUT ROWID;

CREATE INDEX IF NOT EXISTS idx_concept_property_terms_lang_term ON concept_property_terms(lang, term);

CREATE TABLE IF NOT EXISTS concept_definition_nodes (
    owner      INTEGER NOT NULL,
    concept_id INTEGER NOT NULL,
    id         INTEGER NOT NULL,
    parent_id  INTEGER CHECK (parent_id <> id),
    next_id    INTEGER CHECK (next_id <> id),
    prev_id    INTEGER CHECK (prev_id <> id),
    valuable   REAL NOT NULL DEFAULT 0,
    PRIMARY KEY (owner, concept_id, id),
    CHECK (prev_id <> next_id),
    FOREIGN KEY (owner, concept_id) REFERENCES concept_nodes(owner, id) ON DELETE CASCADE,
    FOREIGN KEY (owner, concept_id, parent_id) REFERENCES concept_definition_nodes(owner, concept_id, id)
        DEFERRABLE INITIALLY DEFERRED,
    FOREIGN KEY (owner, concept_id, next_id) REFERENCES concept_definition_nodes(owner, concept_id, id)
        DEFERRABLE INITIALLY DEFERRED,
    FOREIGN KEY (owner, concept_id, prev_id) REFERENCES concept_definition_nodes(owner, concept_id, id)
        DEFERRABLE INITIALLY DEFERRED
) WITHOUT ROWID;

CREATE INDEX IF NOT EXISTS idx_concept_definition_nodes_parent ON concept_definition_nodes(owner, concept_id, parent_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_concept_definition_nodes_next_id
    ON concept_definition_nodes(owner, concept_id, next_id) WHERE next_id IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS idx_concept_definition_nodes_prev_id
    ON concept_definition_nodes(owner, concept_id, prev_id) WHERE prev_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_concept_definition_nodes_rank
    ON concept_definition_nodes(owner, concept_id, valuable DESC);

CREATE TABLE IF NOT EXISTS concept_definition_texts (
    owner      INTEGER NOT NULL,
    concept_id INTEGER NOT NULL,
    id         INTEGER NOT NULL,
    lang       INTEGER NOT NULL REFERENCES languages(id),
    text       TEXT NOT NULL,
    PRIMARY KEY (owner, concept_id, id, lang),
    FOREIGN KEY (owner, concept_id, id) REFERENCES concept_definition_nodes(owner, concept_id, id) ON DELETE CASCADE
) WITHOUT ROWID;

CREATE INDEX IF NOT EXISTS idx_concept_definition_texts_lang_text ON concept_definition_texts(lang, text);

-- Optional links between independently authored concepts.
CREATE TABLE IF NOT EXISTS concept_equivalents (
    source_owner INTEGER NOT NULL,
    source_id    INTEGER NOT NULL,
    target_owner INTEGER NOT NULL,
    target_id    INTEGER NOT NULL,
    valuable     REAL NOT NULL DEFAULT 1,
    PRIMARY KEY (source_owner, source_id, target_owner, target_id),
    CHECK (source_owner <> target_owner OR source_id <> target_id),
    FOREIGN KEY (source_owner, source_id) REFERENCES concept_nodes(owner, id) ON DELETE CASCADE,
    FOREIGN KEY (target_owner, target_id) REFERENCES concept_nodes(owner, id) ON DELETE CASCADE
) WITHOUT ROWID;

CREATE INDEX IF NOT EXISTS idx_equivalents_target ON concept_equivalents(target_owner, target_id);

COMMIT;
