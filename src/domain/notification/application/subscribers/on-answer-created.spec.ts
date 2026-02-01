import { InMemoryQuestionsRepository } from "./../../../../../test/repositories/in-memory-questions-repository";
import { makeAnswer } from "test/factories/make-answer";
import { OnAnswerCreated } from "./on-answer-created";
import { InMemoryAnswersRepository } from "test/repositories/in-memory-answers-repository";
import { InMemoryAnswerAttachmentsRepository } from "test/repositories/in-memory-answer-attachments-repository";
import { InMemoryQuestionAttachmentsRepository } from "test/repositories/in-memory-question-attachments-repository";
import {
	ISendNotificationUseCaseRequest,
	ISendNotificationUseCaseResponse,
	SendNotificationUseCase,
} from "../use-cases/send-notification";
import { InMemoryNotificationsRepository } from "test/repositories/in-memory-notifications-repository";
import { makeQuestion } from "test/factories/make-question";
import { MockInstance } from "vitest";
import { waitFor } from "test/utils/wait-for";

let inMemoryQuestionAttachmentRepository: InMemoryQuestionAttachmentsRepository;
let inMemoryQuestionsRepository: InMemoryQuestionsRepository;

let inMemoryAnswersRepository: InMemoryAnswersRepository;
let inMemoryAnswerAttachmentsRepository: InMemoryAnswerAttachmentsRepository;

let inMemoryNotificationRepository: InMemoryNotificationsRepository;
let sendNotificationUseCase: SendNotificationUseCase;

let sendNotificationExecuteSpy: MockInstance<
	(
		request: ISendNotificationUseCaseRequest
	) => Promise<ISendNotificationUseCaseResponse>
>;

describe("On answer created", () => {
	beforeEach(() => {
		inMemoryQuestionAttachmentRepository =
			new InMemoryQuestionAttachmentsRepository();
		inMemoryQuestionsRepository = new InMemoryQuestionsRepository(
			inMemoryQuestionAttachmentRepository
		);

		inMemoryAnswerAttachmentsRepository =
			new InMemoryAnswerAttachmentsRepository();
		inMemoryAnswersRepository = new InMemoryAnswersRepository(
			inMemoryAnswerAttachmentsRepository
		);

		inMemoryNotificationRepository = new InMemoryNotificationsRepository();
		sendNotificationUseCase = new SendNotificationUseCase(
			inMemoryNotificationRepository
		);
		//essa variável vai anotar se o método descrito como 2darg foi executado.
		sendNotificationExecuteSpy = vi.spyOn(sendNotificationUseCase, "execute");
		//ao instanciar essa classe ja vai chamar o método setupSubscriptions
		const onAnswerCreated = new OnAnswerCreated(
			inMemoryQuestionsRepository,
			sendNotificationUseCase
		);
	});

	it("should send a notification when an answer is created", async () => {
		//efeito cascata:
		const question = makeQuestion();
		//vamos disparar o evento q o nosso subscribe fica ouvindo (para q o subscriber execute uma função como resposta)
		const answer = makeAnswer({ questionId: question.id });
		//salvar no repository de question
		inMemoryQuestionsRepository.create(question);
		//salvar no repository de answer
		inMemoryAnswersRepository.create(answer);

		await waitFor(() => {
			//queremos testar: assim q eu salvei a resposta, a notificação foi enviada.
			expect(sendNotificationExecuteSpy).toHaveBeenCalled();
		});
	});
});
