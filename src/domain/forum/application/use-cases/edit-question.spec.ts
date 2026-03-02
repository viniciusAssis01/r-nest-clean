import { InMemoryQuestionAttachmentsRepository } from "./../../../../../test/repositories/in-memory-question-attachments-repository";
import { InMemoryQuestionsRepository } from "test/repositories/in-memory-questions-repository";
import { makeQuestion } from "test/factories/make-question";
import { EditQuestionUseCase } from "./edit-question";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error.ts";
import { makeQuestionAttachment } from "test/factories/make-question-attachment";

let inMemoryQuestionsRepository: InMemoryQuestionsRepository;
let inMemoryQuestionAttachmentsRepository: InMemoryQuestionAttachmentsRepository;
let sut: EditQuestionUseCase;

describe("Edit Question", () => {
	beforeEach(() => {
		inMemoryQuestionAttachmentsRepository =
			new InMemoryQuestionAttachmentsRepository();

		inMemoryQuestionsRepository = new InMemoryQuestionsRepository(
			inMemoryQuestionAttachmentsRepository,
		);

		sut = new EditQuestionUseCase(
			inMemoryQuestionsRepository,
			inMemoryQuestionAttachmentsRepository,
		);
	});

	it("should be able to edit a question", async () => {
		//efeito cascata: antes de buscar uma questão, temos q cria-la.
		const newQuestion = makeQuestion(
			{
				authorId: new UniqueEntityId("author-1"),
			},
			new UniqueEntityId("question-1"),
		);
		//salvar a questão no inMemoryRepository repository de teste
		await inMemoryQuestionsRepository.create(newQuestion);

		//pre-populando o repositório, falando q a questão newQuestion foi criada com os 2 seguintes anexos
		inMemoryQuestionAttachmentsRepository.items.push(
			makeQuestionAttachment({
				questionId: newQuestion.id,
				attachmentId: new UniqueEntityId("1"),
			}),
			makeQuestionAttachment({
				questionId: newQuestion.id,
				attachmentId: new UniqueEntityId("2"),
			}),
		);

		//estamos editando a questão, passando agora como id dos anexos o id 1 e 3. então precisamos remover o anexo de id 2 e adicionar o de id 3
		await sut.execute({
			questionId: newQuestion.id.toString(),
			authorId: "author-1",
			content: "editei o conteúdo da pergunta",
			title: "titulo da pergunta editado",
			attachmentIds: ["1", "3"],
		});

		expect(inMemoryQuestionsRepository.items[0]).toMatchObject({
			title: "titulo da pergunta editado",
			content: "editei o conteúdo da pergunta",
		});
		expect(
			inMemoryQuestionsRepository.items[0].attachments.currentItems,
		).toHaveLength(2);
		expect(
			inMemoryQuestionsRepository.items[0].attachments.currentItems,
		).toEqual([
			expect.objectContaining({ attachmentId: new UniqueEntityId("1") }),
			expect.objectContaining({ attachmentId: new UniqueEntityId("3") }),
		]);
	});

	it("should not be able to edit a question from another user", async () => {
		//efeito cascata: antes de buscar uma questão, temos q cria-la.
		const newQuestion = makeQuestion(
			{
				authorId: new UniqueEntityId("author-1"),
			},
			new UniqueEntityId("question-1"),
		);
		//salvar a questão no inMemoryRepository repository de teste
		await inMemoryQuestionsRepository.create(newQuestion);

		const result = await sut.execute({
			questionId: newQuestion.id.toString(),
			authorId: "author-2",
			content: "editei o conteúdo da pergunta",
			title: "titulo da pergunta editado",
			attachmentIds: [],
		});

		expect(result.isLeft()).toBe(true);
		expect(result.value).toBeInstanceOf(NotAllowedError);
	});

	it("should sync new and remove attachments when editing a question", async () => {
		//efeito cascata: antes de buscar uma questão, temos q cria-la.
		const newQuestion = makeQuestion(
			{
				authorId: new UniqueEntityId("author-1"),
			},
			new UniqueEntityId("question-1"),
		);
		//salvar a questão no inMemoryRepository repository de teste
		await inMemoryQuestionsRepository.create(newQuestion);

		//pre-populando o repositório, falando q a questão newQuestion foi criada com os 2 seguintes anexos
		inMemoryQuestionAttachmentsRepository.items.push(
			makeQuestionAttachment({
				questionId: newQuestion.id,
				attachmentId: new UniqueEntityId("1"),
			}),
			makeQuestionAttachment({
				questionId: newQuestion.id,
				attachmentId: new UniqueEntityId("2"),
			}),
		);

		//estamos editando a questão, passando agora como id dos anexos o id 1 e 3. então precisamos remover o anexo de id 2 e adicionar o de id 3
		const result = await sut.execute({
			questionId: newQuestion.id.toString(),
			authorId: "author-1",
			content: "editei o conteúdo da pergunta",
			title: "titulo da pergunta editado",
			attachmentIds: ["1", "3"],
		});

		expect(result.isRight()).toBe(true);
		expect(inMemoryQuestionAttachmentsRepository.items).toHaveLength(2); //é para ter 2 pois inicialmente criamos o attachment 1 e 2, depois alteramos para 1 e 3; ou seja, esperamos q lá no nosso repositorio ñ tenhamos mais o attachment 2, e sim só o 1 e o 3
		expect(inMemoryQuestionAttachmentsRepository.items).toEqual(
			expect.arrayContaining([
				expect.objectContaining({
					attachmentId: new UniqueEntityId("1"),
				}),
				expect.objectContaining({
					attachmentId: new UniqueEntityId("3"),
				}),
			]),
		);
	});
});
