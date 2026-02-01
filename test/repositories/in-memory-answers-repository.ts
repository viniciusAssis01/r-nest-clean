import { DomainEvents } from "@/core/events/domain-events";
import { IPaginationParams } from "@/core/repositories/pagination-params";
import { IAnswerAttachmentsRepository } from "@/domain/forum/application/repositories/answer-attachments-repository";
import { IAnswerRepository } from "@/domain/forum/application/repositories/answers-repository";
import { Answer } from "@/domain/forum/enterprise/entities/answer";

export class InMemoryAnswersRepository implements IAnswerRepository {
	public items: Answer[] = [];

	constructor(
		private answerAttachmentsRepository: IAnswerAttachmentsRepository
	) {}

	async create(answer: Answer) {
		this.items.push(answer);

		DomainEvents.dispatchEventsForAggregate(answer.id);
	}
	async findById(id: string) {
		const answer = this.items.find((item) => item.id.toString() == id);

		if (!answer) {
			throw new Error("Answer not found.");
		}

		return answer;
	}

	async delete(answer: Answer) {
		const answerIndex = this.items.findIndex((item) => item.id == answer.id);

		this.items.splice(answerIndex, 1);

		this.answerAttachmentsRepository.deleteManyByAnswerId(answer.id.toString());
	}

	async save(answer: Answer) {
		const answerIndex = this.items.findIndex((item) => item.id == answer.id);

		/* 	if (!answerIndex) {
			throw new Error("Answer not found.");
		} */

		this.items[answerIndex] = answer;

		DomainEvents.dispatchEventsForAggregate(answer.id);
	}

	async findManyByQuestionId(questionId: string, { page }: IPaginationParams) {
		const answers = this.items
			.filter((item) => item.questionId.toString() == questionId)
			.slice((page - 1) * 20, page * 20);

		return answers;
	}
}
