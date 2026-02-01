import { makeQuestion } from "test/factories/make-question";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { InMemoryQuestionCommentsRepository } from "test/repositories/in-memory-question-comments-repository";
import { DeleteQuestionCommentUseCase } from "./delete-question-comment";
import { makeQuestionComment } from "test/factories/make-question-comment";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error.ts";

let inMemoryQuestionCommentsRepository: InMemoryQuestionCommentsRepository;
let sut: DeleteQuestionCommentUseCase;

describe("Delete Question comment", () => {
	beforeEach(() => {
		inMemoryQuestionCommentsRepository =
			new InMemoryQuestionCommentsRepository();
		sut = new DeleteQuestionCommentUseCase(inMemoryQuestionCommentsRepository);
	});

	it("should be able to delete a question comment", async () => {
		//efeito cascata: antes de buscar uma questão, temos q cria-la.
		const newQuestionComment = makeQuestionComment();
		//salvar a questão no inMemoryRepository repository de teste
		await inMemoryQuestionCommentsRepository.create(newQuestionComment);

		await sut.execute({
			authorId: newQuestionComment.authorId.toString(),
			questionCommentId: newQuestionComment.id.toString(),
		});

		expect(inMemoryQuestionCommentsRepository.items).toHaveLength(0);
	});

	it("should not be able to delete another user question comment", async () => {
		//efeito cascata: antes de buscar uma questão, temos q cria-la.
		const newQuestionComment = makeQuestionComment({
			authorId: new UniqueEntityId("author-1"),
		});
		//salvar a questão no inMemoryRepository repository de teste
		await inMemoryQuestionCommentsRepository.create(newQuestionComment);

		const result = await sut.execute({
			questionCommentId: newQuestionComment.id.toString(),
			authorId: "author-2",
		});

		expect(result.isLeft()).toBe(true);
		expect(result.value).toBeInstanceOf(NotAllowedError);
	});
});
