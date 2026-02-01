import { left, right, TEither } from "@/core/either";
import { INotificationsRepository } from "../repositories/notifications-repository";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error.ts";
import { Notification } from "../../enterprise/entities/notification";

interface IReadNotificationUseCaseRequest {
	recipientId: string;
	notificationId: string;
}

type IReadNotificationUseCaseResponse = TEither<
	ResourceNotFoundError | NotAllowedError,
	{
		notification: Notification;
	}
>;

export class ReadNotificationUseCase {
	constructor(private notificationRepository: INotificationsRepository) {}

	async execute({
		recipientId,
		notificationId,
	}: IReadNotificationUseCaseRequest): Promise<IReadNotificationUseCaseResponse> {
		const notification = await this.notificationRepository.findById(
			notificationId
		);
		if (!notification) {
			return left(new ResourceNotFoundError());
		}
		if (recipientId !== notification.recipientId.toString()) {
			return left(new NotAllowedError());
		}

		notification.read();

		await this.notificationRepository.save(notification);

		return right({ notification });
	}
}
