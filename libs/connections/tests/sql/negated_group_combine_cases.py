"""Shared dataset and cases for a negated `Conditions` group combined with `&` / `|`, run by the SQLite and
PostgreSQL suites.

A group built with ``negated=True`` keeps its negation when combined: ``~(c) & n`` is ``NOT c AND n``, not
``NOT (c AND n)``. Each case is ``(case_id, QueryStatement, expected rows)``, the same on both databases; a row is
``(code, size)``.
"""

from amsdal_glue_core.common.data_models.conditions import Condition
from amsdal_glue_core.common.data_models.conditions import Conditions
from amsdal_glue_core.common.data_models.data import DataInput
from amsdal_glue_core.common.data_models.field_reference import Field
from amsdal_glue_core.common.data_models.field_reference import FieldReference
from amsdal_glue_core.common.data_models.query import QueryStatement
from amsdal_glue_core.common.data_models.schema import PropertySchema
from amsdal_glue_core.common.data_models.schema import Schema
from amsdal_glue_core.common.data_models.schema import SchemaReference
from amsdal_glue_core.common.enums import FieldLookup
from amsdal_glue_core.common.enums import ScalarType
from amsdal_glue_core.common.enums import Version
from amsdal_glue_core.common.expressions.field_reference import FieldReferenceExpression
from amsdal_glue_core.common.expressions.value import Value
from amsdal_glue_core.common.operations.commands import SchemaCommand
from amsdal_glue_core.common.operations.mutations.data import DataMutation
from amsdal_glue_core.common.operations.mutations.data import InsertData
from amsdal_glue_core.common.operations.mutations.schema import RegisterSchema

TABLE = 'NegatedGroupItem'
SCHEMA_REF = SchemaReference(name=TABLE, version=Version.LATEST)

ROWS: list[tuple[str, int]] = [('a1', 1), ('a1', 2), ('b2', 1), ('b2', 2)]

SCHEMA_COMMAND = SchemaCommand(
    mutations=[
        RegisterSchema(
            schema_ref=SCHEMA_REF,
            schema=Schema(
                name=TABLE,
                version=Version.LATEST,
                properties=[
                    PropertySchema(name='code', type=ScalarType.TEXT, required=True),
                    PropertySchema(name='size', type=ScalarType.INTEGER, required=True),
                ],
            ),
        ),
    ],
)

INSERT_ROWS: list[DataMutation] = [
    InsertData(schema=SCHEMA_REF, data=[DataInput(data={'code': code, 'size': size}) for code, size in ROWS]),
]


def _equals(field: str, value: str | int) -> Condition:
    return Condition(
        left=FieldReferenceExpression(field_reference=FieldReference(field=Field(name=field), table_name=TABLE)),
        lookup=FieldLookup.EQ,
        right=Value(value=value),
    )


def _where(conditions: Conditions) -> QueryStatement:
    return QueryStatement(table=SCHEMA_REF, where=conditions)


# c: code = 'a1', d: size = 1, n: size = 2
C = _equals('code', 'a1')
D = _equals('size', 1)
N = _equals('size', 2)

CASES: list[tuple[str, QueryStatement, list[tuple[str, int]]]] = [
    (
        'negated_and_plain',  # NOT c AND n
        _where(Conditions(C, negated=True) & Conditions(N)),
        [('b2', 2)],
    ),
    (
        'negated_and_negated',  # NOT c AND NOT n
        _where(Conditions(C, negated=True) & Conditions(N, negated=True)),
        [('b2', 1)],
    ),
    (
        'negated_pair_and_plain',  # NOT (c AND d) AND n
        _where(Conditions(C, D, negated=True) & Conditions(N)),
        [('a1', 2), ('b2', 2)],
    ),
    (
        'negated_or_plain',  # NOT c OR n
        _where(Conditions(C, negated=True) | Conditions(N)),
        [('a1', 2), ('b2', 1), ('b2', 2)],
    ),
    (
        'negated_or_negated',  # NOT c OR NOT n
        _where(Conditions(C, negated=True) | Conditions(N, negated=True)),
        [('a1', 1), ('b2', 1), ('b2', 2)],
    ),
    (
        'plain_and_negated',  # c AND NOT n: right before the fix too
        _where(Conditions(C) & Conditions(N, negated=True)),
        [('a1', 1)],
    ),
]
