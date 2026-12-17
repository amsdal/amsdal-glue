"""A pipeline service knows its own interface (`service_type`) and is not kept alive by the container.

`PipelineServiceMixin.execute` used to ask `Container.services.get_dependency_type(self)`, which only worked for an
instance the container had created and recorded forever, and for the container that was current at that moment.
"""

import gc
import weakref
from collections.abc import Callable
from dataclasses import dataclass
from typing import Any
from uuid import uuid4

import pytest
from amsdal_glue_core.containers import Container
from amsdal_glue_core.containers import SubContainer

from amsdal_glue.interfaces import AsyncDataCommandService
from amsdal_glue.interfaces import AsyncDataQueryService
from amsdal_glue.interfaces import AsyncLockCommandService
from amsdal_glue.interfaces import AsyncSchemaCommandService
from amsdal_glue.interfaces import AsyncSchemaQueryService
from amsdal_glue.interfaces import AsyncTransactionCommandService
from amsdal_glue.interfaces import DataCommandService
from amsdal_glue.interfaces import DataQueryService
from amsdal_glue.interfaces import LockCommandService
from amsdal_glue.interfaces import SchemaCommandService
from amsdal_glue.interfaces import SchemaQueryService
from amsdal_glue.interfaces import TransactionCommandService
from amsdal_glue.pipelines.manager import PipelineManager
from amsdal_glue.services.data_command import PipelineAsyncDataCommandService
from amsdal_glue.services.data_command import PipelineDataCommandService
from amsdal_glue.services.data_query import PipelineAsyncDataQueryService
from amsdal_glue.services.data_query import PipelineDataQueryService
from amsdal_glue.services.lock_command import PipelineAsyncLockCommandService
from amsdal_glue.services.lock_command import PipelineLockCommandService
from amsdal_glue.services.schema_command import PipelineAsyncSchemaCommandService
from amsdal_glue.services.schema_command import PipelineSchemaCommandService
from amsdal_glue.services.schema_query import PipelineAsyncSchemaQueryService
from amsdal_glue.services.schema_query import PipelineSchemaQueryService
from amsdal_glue.services.transaction_command import PipelineAsyncTransactionCommandService
from amsdal_glue.services.transaction_command import PipelineTransactionCommandService

SYNC_SERVICES: list[tuple[type[Any], type[Any]]] = [
    (PipelineDataQueryService, DataQueryService),
    (PipelineSchemaQueryService, SchemaQueryService),
    (PipelineDataCommandService, DataCommandService),
    (PipelineSchemaCommandService, SchemaCommandService),
    (PipelineLockCommandService, LockCommandService),
    (PipelineTransactionCommandService, TransactionCommandService),
]
ASYNC_SERVICES: list[tuple[type[Any], type[Any]]] = [
    (PipelineAsyncDataQueryService, AsyncDataQueryService),
    (PipelineAsyncSchemaQueryService, AsyncSchemaQueryService),
    (PipelineAsyncDataCommandService, AsyncDataCommandService),
    (PipelineAsyncSchemaCommandService, AsyncSchemaCommandService),
    (PipelineAsyncLockCommandService, AsyncLockCommandService),
    (PipelineAsyncTransactionCommandService, AsyncTransactionCommandService),
]


@dataclass
class StubResult:
    container: str
    success: bool = True


def _stub(container: str, calls: list[str], *, is_async: bool) -> type[Any]:
    """A service that records the container it ran in and returns a result named after it."""
    if is_async:

        class AsyncStub:
            async def execute(self, *_args: Any, **_kwargs: Any) -> StubResult:
                calls.append(container)
                return StubResult(container)

        return AsyncStub

    class Stub:
        def execute(self, *_args: Any, **_kwargs: Any) -> StubResult:
            calls.append(container)
            return StubResult(container)

    return Stub


@pytest.fixture
def define_pipeline(monkeypatch: pytest.MonkeyPatch) -> Callable[..., list[str]]:
    """Registers a pipeline of two stub containers for an interface; returns the list their calls are logged in."""
    manager = PipelineManager()
    monkeypatch.setattr(Container.managers, '_providers', {PipelineManager: lambda: manager})

    def _define(interface: type[Any], *, is_async: bool = False, service_class: type[Any] | None = None) -> list[str]:
        calls: list[str] = []

        if service_class is not None:
            monkeypatch.setattr(Container.services, '_providers', {interface: service_class})

        names = [f'stub-{uuid4().hex}', f'stub-{uuid4().hex}']

        for name in names:
            sub_container = SubContainer(name)
            sub_container.services.register(interface, _stub(name, calls, is_async=is_async))
            monkeypatch.setitem(Container.__sub_containers__, name, sub_container)
            manager.registry.register(name, sub_container)

        manager.define(interface, names)

        return calls

    return _define


def test_a_pipeline_service_from_the_container_is_not_kept_alive_by_it(
    define_pipeline: Callable[..., list[str]],
) -> None:
    calls = define_pipeline(DataQueryService, service_class=PipelineDataQueryService)

    interface: Any = DataQueryService
    service: Any = Container.services.get(interface)
    service.execute()
    reference = weakref.ref(service)
    del service
    gc.collect()

    assert len(calls) == 2
    assert reference() is None


def test_a_pipeline_service_created_directly_routes_to_its_pipeline(
    define_pipeline: Callable[..., list[str]],
) -> None:
    calls = define_pipeline(DataQueryService)

    result = PipelineDataQueryService().execute()

    assert result.container == calls[0]
    assert len(calls) == 2


@pytest.mark.parametrize(
    ('service_class', 'interface'),
    SYNC_SERVICES,
    ids=[service_class.__name__ for service_class, _ in SYNC_SERVICES],
)
def test_a_pipeline_service_runs_the_pipeline_of_its_interface(
    define_pipeline: Callable[..., list[str]], service_class: type[Any], interface: type[Any]
) -> None:
    calls = define_pipeline(interface, service_class=service_class)

    service: Any = Container.services.get(interface)
    result = service.execute()

    assert result.container == calls[0]
    assert len(calls) == 2


@pytest.mark.parametrize(
    ('service_class', 'interface'),
    ASYNC_SERVICES,
    ids=[service_class.__name__ for service_class, _ in ASYNC_SERVICES],
)
async def test_an_async_pipeline_service_runs_the_pipeline_of_its_interface(
    define_pipeline: Callable[..., list[str]], service_class: type[Any], interface: type[Any]
) -> None:
    calls = define_pipeline(interface, is_async=True, service_class=service_class)

    service: Any = Container.services.get(interface)
    result = await service.execute()

    assert result.container == calls[0]
    assert len(calls) == 2
