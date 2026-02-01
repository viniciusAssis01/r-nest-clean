import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import {
	INotificationProps,
	Notification,
} from "@/domain/notification/enterprise/entities/notification";
import { faker } from "@faker-js/faker";

export function makeNotification(
	override: Partial<INotificationProps> = {},
	id?: UniqueEntityId
) {
	const notification = Notification.create(
		{
			recipientId: new UniqueEntityId(),
			title: faker.lorem.sentence(4), //frase com 4 palavras
			content: faker.lorem.sentence(10), //frase com 10 palavras.
			...override,
		},
		id
	);

	return notification;
}
