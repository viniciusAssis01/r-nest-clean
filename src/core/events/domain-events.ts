import { AggregateRoot } from "../entities/aggregate-root";
import { UniqueEntityId } from "../entities/unique-entity-id";
import { DomainEvent } from "./domain-event";

type DomainEventCallback = (event: unknown) => void;

export class DomainEvents {
	//basicamente é um obj que representa o subscriber (qual evento/ação devemos ouvir/acontecer para dispararmos algo)
	//record no ts cria um obj tipado | chave é uma string q nomeia o evento | DomainEventCallback sao os subscribes (cada evento pode ter vários subscribers [disparar varias funções])
	private static handlersMap: Record<string, DomainEventCallback[]> = {};
	//a estrutura de dados array: guarda as inf de quais entidades ou agregados possui eventos pendentes.
	//lembra q ao publicar evento há a propriedade ready:false, pra falar q um evento ocorreu mas q ainda ñ está pronto. (evento/ação ocorreu, mas ainda ñ está pronto para ser enviado ao subscriber)
	private static markedAggregates: AggregateRoot<unknown>[] = [];

	public static markAggregateForDispatch(aggregate: AggregateRoot<unknown>) {
		const aggregateFound = !!this.findMarkedAggregateByID(aggregate.id);

		if (!aggregateFound) {
			this.markedAggregates.push(aggregate);
		}
	}

	//método q vai disparar a reação ao evento/ação (vai ser chamado pelo DB)
	private static dispatchAggregateEvents(aggregate: AggregateRoot<unknown>) {
		aggregate.domainEvents.forEach((event: DomainEvent) =>
			this.dispatch(event),
		);
	}

	private static removeAggregateFromMarkedDispatchList(
		aggregate: AggregateRoot<unknown>,
	) {
		const index = this.markedAggregates.findIndex((a) => a.equals(aggregate));

		this.markedAggregates.splice(index, 1);
	}

	private static findMarkedAggregateByID(
		id: UniqueEntityId,
	): AggregateRoot<unknown> | undefined {
		return this.markedAggregates.find((aggregate) => aggregate.id.equals(id));
	}

	public static dispatchEventsForAggregate(id: UniqueEntityId) {
		const aggregate = this.findMarkedAggregateByID(id);

		if (aggregate) {
			this.dispatchAggregateEvents(aggregate);
			aggregate.clearEvents();
			this.removeAggregateFromMarkedDispatchList(aggregate);
		}
	}

	//registra um subscriber
	public static register(
		callback: DomainEventCallback,
		eventClassName: string,
	) {
		const wasEventRegisteredBefore = eventClassName in this.handlersMap;

		if (!wasEventRegisteredBefore) {
			this.handlersMap[eventClassName] = [];
		}

		this.handlersMap[eventClassName].push(callback);
	}

	public static clearHandlers() {
		this.handlersMap = {};
	}

	public static clearMarkedAggregates() {
		this.markedAggregates = [];
	}

	private static dispatch(event: DomainEvent) {
		const eventClassName: string = event.constructor.name;

		const isEventRegistered = eventClassName in this.handlersMap;

		if (isEventRegistered) {
			const handlers = this.handlersMap[eventClassName];

			for (const handler of handlers) {
				handler(event);
			}
		}
	}
}
