import { AppModule } from "@/infra/app.module";
import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { hash } from "bcryptjs";
import request from "supertest";

describe("Authenticate account (E2E)", () => {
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

	test("[POST]/sessions", async () => {
		//temos q criar o usuario:
		await prisma.user.create({
			data: {
				name: "John Doe",
				email: "johndoe@example.com",
				password: await hash("123456", 8), //ñ podemos mandar a senha assim crua. temos q mandar ela hasheada
			},
		});

		const response = await request(app.getHttpServer()).post("/sessions").send({
			email: "johndoe@example.com",
			password: "123456",
		});

		expect(response.statusCode).toBe(201);
		expect(response.body).toEqual({
			//esperamos q no corpo da resposta tenha a propreidade access_token q é qlq string
			access_token: expect.any(String),
		});
	});
});
