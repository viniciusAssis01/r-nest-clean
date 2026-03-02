//make-Attachment.ts
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import {
	IAttachmentProps,
	Attachment,
} from "@/domain/forum/enterprise/entities/attachment";
import { PrismaAttachmentMapper } from "@/infra/database/prisma/mappers/prisma-attachment-mapper";
import { PrismaService } from "@/infra/database/prisma/prisma.service";

import { faker } from "@faker-js/faker";
import { Injectable } from "@nestjs/common";

export function makeAttachment(
	override: Partial<IAttachmentProps> = {},
	id?: UniqueEntityId,
) {
	const attachment = Attachment.create(
		{
			title: faker.lorem.slug(),
			url: faker.lorem.slug(),
			...override,
		},
		id,
	);

	return attachment;
}

@Injectable()
export class AttachmentFactory {
	constructor(private prisma: PrismaService) {}

	async makePrismaAttachment(
		data: Partial<IAttachmentProps> = {},
	): Promise<Attachment> {
		const attachment = makeAttachment(data);

		//vamos salvar isso no prisma
		await this.prisma.attachment.create({
			data: PrismaAttachmentMapper.toPrisma(attachment),
		});

		return attachment;
	}
}
