import gc
import threading
import weakref
from typing import Any

import pytest

from amsdal_glue_core.containers import Container
from amsdal_glue_core.containers import DependencyContainer
from amsdal_glue_core.containers import Singleton


@pytest.fixture(autouse=True)
def _reset_container() -> None:
    Container.__sub_containers__.clear()


def switch_and_check(
    container_name: str,
    results: dict,
    execution_name: str,
    delay: float = 0.5,
    container_state: Any = None,
) -> None:
    if container_state is not None:
        Container.deserialize_state(container_state)

    with Container.switch(container_name):
        # Simulate context switch by yielding control
        threading.Event().wait(delay)
        results[execution_name] = Container.__current_container__


def test_container_switch_in_multithreading() -> None:
    Container.define_sub_container('cont-1')
    Container.define_sub_container('cont-2')
    results: dict[str, str] = {}

    thread_1 = threading.Thread(
        target=switch_and_check,
        args=('cont-1', results, 'thread_1'),
        kwargs={
            'delay': 0.5,
        },
    )
    thread_2 = threading.Thread(
        target=switch_and_check,
        args=('cont-2', results, 'thread_2'),
        kwargs={
            'delay': 1.0,
        },
    )

    thread_1.start()
    thread_2.start()

    thread_1.join()
    thread_2.join()

    assert results['thread_1'] == 'cont-1'
    assert results['thread_2'] == 'cont-2'


def test_container_switch_in_multiprocessing() -> None:
    import multiprocessing

    Container.define_sub_container('cont-1')
    Container.define_sub_container('cont-2')

    manager = multiprocessing.Manager()
    shared_dict = manager.dict()
    container_state = Container.serialize_state()

    process_1 = multiprocessing.Process(
        target=switch_and_check,
        args=('cont-1', shared_dict, 'process_1'),
        kwargs={
            'delay': 0.5,
            'container_state': container_state,
        },
    )
    process_2 = multiprocessing.Process(
        target=switch_and_check,
        args=('cont-2', shared_dict, 'process_2'),
        kwargs={
            'delay': 1.0,
            'container_state': container_state,
        },
    )

    process_1.start()
    process_2.start()

    process_1.join()
    process_2.join()

    assert shared_dict['process_1'] == 'cont-1'
    assert shared_dict['process_2'] == 'cont-2'


class _Interface: ...


class _Provider(_Interface): ...


class _OtherProvider(_Interface): ...


def test_get_does_not_keep_the_instance_it_returns() -> None:
    container = DependencyContainer()
    container.register(_Interface, _Provider)

    instance = container.get(_Interface)
    reference = weakref.ref(instance)
    del instance
    gc.collect()

    assert reference() is None


def test_get_returns_a_new_instance_of_a_plain_provider_and_the_same_one_of_a_singleton() -> None:
    container = DependencyContainer()
    container.register(_Interface, _Provider)

    assert container.get(_Interface) is not container.get(_Interface)

    container.register(_Interface, Singleton(_Provider))

    assert container.get(_Interface) is container.get(_Interface)


def test_get_fills_nothing_in_resolved() -> None:
    container = DependencyContainer()
    container.register(_Interface, _Provider)

    container.get(_Interface)

    assert container._resolved == {}  # noqa: SLF001


def test_get_of_an_unregistered_dependency_raises() -> None:
    with pytest.raises(ValueError, match='No provider for'):
        DependencyContainer().get(_Interface)


def test_singleton_exposes_the_wrapped_class() -> None:
    assert Singleton(_Provider).cls is _Provider


def test_get_dependency_type_is_deprecated() -> None:
    container = DependencyContainer()
    container.register(_Interface, _Provider)

    with pytest.warns(DeprecationWarning, match='amsdal-glue-core 0.3.0'):
        container.get_dependency_type(_Provider())


def test_get_dependency_type_of_a_plain_provider() -> None:
    container = DependencyContainer()
    container.register(_Interface, _Provider)

    with pytest.warns(DeprecationWarning):
        assert container.get_dependency_type(container.get(_Interface)) is _Interface


def test_get_dependency_type_of_a_singleton_provider() -> None:
    container = DependencyContainer()
    container.register(_Interface, Singleton(_Provider))

    with pytest.warns(DeprecationWarning):
        assert container.get_dependency_type(container.get(_Interface)) is _Interface


def test_get_dependency_type_of_an_unregistered_class_raises() -> None:
    container = DependencyContainer()
    container.register(_Interface, _Provider)

    with pytest.warns(DeprecationWarning), pytest.raises(ValueError, match='No dependency type for'):
        container.get_dependency_type(_OtherProvider())
