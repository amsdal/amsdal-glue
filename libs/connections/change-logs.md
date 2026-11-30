## [v0.2.8](https://pypi.org/project/amsdal-glue-connections/0.2.8/) - 2026-11-30

### Fixed

- `regex` / `iregex` lookups now work on SQLite. Every SQLite connection, sync and async, registers a `REGEXP` function on Python `re`, as Django does: a NULL pattern or value matches nothing, any other value is matched as text. Before, every such query failed with `no such function: REGEXP`. PostgreSQL is unchanged. The pattern reaches the database as written; `docs/regex-lookups.md` lists where PostgreSQL's engine differs from Python `re` and how to write a pattern that gives the same rows on both. (ams-381)
## [v0.2.7](https://pypi.org/project/amsdal-glue-connections/0.2.7/) - 2026-11-23

### Fixed

- On SQLite, a string stored in a `JSON`/`JSONB` column as a typed JSON value (`Value(x, output_type=JSONB)`) reads back as the same string. Before, a numeric-looking string such as `'123'` read back as the number `123`. Such a string, or one starting with `"`, is now stored as its JSON text (`'"123"'`), and filters compare it in that form. Rows saved earlier keep their stored number, and a filter by the string no longer matches them. Reading decodes that form in any column, so a text stored as exactly a quoted number, such as `"42"` with the quotes, now reads back as `42`. (ams-364)
## [v0.2.6](https://pypi.org/project/amsdal-glue-connections/0.2.6/) - 2026-11-22

### Fixed

- On SQLite, a JSON-typed plain value (`Value(x, output_type=JSONB)` where `x` is a string, number or boolean) is now stored and compared exactly like the bare value: inserts and updates store the native value, and whole-column `=` / `!=` / `IN` filters compare it raw instead of through `jsonb()`, which failed the whole query on any row whose text is not JSON. Objects, arrays and JSON `null` keep their JSON handling. PostgreSQL is unchanged: such values are bound as `jsonb`. (ams-337)
## [v0.2.5](https://pypi.org/project/amsdal-glue-connections/0.2.5/) - 2026-11-11

### Added

- An index field with `json_path` is created as an expression index on PostgreSQL and SQLite. The expression is rendered by the same code as a filter on that path with the same `output_type`, so the planner uses the index for such filters. `name` and each `json_path` element are validated as bare identifiers. Expression indexes are now read back by introspection (PostgreSQL `pg_get_indexdef`, SQLite `CREATE INDEX` DDL) as the same `IndexField`, so a declared index equals its introspection and a table rebuilt from the introspected indexes keeps it. Other expression columns are still not reported. (json-path-index-field)
## [v0.2.4](https://pypi.org/project/amsdal-glue-connections/0.2.4/) - 2026-10-22

### Fixed

- Query results no longer decode a string as JSON just because it starts with `{` or `[` and ends with `}` or `]`. On Postgres, values of `text`, `varchar`, `char` and `name` columns come back exactly as stored. Before, source code such as `{ x: 1 }` failed the whole query with `JSONDecodeError`, and text that happened to be valid JSON came back as a dict or list. On every SQL backend, a value that looks like JSON but does not parse now stays a string instead of failing the query. (text-columns-not-json-decoded)
## [v0.2.3](https://pypi.org/project/amsdal-glue-connections/0.2.3/) - 2026-10-13

### Added

- SQLite (sync and async) and Elasticsearch refuse `hnsw`, `ivfflat`, and the non-btree builtins (`hash`, `gin`, `gist`, `brin`) at the start of a schema command. The index is not degraded to btree and no statement from that command runs. Native Elasticsearch `knn_vector` mappings are unchanged.

### Fixed

- SQLite datetime values are stored as fixed-width UTC text (`YYYY-MM-DDTHH:MM:SS.ffffff+00:00`) so ordering and range filters follow instant order. Naive datetimes are rejected on write, including values that skip coercion. `TIMESTAMP` and `TIMESTAMPTZ` read back as aware UTC datetimes.
## [v0.2.2](https://pypi.org/project/amsdal-glue-connections/0.2.2/) - 2026-09-30

### Fixed

