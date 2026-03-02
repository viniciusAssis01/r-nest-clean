import { DomainEvents } from "@/core/events/domain-events";
import { EventHandler } from "@/core/events/event-handler";

import { SendNotificationUseCase } from "../use-cases/send-notification";

import { QuestionBestAnswerChosenEvent } from "@/domain/forum/enterprise/events/question-best-answer-chosen-event";
import { AnswerRepository } from "@/domain/forum/application/repositories/answers-repository";

export class OnBestQuestionBestAnswerChosen implements EventHandler {
	constructor(
		//essa nossa resposta ao evento (de escolher a melhor resposta), vai precisar de:
		private answersRepository: AnswerRepository,
		private sendNotification: SendNotificationUseCase,
	) {
		//ao instanciar essa classe ja vai chamar o método setupSubscriptions
		this.setupSubscriptions();
	}

	//cria a subscription
	setupSubscriptions(): void {
		//register é a função q vamos chamar para cadastrar um subscriber (a gente fala qual função queremos disparar qndo certo evento [2ºrg] ocorrer [o evento q criamos no aggregateRoot, na pasta enterprise/events])
		DomainEvents.register(
			//nomear um método ao inves de passar uma callback como 1ºarg):  legal usar o prefixo "send" para nomear esse método
			this.sendQuestionBestAnswerNotification.bind(this),
			QuestionBestAnswerChosenEvent.name,
		); //esse nosso subscriber pode executar +de1 função ao ouvir um evento. por isso vamos nomear a função a ser executada ao ouvir um evento
	}

	private async sendQuestionBestAnswerNotification({
		question,
		bestAnswerId,
	}: QuestionBestAnswerChosenEvent) {
		//vamos retornar a melhor resposta
		const answer = await this.answersRepository.findById(
			bestAnswerId.toString(),
		);
		//faço if (tratamento), pois o constante acima pode ser nula.
		if (answer) {
			await this.sendNotification.execute({
				recipientId: answer.authorId.toString(), //a notificação vai para o dono da resposta (avisar q a resposta dele foi escolhida como a melhor)
				title: "Sua resposta foi escolhida como a melhor!",
				content: `A resposta que você enviou em "${question.title
					.substring(0, 20)
					.concat("...")}" foi escolhida pelo autor!`,
			});
		}
	}
}
