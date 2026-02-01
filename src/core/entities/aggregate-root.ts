import { DomainEvent } from "../events/domain-event";
import { DomainEvents } from "../events/domain-events";
import { Entity } from "./entity";

export abstract class AggregateRoot<Props> extends Entity<Props> {
	//queremos q todo agregado tenha uma forma de anotar dentro dele os eventos q aqle agregado disparou
	private _domainEvents: DomainEvent[] = [];

	get domainEvents(): DomainEvent[] {
		return this._domainEvents;
	}
	//vamos criar um método protegido (q é diferente do privado), pois só pode ser chamado a partir das subclasses herdadas dessa classe AggregateRoot
	protected addDomainEvent(domainEvent: DomainEvent): void {
		//esse é o método q vamos utilizar para pré disparar os eventos. é "pré" pq escrevemos q aqle evento existe, mas com a propreidade "ready: false". ele só é realmente disparado qndo o evento é salvo no DB
		this._domainEvents.push(domainEvent);
		DomainEvents.markAggregateForDispatch(this);
	}

	public clearEvents() {
		//método para limpar os eventos de domínio. pois apos disparar os eventos (DomainEvents.dispatchEventsForAggregate), queremos q ñ fique mais nenhum evento (pois eles ja foram enviados)
		this._domainEvents = [];
	}
}
