import { AppModule } from "@/infra/app.module";
import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { INestApplication } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Test } from "@nestjs/testing";
import request from "supertest";

describe("Fetch recent questions (E2E)", () => {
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

	test("[GET] /questions", async () => {
		//antes de criar a questão, temos criar o ususairo e se auntenticar
		const user = await prisma.user.create({
			data: {
				name: "John Doe",
				email: "johndoe@example.com",
				password: "123456",
			},
		});

		const accessToken = jwt.sign({ sub: user.id });

		await prisma.question.createMany({
			data: [
				{
					title: "Question 01",
					slug: "question-01",
					content: "Question content",
					authorId: user.id,
				},
				{
					title: "Question 02",
					slug: "question-02",
					content: "Question content",
					authorId: user.id,
				},
			],
		});

		const response = await request(app.getHttpServer())
			.get("/questions")
			.set("Authorization", `Bearer ${accessToken}`)
			.send();

		expect(response.statusCode).toBe(200);
		expect(response.body).toEqual({
			questions: [
				//esperamos um array com 2 objetos. e para ñ precisar validar que os objetos tenham todos os campos da questão, podemos fazer o seguinte
				expect.objectContaining({ title: "Question 01" }),
				expect.objectContaining({ title: "Question 02" }),
			],
		});
	});
});
