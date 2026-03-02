import { InMemoryAnswersRepository } from "test/repositories/in-memory-answers-repository";
import { makeAnswer } from "test/factories/make-answer";
import { EditAnswerUseCase } from "./edit-answer";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error.ts";
import { InMemoryAnswerAttachmentsRepository } from "test/repositories/in-memory-answer-attachments-repository";
import { makeAnswerAttachment } from "test/factories/make-answer-attachment";

let inMemoryAnswerAttachmentsRepository: InMemoryAnswerAttachmentsRepository;
let inMemoryAnswersRepository: InMemoryAnswersRepository;
let sut: EditAnswerUseCase;

describe("Edit Answer", () => {
	beforeEach(() => {
		inMemoryAnswerAttachmentsRepository =
			new InMemoryAnswerAttachmentsRepository();
		inMemoryAnswersRepository = new InMemoryAnswersRepository(
			inMemoryAnswerAttachmentsRepository,
		);
		sut = new EditAnswerUseCase(
			inMemoryAnswersRepository,
			inMemoryAnswerAttachmentsRepository,
		);
	});

	it("should be able to edit a answer", async () => {
		//efeito cascata: antes de buscar uma questão, temos q cria-la.
		const newAnswer = makeAnswer(
			{
				authorId: new UniqueEntityId("author-1"),
			},
			new UniqueEntityId("answer-1"),
		);
		//salvar a questão no inMemoryRepository repository de teste
		await inMemoryAnswersRepository.create(newAnswer);

		inMemoryAnswerAttachmentsRepository.items.push(
			makeAnswerAttachment({
				answerId: newAnswer.id,
				attachmentId: new UniqueEntityId("1"),
			}),
			makeAnswerAttachment({
				answerId: newAnswer.id,
				attachmentId: new UniqueEntityId("2"),
			}),
		);

		await sut.execute({
			answerId: newAnswer.id.toString(),
			authorId: "author-1",
			content: "conteúdo teste",
			attachmentIds: ["1", "3"],
		});

		expect(inMemoryAnswersRepository.items[0]).toMatchObject({
			content: "conteúdo teste",
		});
		expect(
			inMemoryAnswersRepository.items[0].attachments.currentItems,
		).toHaveLength(2);
		expect(inMemoryAnswersRepository.items[0].attachments.currentItems).toEqual(
			[
				expect.objectContaining({ attachmentId: new UniqueEntityId("1") }),
				expect.objectContaining({ attachmentId: new UniqueEntityId("3") }),
			],
		);
	});

	it("should not be able to edit a answer from another user", async () => {
		//efeito cascata: antes de buscar uma questão, temos q cria-la.
		const newAnswer = makeAnswer(
			{
				authorId: new UniqueEntityId("author-1"),
			},
			new UniqueEntityId("answer-1"),
		);
		//salvar a questão no inMemoryRepository repository de teste
		await inMemoryAnswersRepository.create(newAnswer);

		const result = await sut.execute({
			answerId: newAnswer.id.toString(),
			authorId: "author-2",
			content: "editei o conteúdo da resposta",
			attachmentIds: [],
		});

		expect(result.isLeft()).toBe(true);
		expect(result.value).toBeInstanceOf(NotAllowedError);
	});

	it("should sync new and removed attachments when editing a answer", async () => {
		const newAnswer = makeAnswer(
			{
				authorId: new UniqueEntityId("author-1"),
			},
			new UniqueEntityId("question-1"),
		);

		await inMemoryAnswersRepository.create(newAnswer);

		inMemoryAnswerAttachmentsRepository.items.push(
			makeAnswerAttachment({
				answerId: newAnswer.id,
				attachmentId: new UniqueEntityId("1"),
			}),
			makeAnswerAttachment({
				answerId: newAnswer.id,
				attachmentId: new UniqueEntityId("2"),
			}),
		);

		//estamos editando a questão, passando agora como id dos anexos o id 1 e 3. então precisamos remover o anexo de id 2 e adicionar o de id 3
		const result = await sut.execute({
			answerId: newAnswer.id.toString(),
			authorId: "author-1",
			content: "Conteúdo teste",
			attachmentIds: ["1", "3"],
		});

		expect(result.isRight()).toBe(true);
		expect(inMemoryAnswerAttachmentsRepository.items).toHaveLength(2); //é para ter 2 pois inicialmente criamos o attachment 1 e 2, depois alteramos para 1 e 3; ou seja, esperamos q lá no nosso repositorio ñ tenhamos mais o attachment 2, e sim só o 1 e o 3
		expect(inMemoryAnswerAttachmentsRepository.items).toEqual(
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
