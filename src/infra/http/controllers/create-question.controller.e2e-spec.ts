import { AppModule } from "@/infra/app.module";
import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { INestApplication } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Test } from "@nestjs/testing";
import request from "supertest";

describe("Create question (E2E)", () => {
	let app: INestApplication;
	let prisma: PrismaService;
	let jwt: JwtService;

	beforeAll(async () => {
		const moduleRef = await Test.createTestingModule({
			imports: [AppModule],
		}).compile();

		app = moduleRef.createNestApplication();

		prisma = moduleRef.get(PrismaService);
		jwt = moduleRef.get(JwtService); //a classe JwtService é a classe que gera o token

		await app.init();
	});

	test("[POST] /questions", async () => {
		//antes de criar a questão, temos criar o ususairo e se auntenticar
		const user = await prisma.user.create({
			data: {
				name: "John Doe",
				email: "johndoe@example.com",
				password: "123456",
			},
		});

		const accessToken = jwt.sign({ sub: user.id });

		const response = await request(app.getHttpServer())
			.post("/questions")
			.set("Authorization", `Bearer ${accessToken}`)
			.send({
				title: "New question",
				content: "Question contest",
			});

		expect(response.statusCode).toBe(201);

		//verificando que a questão se encontra no DB
		const questionOnDatabase = await prisma.question.findFirst({
			where: {
				title: "New question",
			},
		});

		expect(questionOnDatabase).toBeTruthy();
	});
});
