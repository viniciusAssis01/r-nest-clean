import { makeNotification } from "test/factories/make-notification";
import { ReadNotificationUseCase } from "./read-notification";
import { InMemoryNotificationsRepository } from "test/repositories/in-memory-notifications-repository";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error.ts";

let inMemoryNotificationsRepository: InMemoryNotificationsRepository;
let sut: ReadNotificationUseCase;

describe("Read notification", () => {
	beforeEach(() => {
		//automatizando o processo de instancia as classes repositório e o use-case
		inMemoryNotificationsRepository = new InMemoryNotificationsRepository();
		sut = new ReadNotificationUseCase(inMemoryNotificationsRepository);
	});

	it("should be able to read a notification", async () => {
		//efeito cascata:
		const notification = makeNotification();
		await inMemoryNotificationsRepository.create(notification);

		const result = await sut.execute({
			recipientId: notification.recipientId.toString(),
			notificationId: notification.id.toString(),
		});

		expect(result.isRight()).toBe(true);
		//como agora temos um repository, podemos valida-lo q dentro dele tenha um item salvo
		expect(inMemoryNotificationsRepository.items[0].readAt).toEqual(
			expect.any(Date)
		);
	});

	it("should not be able to read a notification from another user", async () => {
		//efeito cascata: antes de buscar uma questão, temos q cria-la.
		const newNotification = makeNotification({
			recipientId: new UniqueEntityId("recipient-1"),
		});
		//salvar a questão no inMemoryRepository repository de teste
		await inMemoryNotificationsRepository.create(newNotification);

		const result = await sut.execute({
			recipientId: "recipient-2",
			notificationId: newNotification.id.toString(),
		});

		expect(result.isLeft()).toBe(true);
		expect(result.value).toBeInstanceOf(NotAllowedError);
	});
});
