import { InMemoryQuestionCommentsRepository } from "test/repositories/in-memory-question-comments-repository";
import { FetchQuestionCommentsUseCase } from "./fetch-question-comments";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { makeQuestionComment } from "test/factories/make-question-comment";

let inMemoryQuestionCommentsRepository: InMemoryQuestionCommentsRepository;
let sut: FetchQuestionCommentsUseCase;

describe("Fetch question comments", () => {
	beforeEach(() => {
		inMemoryQuestionCommentsRepository =
			new InMemoryQuestionCommentsRepository();
		sut = new FetchQuestionCommentsUseCase(inMemoryQuestionCommentsRepository);
	});

	it("should be able to fetch question comments", async () => {
		//efeito cascata, vamos criar varias perguntas, mas no campo createdAt nos vamos passar a data manualmente (para podermos simular datas diferentes)
		await inMemoryQuestionCommentsRepository.create(
			makeQuestionComment({ questionId: new UniqueEntityId("question-1") })
		);
		await inMemoryQuestionCommentsRepository.create(
			makeQuestionComment({ questionId: new UniqueEntityId("question-1") })
		);
		await inMemoryQuestionCommentsRepository.create(
			makeQuestionComment({ questionId: new UniqueEntityId("question-1") })
		);

		const result = await sut.execute({
			questionId: "question-1",
			page: 1,
		});

		expect(result.value?.questionComments).toHaveLength(3);
	});

	it("should be able to fetch paginated question comments", async () => {
		//efeito cascata, vamos criar varias perguntas, mas no campo createdAt nos vamos passar a data manualmente (para podermos simular datas diferentes)
		for (let i = 1; i <= 22; i++) {
			//esse 22 é a quantidade de items, vamos criar 22 questões
			await inMemoryQuestionCommentsRepository.create(
				makeQuestionComment({ questionId: new UniqueEntityId("question-1") })
			);
		}

		const result = await sut.execute({
			questionId: "question-1",
			page: 2,
		});

		expect(result.value?.questionComments).toHaveLength(2);
	});
});
