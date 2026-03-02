import { DomainEvents } from "@/core/events/domain-events";
import { IPaginationParams } from "@/core/repositories/pagination-params";
import { QuestionAttachmentsRepository } from "@/domain/forum/application/repositories/question-attachments-repository";
import { QuestionsRepository } from "@/domain/forum/application/repositories/questions-repository";
import { Question } from "@/domain/forum/enterprise/entities/question";

export class InMemoryQuestionsRepository implements QuestionsRepository {
	public items: Question[] = [];

	constructor(
		private questionAttachmentRepository: QuestionAttachmentsRepository,
	) {}

	async create(question: Question) {
		this.items.push(question);

		await this.questionAttachmentRepository.createMany(
			question.attachments.getItems(),
		);

		DomainEvents.dispatchEventsForAggregate(question.id);
	}

	async findBySlug(slug: string) {
		const question = this.items.find((item) => item.slug.value == slug);

		if (!question) {
			return null;
		}

		return question;
	}

	async findById(id: string) {
		const question = this.items.find((item) => item.id.toString() == id);

		if (!question) {
			return null;
		}

		return question;
	}

	async delete(question: Question): Promise<void> {
		const itemIndex = this.items.findIndex((item) => item.id == question.id);

		this.items.splice(itemIndex, 1);

		this.questionAttachmentRepository.deleteManyByQuestionId(
			question.id.toString(),
		);
	}

	async save(question: Question): Promise<void> {
		const itemIndex = this.items.findIndex((item) => item.id == question.id);

		this.items[itemIndex] = question;

		await this.questionAttachmentRepository.createMany(
			question.attachments.getNewItems(),
		);

		await this.questionAttachmentRepository.deleteMany(
			question.attachments.getRemovedItems(),
		);

		DomainEvents.dispatchEventsForAggregate(question.id);
	}

	async findManyRecent({ page }: IPaginationParams) {
		//basicamente estamos retornando a diferença entre 2 os items (q representa uma questão), representado por "a" e "b".
		//  para ordernar as perguntas precisamos pegar algum campo da questão (createdAt, q é do tipo Date) > e nisso vamos comparar (subtrair) esses campos (como vamos subtrair transformamos essa string em segundos [imagine segundos do inico do dia até o horario marcado em createdAt]) > a diferença q retornar desse calculo é o q vai dizer para o sort() se o item b fica acima ou abaixo do item a
		const questions = this.items
			.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
			.slice((page - 1) * 20, page * 20);

		return questions;
	}
}
