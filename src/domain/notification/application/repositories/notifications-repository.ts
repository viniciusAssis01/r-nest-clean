import { Notification } from "../../enterprise/entities/notification";

export interface INotificationsRepository {
	//pode ser q ñ encontre, por isso pode retornar null.
	findById(id: string): Promise<Notification | null>;
	create(notification: Notification): Promise<void>;
	save(notification: Notification): Promise<void>;
}
