import { InMemoryQuestionsRepository } from "./../../../../../test/repositories/in-memory-questions-repository";
import { makeAnswer } from "test/factories/make-answer";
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
import { OnBestQuestionBestAnswerChosen } from "./on-question-best-answer-chosen";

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

describe("On question best answer chosen", () => {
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
		const onQuestionBestAnswerCHosen = new OnBestQuestionBestAnswerChosen(
			inMemoryAnswersRepository,
			sendNotificationUseCase
		);
	});

	it("should send a notification when topic has new best answer chosen", async () => {
		//efeito cascata:
		const question = makeQuestion();
		const answer = makeAnswer({ questionId: question.id });
		//salvar no repository de question e answer respectivamente
		inMemoryQuestionsRepository.create(question);
		inMemoryAnswersRepository.create(answer);

		//criando o evento
		question.bestAnswerId = answer.id;
		//isso abaixo, q vai disparar o evento (resposta a uma ação)
		inMemoryQuestionsRepository.save(question);

		await waitFor(() => {
			expect(sendNotificationExecuteSpy).toHaveBeenCalled();
		});
	});
});
