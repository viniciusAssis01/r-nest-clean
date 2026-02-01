import { InMemoryQuestionsRepository } from "test/repositories/in-memory-questions-repository";
import { FetchRecentQuestionsUseCase } from "./fetch-recent-question";
import { makeQuestion } from "test/factories/make-question";
import { InMemoryQuestionAttachmentsRepository } from "test/repositories/in-memory-question-attachments-repository";

let inMemoryQuestionAttachmentsRepository: InMemoryQuestionAttachmentsRepository;
let inMemoryQuestionsRepository: InMemoryQuestionsRepository;
let sut: FetchRecentQuestionsUseCase;

describe("Fetch recent questions", () => {
	beforeEach(() => {
		inMemoryQuestionAttachmentsRepository =
			new InMemoryQuestionAttachmentsRepository();
		inMemoryQuestionsRepository = new InMemoryQuestionsRepository(
			inMemoryQuestionAttachmentsRepository
		);
		sut = new FetchRecentQuestionsUseCase(inMemoryQuestionsRepository);
	});

	it("should be able to fetch recent questions", async () => {
		//efeito cascata, vamos criar varias perguntas, mas no campo createdAt nos vamos passar a data manualmente (para podermos simular datas diferentes)
		await inMemoryQuestionsRepository.create(
			makeQuestion({ createdAt: new Date(2022, 0, 20) }) // 0 representa janeiro (mas no browser, o 1 q representa janeiro. ja vimos isso)
		);
		await inMemoryQuestionsRepository.create(
			makeQuestion({ createdAt: new Date(2022, 0, 18) })
		);
		await inMemoryQuestionsRepository.create(
			makeQuestion({ createdAt: new Date(2022, 0, 23) })
		);

		const result = await sut.execute({
			page: 1,
		});

		expect(result.value?.questions).toEqual([
			expect.objectContaining({ createdAt: new Date(2022, 0, 23) }),
			expect.objectContaining({ createdAt: new Date(2022, 0, 20) }),
			expect.objectContaining({ createdAt: new Date(2022, 0, 18) }),
		]);
	});

	it("should be able to fetch paginated recent questions", async () => {
		//efeito cascata, vamos criar varias perguntas, mas no campo createdAt nos vamos passar a data manualmente (para podermos simular datas diferentes)
		for (let i = 1; i <= 22; i++) {
			//esse 22 é a quantidade de items, vamos criar 22 questões
			await inMemoryQuestionsRepository.create(makeQuestion());
		}

		const result = await sut.execute({
			page: 2,
		});

		expect(result.value?.questions).toHaveLength(2);
	});
});
