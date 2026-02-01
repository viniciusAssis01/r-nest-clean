import { InMemoryAnswersRepository } from "test/repositories/in-memory-answers-repository";
import { InMemoryAnswerCommentsRepository } from "test/repositories/in-memory-answer-comments-repository";
import { CommentOnAnswerUseCase } from "./comment-on-answer";
import { makeAnswer } from "test/factories/make-answer";
import { InMemoryAnswerAttachmentsRepository } from "test/repositories/in-memory-answer-attachments-repository";

let inMemoryAnswersRepository: InMemoryAnswersRepository;
let inMemoryAnswerAttachmentsRepository: InMemoryAnswerAttachmentsRepository;
let inMemoryAnswerCommentsRepository: InMemoryAnswerCommentsRepository;
let sut: CommentOnAnswerUseCase;

describe("Comment on question", () => {
	beforeEach(() => {
		inMemoryAnswerAttachmentsRepository =
			new InMemoryAnswerAttachmentsRepository();
		inMemoryAnswersRepository = new InMemoryAnswersRepository(
			inMemoryAnswerAttachmentsRepository,
		);
		inMemoryAnswerCommentsRepository = new InMemoryAnswerCommentsRepository();
		sut = new CommentOnAnswerUseCase(
			//a ordem dos arg importa (tem q ser conforme a ordem descrita no use-case)
			inMemoryAnswersRepository,
			inMemoryAnswerCommentsRepository,
		);
	});

	it("should be able to create comment on question", async () => {
		//efeito cascata: antes de comentar uma questão, temos q cria-la.
		const answer = makeAnswer();
		//salvar o efeito cascata no respectivo inMemoryRepository de teste
		await inMemoryAnswersRepository.create(answer);

		await sut.execute({
			content: "Comentário teste",
			answerId: answer.id.toString(),
			authorId: answer.authorId.toString(),
		});

		expect(inMemoryAnswerCommentsRepository.items[0].content).toEqual(
			"Comentário teste",
		);
	});
});
