import { SendNotificationUseCase } from "./send-notification";
import { InMemoryNotificationsRepository } from "test/repositories/in-memory-notifications-repository";

let inMemoryNotificationsRepository: InMemoryNotificationsRepository;
let sut: SendNotificationUseCase;

describe("Send notification", () => {
	beforeEach(() => {
		//automatizando o processo de instancia as classes repositorio e o use-case
		inMemoryNotificationsRepository = new InMemoryNotificationsRepository();
		sut = new SendNotificationUseCase(inMemoryNotificationsRepository);
	});

	it("should be able to create a notification", async () => {
		//criando a questão
		const result = await sut.execute({
			recipientId: "1",
			title: "Nova notificação",
			content: "Conteúdo da notificação",
		});

		expect(result.isRight()).toBe(true);
		//como agora temos um repository, podemos valida-lo q dentro dele tenha um item salvo
		expect(inMemoryNotificationsRepository.items[0]).toEqual(
			result.value?.notification
		);
	});
});
