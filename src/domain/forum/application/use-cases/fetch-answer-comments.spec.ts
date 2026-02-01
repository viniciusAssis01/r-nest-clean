import { InMemoryAnswerCommentsRepository } from "test/repositories/in-memory-answer-comments-repository";
import { FetchAnswerCommentsUseCase } from "./fetch-answer-comments";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { makeAnswerComment } from "test/factories/make-answer-comment";

let inMemoryAnswerCommentsRepository: InMemoryAnswerCommentsRepository;
let sut: FetchAnswerCommentsUseCase;

describe("Fetch answer comments", () => {
	beforeEach(() => {
		inMemoryAnswerCommentsRepository = new InMemoryAnswerCommentsRepository();
		sut = new FetchAnswerCommentsUseCase(inMemoryAnswerCommentsRepository);
	});

	it("should be able to fetch answer comments", async () => {
		//efeito cascata, vamos criar varias perguntas, mas no campo createdAt nos vamos passar a data manualmente (para podermos simular datas diferentes)
		await inMemoryAnswerCommentsRepository.create(
			makeAnswerComment({ answerId: new UniqueEntityId("answer-1") })
		);
		await inMemoryAnswerCommentsRepository.create(
			makeAnswerComment({ answerId: new UniqueEntityId("answer-1") })
		);
		await inMemoryAnswerCommentsRepository.create(
			makeAnswerComment({ answerId: new UniqueEntityId("answer-1") })
		);

		const result = await sut.execute({
			answerId: "answer-1",
			page: 1,
		});

		expect(result.isRight()).toBe(true);
		expect(result.value?.answerComments).toHaveLength(3);
	});

	it("should be able to fetch paginated answer comments", async () => {
		//efeito cascata, vamos criar varias perguntas, mas no campo createdAt nos vamos passar a data manualmente (para podermos simular datas diferentes)
		for (let i = 1; i <= 22; i++) {
			//esse 22 é a quantidade de items, vamos criar 22 questões
			await inMemoryAnswerCommentsRepository.create(
				makeAnswerComment({ answerId: new UniqueEntityId("answer-1") })
			);
		}

		const result = await sut.execute({
			answerId: "answer-1",
			page: 2,
		});

		expect(result.value?.answerComments).toHaveLength(2);
	});
});
