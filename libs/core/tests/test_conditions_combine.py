"""`Conditions & Conditions` and `Conditions | Conditions` keep the meaning of both operands.

The trees are compared by what they mean, not by their shape: every combination of truth
values of the leaf conditions must give the same result as the Python boolean expression.
"""

import itertools
from collections.abc import Callable

import pytest

from amsdal_glue_core.common.data_models.conditions import Condition
from amsdal_glue_core.common.data_models.conditions import Conditions
from amsdal_glue_core.common.data_models.field_reference import Field
from amsdal_glue_core.common.data_models.field_reference import FieldReference
from amsdal_glue_core.common.enums import FieldLookup
from amsdal_glue_core.common.enums import FilterConnector
from amsdal_glue_core.common.expressions.field_reference import FieldReferenceExpression
from amsdal_glue_core.common.expressions.value import Value

LEAVES = ('c', 'd', 'n', 'm')

Truth = dict[str, bool]


def _leaf(name: str) -> Condition:
    return Condition(
        left=FieldReferenceExpression(field_reference=FieldReference(field=Field(name=name), table_name='t')),
        lookup=FieldLookup.EQ,
        right=Value(value=True),
    )


def _group(*names: str, negated: bool = False, connector: FilterConnector = FilterConnector.AND) -> Conditions:
    return Conditions(*(_leaf(name) for name in names), connector=connector, negated=negated)


def _evaluate(node: Conditions | Condition, truth: Truth) -> bool:
    if isinstance(node, Condition):
        value = truth[node.left.field_reference.field.name]  # type: ignore[attr-defined]

        return not value if node.negate else value

    values = [_evaluate(child, truth) for child in node.children]  # type: ignore[arg-type]
    value = all(values) if node.connector == FilterConnector.AND else any(values)

    return not value if node.negated else value


def _assignments() -> list[Truth]:
    return [dict(zip(LEAVES, values, strict=True)) for values in itertools.product([False, True], repeat=len(LEAVES))]


CASES: list[tuple[str, Callable[[], Conditions], Callable[[Truth], bool]]] = [
    (
        'not(c) and n',
        lambda: _group('c', negated=True) & _group('n'),
        lambda t: not t['c'] and t['n'],
    ),
    (
        'c and not(n)',
        lambda: _group('c') & _group('n', negated=True),
        lambda t: t['c'] and not t['n'],
    ),
    (
        'not(c) and not(n)',
        lambda: _group('c', negated=True) & _group('n', negated=True),
        lambda t: not t['c'] and not t['n'],
    ),
    (
        'not(c and d) and n',
        lambda: _group('c', 'd', negated=True) & _group('n'),
        lambda t: not (t['c'] and t['d']) and t['n'],
    ),
    (
        'n and not(c and d)',
        lambda: _group('n') & _group('c', 'd', negated=True),
        lambda t: t['n'] and not (t['c'] and t['d']),
    ),
    (
        'not(c and d) and not(n and m)',
        lambda: _group('c', 'd', negated=True) & _group('n', 'm', negated=True),
        lambda t: not (t['c'] and t['d']) and not (t['n'] and t['m']),
    ),
    (
        'not(c or d) and n',
        lambda: _group('c', 'd', negated=True, connector=FilterConnector.OR) & _group('n'),
        lambda t: not (t['c'] or t['d']) and t['n'],
    ),
    (
        'not(c) or n',
        lambda: _group('c', negated=True) | _group('n'),
        lambda t: not t['c'] or t['n'],
    ),
    (
        'c or not(n)',
        lambda: _group('c') | _group('n', negated=True),
        lambda t: t['c'] or not t['n'],
    ),
    (
        'not(c) or not(n)',
        lambda: _group('c', negated=True) | _group('n', negated=True),
        lambda t: not t['c'] or not t['n'],
    ),
    (
        'not(c and d) or n',
        lambda: _group('c', 'd', negated=True) | _group('n'),
        lambda t: not (t['c'] and t['d']) or t['n'],
    ),
    (
        'inverted(c) and n',
        lambda: ~_group('c') & _group('n'),
        lambda t: not t['c'] and t['n'],
    ),
    (
        'c and d and n',
        lambda: _group('c', 'd') & _group('n'),
        lambda t: t['c'] and t['d'] and t['n'],
    ),
    (
        'c or d or n',
        lambda: _group('c', 'd', connector=FilterConnector.OR) | _group('n'),
        lambda t: t['c'] or t['d'] or t['n'],
    ),
]


@pytest.mark.parametrize(('build', 'expected'), [case[1:] for case in CASES], ids=[case[0] for case in CASES])
def test_combining_keeps_the_meaning_of_both_operands(
    build: Callable[[], Conditions],
    expected: Callable[[Truth], bool],
) -> None:
    """Combining a plain or negated group with `&` / `|` evaluates like the case-id expression for every
    truth assignment of the leaves: each operand keeps its own negation."""
    combined = build()

    wrong = [truth for truth in _assignments() if _evaluate(combined, truth) != expected(truth)]

    assert not wrong, f'{combined!r} differs from the expected condition for {wrong}'


@pytest.mark.parametrize('empty_on_the_left', [True, False], ids=['empty_left', 'empty_right'])
def test_combining_with_an_empty_group_keeps_a_negated_group_as_it_is(*, empty_on_the_left: bool) -> None:
    """A negated group combined with an empty `Conditions()` on either side still evaluates as `NOT c`."""
    negated = _group('c', negated=True)
    combined = Conditions() & negated if empty_on_the_left else negated & Conditions()

    assert all(_evaluate(combined, truth) is (not truth['c']) for truth in _assignments())
