import { right, TEither } from "@/core/either";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { Notification } from "../../enterprise/entities/notification";
import { INotificationsRepository } from "../repositories/notifications-repository";

export interface ISendNotificationUseCaseRequest {
	recipientId: string;
	title: string;
	content: string;
}

export type ISendNotificationUseCaseResponse = TEither<
	null,
	{
		notification: Notification;
	}
>;

export class SendNotificationUseCase {
	constructor(private notificationRepository: INotificationsRepository) {}

	async execute({
		recipientId,
		content,
		title,
	}: ISendNotificationUseCaseRequest): Promise<ISendNotificationUseCaseResponse> {
		const notification = Notification.create({
			recipientId: new UniqueEntityId(recipientId),
			content,
			title,
		});

		await this.notificationRepository.create(notification);

		return right({ notification });
	}
}
