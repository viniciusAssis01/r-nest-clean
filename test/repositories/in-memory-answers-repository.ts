import { DomainEvents } from "@/core/events/domain-events";
import { IPaginationParams } from "@/core/repositories/pagination-params";
import { AnswerAttachmentsRepository } from "@/domain/forum/application/repositories/answer-attachments-repository";
import { AnswerRepository } from "@/domain/forum/application/repositories/answers-repository";
import { Answer } from "@/domain/forum/enterprise/entities/answer";

export class InMemoryAnswersRepository implements AnswerRepository {
	public items: Answer[] = [];

	constructor(
		private answerAttachmentsRepository: AnswerAttachmentsRepository,
	) {}

	async create(answer: Answer) {
		this.items.push(answer);

		//ao criar a answer, tbm vamos criar o attachment
		await this.answerAttachmentsRepository.createMany(
			answer.attachments.getItems(),
		);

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

		this.items[answerIndex] = answer;

		await this.answerAttachmentsRepository.createMany(
			answer.attachments.getNewItems(),
		);

		await this.answerAttachmentsRepository.deleteMany(
			answer.attachments.getRemovedItems(),
		);

		DomainEvents.dispatchEventsForAggregate(answer.id);
	}

	async findManyByQuestionId(questionId: string, { page }: IPaginationParams) {
		const answers = this.items
			.filter((item) => item.questionId.toString() == questionId)
			.slice((page - 1) * 20, page * 20);

		return answers;
	}
}
