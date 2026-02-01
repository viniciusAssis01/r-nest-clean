import { InMemoryAnswersRepository } from "test/repositories/in-memory-answers-repository";
import { makeAnswer } from "test/factories/make-answer";
import { FetchQuestionAnswersUseCase } from "./fetch-question-answers";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { InMemoryAnswerAttachmentsRepository } from "test/repositories/in-memory-answer-attachments-repository";

let inMemoryAnswerAttachmentsRepository: InMemoryAnswerAttachmentsRepository;
let inMemoryAnswersRepository: InMemoryAnswersRepository;
let sut: FetchQuestionAnswersUseCase;

describe("Fetch quest answers", () => {
	beforeEach(() => {
		inMemoryAnswerAttachmentsRepository =
			new InMemoryAnswerAttachmentsRepository();
		inMemoryAnswersRepository = new InMemoryAnswersRepository(
			inMemoryAnswerAttachmentsRepository
		);
		sut = new FetchQuestionAnswersUseCase(inMemoryAnswersRepository);
	});

	it("should be able to fetch question answers", async () => {
		//efeito cascata, vamos criar varias perguntas, mas no campo createdAt nos vamos passar a data manualmente (para podermos simular datas diferentes)
		await inMemoryAnswersRepository.create(
			makeAnswer({ questionId: new UniqueEntityId("question-1") })
		);
		await inMemoryAnswersRepository.create(
			makeAnswer({ questionId: new UniqueEntityId("question-1") })
		);
		await inMemoryAnswersRepository.create(
			makeAnswer({ questionId: new UniqueEntityId("question-1") })
		);

		const result = await sut.execute({
			questionId: "question-1",
			page: 1,
		});

		expect(result.value?.answers).toHaveLength(3);
	});

	it("should be able to fetch paginated question answers", async () => {
		//efeito cascata, vamos criar varias perguntas, mas no campo createdAt nos vamos passar a data manualmente (para podermos simular datas diferentes)
		for (let i = 1; i <= 22; i++) {
			//esse 22 é a quantidade de items, vamos criar 22 questões
			await inMemoryAnswersRepository.create(
				makeAnswer({ questionId: new UniqueEntityId("question-1") })
			);
		}

		const result = await sut.execute({
			questionId: "question-1",
			page: 2,
		});

		expect(result.value?.answers).toHaveLength(2);
	});
});
