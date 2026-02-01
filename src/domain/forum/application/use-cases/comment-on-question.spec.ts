import { InMemoryQuestionsRepository } from "test/repositories/in-memory-questions-repository";
import { makeQuestion } from "test/factories/make-question";
import { InMemoryQuestionCommentsRepository } from "test/repositories/in-memory-question-comments-repository";
import { CommentOnQuestionUseCase } from "./comment-on-question";
import { InMemoryQuestionAttachmentsRepository } from "test/repositories/in-memory-question-attachments-repository";

let inMemoryQuestionsRepository: InMemoryQuestionsRepository;
let inMemoryQuestionAttachmentsRepository: InMemoryQuestionAttachmentsRepository;
let inMemoryQuestionCommentsRepository: InMemoryQuestionCommentsRepository;
let sut: CommentOnQuestionUseCase;

describe("Comment on question", () => {
	beforeEach(() => {
		inMemoryQuestionAttachmentsRepository =
			new InMemoryQuestionAttachmentsRepository();
		inMemoryQuestionsRepository = new InMemoryQuestionsRepository(
			inMemoryQuestionAttachmentsRepository
		);
		inMemoryQuestionCommentsRepository =
			new InMemoryQuestionCommentsRepository();

		sut = new CommentOnQuestionUseCase(
			//a ordem dos arg importa (tem q ser conforme a ordem descrita no use-case)
			inMemoryQuestionsRepository,
			inMemoryQuestionCommentsRepository
		);
	});

	it("should be able to create comment on question", async () => {
		//efeito cascata: antes de comentar uma questão, temos q cria-la.
		const question = makeQuestion();
		//salvar o efeito cascata no respectivo inMemoryRepository de teste
		await inMemoryQuestionsRepository.create(question);

		await sut.execute({
			content: "Comentário teste",
			questionId: question.id.toString(),
			authorId: question.authorId.toString(),
		});

		expect(inMemoryQuestionCommentsRepository.items[0].content).toEqual(
			"Comentário teste"
		);
	});
});
