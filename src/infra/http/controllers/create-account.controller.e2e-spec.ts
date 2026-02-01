import { AppModule } from "@/infra/app.module";
import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from "supertest";

describe("Create account (E2E)", () => {
	let app: INestApplication;
	let prisma: PrismaService;

	beforeAll(async () => {
		const moduleRef = await Test.createTestingModule({
			imports: [AppModule],
		}).compile();

		app = moduleRef.createNestApplication();

		prisma = moduleRef.get(PrismaService);

		await app.init();
	});

	test("[POST] /accounts", async () => {
		//no vitest+supertest com express ou fastify, usariamos o app.server no lugar do app.getHttpServer
		const response = await request(app.getHttpServer()).post("/accounts").send({
			name: "John Doe",
			email: "johndoe@example.com",
			password: "123456",
		});

		expect(response.statusCode).toBe(201);

		const userOnDatabase = await prisma.user.findUnique({
			where: {
				email: "johndoe@example.com",
			},
		});

		expect(userOnDatabase).toBeTruthy(); //se o findUnique ñ encontrar o usuario, ele vai retornar nulo. Então usando o toBeTruthy ele vai ver se é um valor valido
	});
});
