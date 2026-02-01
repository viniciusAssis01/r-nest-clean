import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { InMemoryAnswerCommentsRepository } from "test/repositories/in-memory-answer-comments-repository";
import { DeleteAnswerCommentUseCase } from "./delete-answer-comment";
import { makeAnswerComment } from "test/factories/make-answer-comment";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error.ts";

let inMemoryAnswerCommentsRepository: InMemoryAnswerCommentsRepository;
let sut: DeleteAnswerCommentUseCase;

describe("Delete answer comment", () => {
	beforeEach(() => {
		inMemoryAnswerCommentsRepository = new InMemoryAnswerCommentsRepository();
		sut = new DeleteAnswerCommentUseCase(inMemoryAnswerCommentsRepository);
	});

	it("should be able to delete a answer comment", async () => {
		//efeito cascata: antes de buscar uma questão, temos q cria-la.
		const newAnswerComment = makeAnswerComment();
		//salvar a questão no inMemoryRepository repository de teste
		await inMemoryAnswerCommentsRepository.create(newAnswerComment);

		await sut.execute({
			authorId: newAnswerComment.authorId.toString(),
			answerCommentId: newAnswerComment.id.toString(),
		});

		expect(inMemoryAnswerCommentsRepository.items).toHaveLength(0);
	});

	it("should not be able to delete another user answer comment", async () => {
		//efeito cascata: antes de buscar uma questão, temos q cria-la.
		const newAnswerComment = makeAnswerComment({
			authorId: new UniqueEntityId("author-1"),
		});
		//salvar a questão no inMemoryRepository repository de teste
		await inMemoryAnswerCommentsRepository.create(newAnswerComment);

		const result = await sut.execute({
			answerCommentId: newAnswerComment.id.toString(),
			authorId: "author-2",
		});

		expect(result.isLeft()).toBe(true);
		expect(result.value).toBeInstanceOf(NotAllowedError);
	});
});