- Fixed Postgres index introspection reporting custom access methods (e.g. pgvector's `hnsw` / `ivfflat`) as `BuiltinIndexType.BTREE` instead of the real access method. Added golden and pgvector/pg17 integration test coverage for `hnsw`/`ivfflat` indexes with operator classes and `WITH (...)` parameters, and documented the related pgvector limits (2000-dimension cap, `lists` scaling, no `CONCURRENTLY` on inline-declared indexes) in code comments.

  Also fixed, from review of the above:

  - `TABLE_INDEX_REGISTRY` now selects `ic.reloptions`, parsed back into `IndexSchema.parameters` -- previously the registry view never selected it at all, so every index declared with `WITH (...)` (pgvector's `m` / `ef_construction` / `lists`, or any other storage parameter) compared unequal to its own introspection.
  - `TABLE_INDEX_REGISTRY` now also selects the unconditional `opc.opcname` as `default_op_class`; `IndexSchema._fields_equal` uses it to resolve a declared `op_class` that names the access method's default (e.g. btree's `text_ops` on a `TEXT` column) against the introspected row, where it is nulled by the existing `opc.opcdefault` check.
  - `_resolve_index_type` casefolds the catalog access-method name before building a `CustomIndexType`, so a declaration using a different case (e.g. `CustomIndexType(name='HNSW')`) still equals its always-lowercase introspection.
  - A declared `IndexSchema.include` now raises `UnsupportedFeatureError` when building DDL for SQLite instead of being silently dropped -- the SQLite renderer has no `INCLUDE` support and SQLite's catalog has no `is_included` row to introspect back, so the previous behaviour was a permanent, silent round-trip failure.
  - `CustomIndexType.name`, `IndexField.op_class`, and index-parameter keys/values are now validated (bare identifier / safe-literal allow-list) before reaching the DDL renderer. They were previously spliced verbatim into the generated statement with no quoting and no bind parameters, so a crafted value could run as a second SQL statement; the doc comments describing this as "surfacing as Postgres' own error" were corrected to say so.

  Added integration test coverage for all of the above (sync and async Postgres), plus golden-test coverage for the identifier/value validation.

## [v0.2.1](https://pypi.org/project/amsdal-glue-connections/0.2.1/) - 2026-09-09

### Added

- Added Python 3.13 and 3.14 to the supported/tested versions. Bumped the pyo3 dependency from 0.23 to 0.24 so the Rust extension builds a native `abi3` wheel for Python 3.14 without needing `PYO3_USE_ABI3_FORWARD_COMPATIBILITY`.

## [v0.2.0](https://pypi.org/project/amsdal-glue-connections/0.2.0/) - 2026-08-25

### Added

- SQL generation for SQLite and PostgreSQL is now backed by a native Rust engine, distributed as prebuilt binary wheels (Linux x86_64/aarch64, macOS arm64/x86_64, Windows x64); installation no longer requires a Rust toolchain.

### Changed

- Decimal values preserve full precision and integer values support arbitrary size in generated SQL.
- Schema introspection is now view-based.
- The text cast is unconditional, so a `bytea` column in a text-match lookup is now matched as its hex representation (`\x68656c6c6f`) instead of its raw bytes: `bytea_col__contains='abc'` used to resolve to `bytea ~~ bytea` and match the bytes, and now returns no rows. Substring search over binary columns is out of contract; this matches Django's behaviour, which casts to text the same way.

### Fixed

- Text-match lookups (`CONTAINS`, `ICONTAINS`, `STARTSWITH`, `ISTARTSWITH`, `ENDSWITH`, `IENDSWITH`) on a bare column reference now cast the column to text in the generated SQL (`col::text LIKE ...` on Postgres, `CAST(col AS text)` on SQLite). Postgres stores JSON columns as `jsonb`, which has no `LIKE`/`ILIKE` operator, so any substring filter on an array or dictionary column failed with `operator does not exist: jsonb ~~ unknown`. The cast is a no-op on text columns and does not change SQLite behaviour, where JSON is already stored as text.
- Regex lookups (`REGEX`, `IREGEX`) get the same text cast -- `~`/`~*` have no `jsonb` operator either, so they failed identically on Postgres.
- A NESTED field reference in any text-match or regex lookup now renders as the `->>` text extraction instead of a cast over the `->` chain. `(payload->'name')::text` is the quoted JSON serialization (`"John"`), so `STARTSWITH`/`ENDSWITH` on nested fields could never match the first or last character on Postgres while matching on SQLite; `->>` yields the unquoted text on both engines.
- Elasticsearch index creation no longer blocks on single-node clusters.
- Known limitation: on SQLite a text match over a WHOLE JSON column compares against the stored serialization, which escapes non-ASCII characters (`["alpha","\u0431..."]`), so `payload__contains='бета'` matches on Postgres and finds nothing on SQLite. Nested lookups (`payload__name__contains=...`) are unaffected -- extraction unescapes on both engines.

### Performance

- The SQLite registry views are created once per connection instead of on every `query_schema` call. The view DDL is idempotent, so re-issuing it was harmless, but `query_schema` is on the hot path of every query and each call paid the round trips. The views are `TEMPORARY` and therefore belong to the connection that made them, so the flag guarding them is cleared in both `connect` and `disconnect` — a reconnect recreates them, exactly as before.

## [v0.2.0rc3](https://pypi.org/project/amsdal-glue-connections/0.2.0rc3/) - 2026-08-24

### Performance

- The SQLite registry views are created once per connection instead of on every `query_schema` call. The view DDL is idempotent, so re-issuing it was harmless, but `query_schema` is on the hot path of every query and each call paid the round trips. The views are `TEMPORARY` and therefore belong to the connection that made them, so the flag guarding them is cleared in both `connect` and `disconnect` — a reconnect recreates them, exactly as before. (sqlite-registry-views)
## [v0.2.0rc2](https://pypi.org/project/amsdal-glue-connections/0.2.0rc2/) - 2026-08-18

### Changed

- The text cast is unconditional, so a `bytea` column in a text-match lookup is now matched as its hex representation (`\x68656c6c6f`) instead of its raw bytes: `bytea_col__contains='abc'` used to resolve to `bytea ~~ bytea` and match the bytes, and now returns no rows. Substring search over binary columns is out of contract; this matches Django's behaviour, which casts to text the same way.

### Fixed

- Text-match lookups (`CONTAINS`, `ICONTAINS`, `STARTSWITH`, `ISTARTSWITH`, `ENDSWITH`, `IENDSWITH`) on a bare column reference now cast the column to text in the generated SQL (`col::text LIKE ...` on Postgres, `CAST(col AS text)` on SQLite). Postgres stores JSON columns as `jsonb`, which has no `LIKE`/`ILIKE` operator, so any substring filter on an array or dictionary column failed with `operator does not exist: jsonb ~~ unknown`. The cast is a no-op on text columns and does not change SQLite behaviour, where JSON is already stored as text.
- Regex lookups (`REGEX`, `IREGEX`) get the same text cast -- `~`/`~*` have no `jsonb` operator either, so they failed identically on Postgres.
- A NESTED field reference in any text-match or regex lookup now renders as the `->>` text extraction instead of a cast over the `->` chain. `(payload->'name')::text` is the quoted JSON serialization (`"John"`), so `STARTSWITH`/`ENDSWITH` on nested fields could never match the first or last character on Postgres while matching on SQLite; `->>` yields the unquoted text on both engines.
- Known limitation: on SQLite a text match over a WHOLE JSON column compares against the stored serialization, which escapes non-ASCII characters (`["alpha","\u0431..."]`), so `payload__contains='бета'` matches on Postgres and finds nothing on SQLite. Nested lookups (`payload__name__contains=...`) are unaffected -- extraction unescapes on both engines.

## [v0.2.0rc1](https://pypi.org/project/amsdal-glue-connections/0.2.0rc1/) - 2026-07-22

### Added

- SQL generation for SQLite and PostgreSQL is now backed by a native Rust engine, distributed as prebuilt binary wheels (Linux x86_64/aarch64, macOS arm64/x86_64, Windows x64); installation no longer requires a Rust toolchain.

### Changed

- Decimal values preserve full precision and integer values support arbitrary size in generated SQL.
- Schema introspection is now view-based.

### Fixed

- Elasticsearch index creation no longer blocks on single-node clusters.

## [v0.1.27](https://pypi.org/project/amsdal-glue-connections/0.1.27/) - 2026-07-03

### Added

- Postgres and SQLite connections (sync and async) now translate backend foreign key constraint failures into the typed `ForeignKeyViolationError`.

## [v0.1.26](https://pypi.org/project/amsdal-glue-connections/0.1.26/) - 2026-06-15

### Added

- Fixed-precision decimal support via `DecimalSchemaModel`: Postgres maps to `NUMERIC(precision, scale)` and SQLite to `DECIMAL_TEXT(precision, scale)`.
- `Decimal` value type transform for Postgres (`NUMERIC`) and SQLite (`DECIMAL_TEXT`), with SQLite storing decimals as text to preserve precision.

### Changed

- Postgres and SQLite type introspection now reconstructs `DecimalSchemaModel` (with `precision`/`scale`) when reading back `NUMERIC` / `DECIMAL_TEXT` columns instead of coercing them to `float`.

## [v0.1.25](https://pypi.org/project/amsdal-glue-connections/0.1.25/) - 2026-05-20

### Added

- `Exists` subquery support across SQL, CSV, and Elasticsearch connections.
- JSONB array expression support for Postgres.
- Polars final query executor with negation-aware in-memory join and filter.
- Default projection handling in query builder.
- Nested subquery support in query builder.

### Changed

- Improved query builder for subqueries and conditions.

### Fixed

- CSV and Elasticsearch conditions safety (proper negation handling).
- Postgres value transform edge cases.

## [v0.1.24](https://pypi.org/project/amsdal-glue-connections/0.1.24/) - 2026-05-06

### Changed

- Postgres and SQLite (sync + async) connections now raise `UniqueViolationError` on unique constraint violations.

### Fixed

- Postgres `regex` / `iregex` lookups now use the correct `~` / `~*` operators instead of the unsupported `REGEXP` syntax.

## [v0.1.23](https://pypi.org/project/amsdal-glue-connections/0.1.23/) - 2026-01-13

### Fixed

- Fix for creating index in postgres

## [v0.1.22](https://pypi.org/project/amsdal-glue-connections/0.1.22/) - 2025-12-21

### Changed

- Libs update

## [v0.1.21](https://pypi.org/project/amsdal-glue-connections/0.1.21/) - 2025-11-03

### Fixed

- Fix for vector async operations

## [v0.1.20](https://pypi.org/project/amsdal-glue-connections/0.1.20/) - 2025-09-21

### Fixed

- Fix for nested transactions in SQLite connection during schema migration

## [v0.1.19](https://pypi.org/project/amsdal-glue-connections/0.1.19/) - 2025-09-20

### Changed

- Recreate table in sqlite on constraint changes

## [v0.1.18](https://pypi.org/project/amsdal-glue-connections/0.1.18/) - 2025-09-04

### Fixed

- Fixed drop null in the postgres connection

## [v0.1.17](https://pypi.org/project/amsdal-glue-connections/0.1.17/) - 2025-09-03

### Fixed

- Fix for foreign key regexp in SQLite

## [v0.1.16](https://pypi.org/project/amsdal-glue-connections/0.1.16/) - 2025-08-06

### Added

- Elasticsearch connection

## [v0.1.15](https://pypi.org/project/amsdal-glue-connections/0.1.15/) - 2025-06-26

### Added

- Added support for vector operations

## [v0.1.14](https://pypi.org/project/amsdal-glue-connections/0.1.14/) - 2025-06-17

### Changed

- Update package manager to `uv` for better performance and compatibility.

## [v0.1.13](https://pypi.org/project/amsdal-glue-connections/0.1.13/) - 2025-06-10

### Fixed

- Fixes for JSON in connections

## [v0.1.12](https://pypi.org/project/amsdal-glue-connections/0.1.12/) - 2025-06-09

### Fixed

- Fix for SQLite table info retrieval

## [v0.1.11](https://pypi.org/project/amsdal-glue-connections/0.1.11/) - 2025-05-22

### Fixed

- Fixed locking for async sqlite

## [v0.1.10](https://pypi.org/project/amsdal-glue-connections/0.1.10/) - 2025-05-19

### Added

- Raise NOT NULL constraint failed for SQLite update column
- Added DEFAULT for column in sql builder

## [v0.1.9](https://pypi.org/project/amsdal-glue-connections/0.1.9/) - 2025-05-14

### Changed

- Changes for tables retrieval

## [v0.1.8](https://pypi.org/project/amsdal-glue-connections/0.1.8/) - 2025-05-06

### Fixed

- Fixed 'references' SQL

## [v0.1.7](https://pypi.org/project/amsdal-glue-connections/0.1.7/) - 2025-04-01

### Fixed

- FK names in SQLite

## [v0.1.6](https://pypi.org/project/amsdal-glue-connections/0.1.6/) - 2025-03-18

### Added

- Add `csv` as an optional dependency.

## [v0.1.5](https://pypi.org/project/amsdal-glue-connections/0.1.5/) - 2025-03-17

### Added

- Support inline unique definition in SQLite

## [v0.1.4](https://pypi.org/project/amsdal-glue-connections/0.1.4/) - 2025-03-14

### Changed

- Remove `exception` logs from connections

## [v0.1.3](https://pypi.org/project/amsdal-glue-connections/0.1.3/) - 2025-03-13

### Fixed

- Adjustments for limit in CSV Connection

## [v0.1.2](https://pypi.org/project/amsdal-glue-connections/0.1.2/) - 2025-03-02

### Added

- CSV Connection

## [v0.1.1](https://pypi.org/project/amsdal-glue-connections/0.1.1/) - 2025-02-25

### Fixed

- Fixed ANY in postgresql


## [v0.1.0](https://pypi.org/project/amsdal-glue-connections/0.1.0/) - 2025-02-24

### Changed

- Builder helpers
- Conditions


## [v0.0.21](https://pypi.org/project/amsdal-glue-connections/0.0.21/) - 2024-02-13

### Fixes

- Disable locking in SQLite connection.

## [v0.0.20](https://pypi.org/project/amsdal-glue-connections/0.0.20/) - 2025-02-06

### Added

- Postgres locking with `SELECT FOR UPDATE`.

## [v0.0.19](https://pypi.org/project/amsdal-glue-connections/0.0.19/) - 2024-12-18

### Fixes

- Postgres is_alive check.

## [v0.0.18](https://pypi.org/project/amsdal-glue-connections/0.0.18/) - 2024-12-05

### Added

- Postgres async connection.

## [v0.0.17](https://pypi.org/project/amsdal-glue-connections/0.0.17/) - 2024-11-14

### Added

- Async connections support.

## [v0.0.16](https://pypi.org/project/amsdal-glue-connections/0.0.16/) - 2024-10-18

### Changed

- Use 'JSONB' instead of 'JSON' in Postgres connections.

## [v0.0.15](https://pypi.org/project/amsdal-glue-connections/0.0.15/) - 2024-10-18

### Fixed

- Error messages (error-messages)
- Postgres connection index retrieval (postgres-connection-index-retrieval)


## [v0.0.14](https://pypi.org/project/amsdal-glue-connections/0.0.14/) - 2024-10-15

### Fixed

- Fixed postgres field update to DOUBLE PRECISION and BIGINT (postgres-field-update)

## [v0.0.13](https://pypi.org/project/amsdal-glue-connections/0.0.13/) - 2024-10-14

### Added

- Nested types (nested-types)

## [v0.0.12](https://pypi.org/project/amsdal-glue-connections/0.0.12/) - 2024-09-16

### Added

- Added ability to use math expressions in annotations. (math-expressions)
## [v0.0.11](https://pypi.org/project/amsdal-glue-connections/0.0.11/) - 2024-08-06

### Added

- Documentation via docstrings (documentation)

### Changed

- PostgresConnection: autocommit=True by default (autocommit-true)
## [v0.0.10](https://pypi.org/project/amsdal-glue-connections/0.0.10/) - 2024-08-02


### Fixed

- Fixed dependencies (fixed-dependencies)



## [v0.0.9](https://pypi.org/project/amsdal-glue-connections/0.0.9/) - 2024-08-02


### Added

- Typing added (typing-added)
