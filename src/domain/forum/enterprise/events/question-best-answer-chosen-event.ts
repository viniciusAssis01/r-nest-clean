import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { DomainEvent } from "@/core/events/domain-event";
import { Question } from "../entities/question";

export class QuestionBestAnswerChosenEvent implements DomainEvent {
	public occurredAt: Date;

	constructor(
		public question: Question,
		public bestAnswerId: UniqueEntityId,
	) {
		this.occurredAt = new Date();
		//nesse evento vamos anotar a questão, o id da melhor resposta
		this.question = question;
		this.bestAnswerId = bestAnswerId;
	}

	getAggregateId(): UniqueEntityId {
		return this.question.id;
	}
}
