"""A negated `Conditions` group combined with `&` / `|` on PostgreSQL: the shared cases in
``tests.sql.negated_group_combine_cases``."""

import pytest
from amsdal_glue_core.common.data_models.query import QueryStatement

from amsdal_glue_connections.sql.connections.postgres_connection import PostgresConnection
from tests.sql.negated_group_combine_cases import CASES
from tests.sql.negated_group_combine_cases import INSERT_ROWS
from tests.sql.negated_group_combine_cases import SCHEMA_COMMAND


@pytest.mark.parametrize(
    ('statement', 'expected'),
    [(statement, expected) for _, statement, expected in CASES],
    ids=[case_id for case_id, *_ in CASES],
)
def test_a_negated_group_keeps_its_negation_when_combined(
    database_connection: PostgresConnection, statement: QueryStatement, expected: list[tuple[str, int]]
) -> None:
    """On PostgreSQL, a query whose WHERE combines a negated group with `&` / `|` returns exactly the case's
    expected rows: only that group is negated, not the whole combination (the case id names the expression)."""
    database_connection.run_schema_command(SCHEMA_COMMAND)
    database_connection.run_mutations(INSERT_ROWS)

    result = database_connection.query(statement)

    assert sorted((row.data['code'], row.data['size']) for row in result) == expected
