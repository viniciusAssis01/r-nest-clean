import { DomainEvents } from "@/core/events/domain-events";
import { EventHandler } from "@/core/events/event-handler";
import { QuestionsRepository } from "@/domain/forum/application/repositories/questions-repository";
import { AnswerCreatedEvent } from "@/domain/forum/enterprise/events/answer-created-event";
import { SendNotificationUseCase } from "../use-cases/send-notification";

export class OnAnswerCreated implements EventHandler {
	constructor(
		private questionsRepository: QuestionsRepository,
		private sendNotification: SendNotificationUseCase,
	) {
		//ao instanciar essa classe ja vai chamar o método setupSubscriptions
		this.setupSubscriptions();
	}
	setupSubscriptions(): void {
		//cria a subscription
		//register é a função q vamos chamar para cadastrar um subscriber a partir de um evento (a gente fala qual função queremos disparar qndo o certo evento [2ºrg] ocorrer [o evento q criamos no aggregateRoot, na pasta enterprise/events])
		DomainEvents.register(
			this.sendNewAnswerNotification.bind(this),
			AnswerCreatedEvent.name,
		); //esse nosso subscriber pode executar +de1 função ao ouvir um evento. por isso vamos nomear a função a ser executada ao ouvir um evento
	}
	//vamos criar a função callback do register (1arg) logo abaixo (vamos nomear um método ao inves de passar uma callback como 1ºarg):  legal usar o prefixo "send" para nomear esse método. mais para frente,
	private async sendNewAnswerNotification({ answer }: AnswerCreatedEvent) {
		const question = await this.questionsRepository.findById(
			answer.questionId.toString(),
		);

		if (question) {
			await this.sendNotification.execute({
				recipientId: question.authorId.toString(),
				title: `Nova resposta em ${question.title
					.substring(0, 40)
					.concat("...")}`,
				content: answer.excerpt, //cria um "resuminho" do conteudo da resposta
			});
		}
	}
}
