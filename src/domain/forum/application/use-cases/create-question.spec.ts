import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { CreateQuestionUseCase } from "./create-question";
import { InMemoryQuestionsRepository } from "test/repositories/in-memory-questions-repository";
import { InMemoryQuestionAttachmentsRepository } from "test/repositories/in-memory-question-attachments-repository";

let inMemoryQuestionsRepository: InMemoryQuestionsRepository;
let inMemoryQuestionsAttachmentsRepository: InMemoryQuestionAttachmentsRepository;
let sut: CreateQuestionUseCase;

describe("Create question", () => {
	beforeEach(() => {
		//automatizando o processo de instancia as classes repositorio e o use-case
		inMemoryQuestionsAttachmentsRepository =
			new InMemoryQuestionAttachmentsRepository();
		inMemoryQuestionsRepository = new InMemoryQuestionsRepository(
			inMemoryQuestionsAttachmentsRepository
		);
		sut = new CreateQuestionUseCase(inMemoryQuestionsRepository);
	});

	it("should be able to create a question", async () => {
		//criando a questão
		const result = await sut.execute({
			authorId: "1",
			content: "Nova pergunta",
			title: "Contéudo da pergunta",
			attachmentsIds: ["1", "2"],
		});

		expect(result.isRight()).toBe(true);
		//como agora temos um repository, podemos valida-lo q dentro dele tenha um item salvo
		expect(inMemoryQuestionsRepository.items[0]).toEqual(
			result.value?.question
		);
		expect(
			inMemoryQuestionsRepository.items[0].attachments.currentItems
		).toHaveLength(2);
		expect(
			inMemoryQuestionsRepository.items[0].attachments.currentItems
		).toEqual([
			expect.objectContaining({ attachmentId: new UniqueEntityId("1") }),
			expect.objectContaining({ attachmentId: new UniqueEntityId("2") }),
		]);
	});
});
