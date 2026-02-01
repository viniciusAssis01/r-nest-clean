import { Notification } from "../../enterprise/entities/notification";

export interface INotificationsRepository {
	create(notification: Notification): Promise<void>;

	//pode ser q ñ encontre, por isso pode retornar null.
	findById(id: string): Promise<Notification | null>;

	save(notification: Notification): Promise<void>;
}
