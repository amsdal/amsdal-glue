## [v0.2.3](https://pypi.org/project/amsdal-glue/0.2.3/) - 2026-11-30

### Removed

- The cross-database (Polars) executor no longer supports the `regex` / `iregex` lookups: they raise `NotImplementedError`. Before, they ran there, but a pattern with a backslash or a `'` gave wrong rows (the pattern was rendered with Python `repr()`), and `iregex` lower-cased the pattern (`\D` became `\d`). (ams-381)
