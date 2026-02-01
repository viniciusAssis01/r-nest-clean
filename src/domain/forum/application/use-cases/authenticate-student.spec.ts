//authenticate-student.ts
import { InMemoryStudentsRepository } from "test/repositories/in-memory-students-repository";
import { FakeHasher } from "test/cryptography/fake-hasher";
import { FakeEncrypter } from "test/cryptography/fake-encrypter";
import { AuthenticateStudentUseCase } from "./authenticate-student";
import { makeStudent } from "test/factories/make-student";

let inMemoryStudentsRepository: InMemoryStudentsRepository;
let fakeHasher: FakeHasher;
let fakeEncrypter: FakeEncrypter;
let sut: AuthenticateStudentUseCase;

describe("Authenticate student", () => {
	beforeEach(() => {
		inMemoryStudentsRepository = new InMemoryStudentsRepository();
		fakeHasher = new FakeHasher();
		fakeEncrypter = new FakeEncrypter();

		sut = new AuthenticateStudentUseCase(
			inMemoryStudentsRepository,
			fakeHasher,
			fakeEncrypter,
		);
	});

	it("should be able to authenticate a student", async () => {
		const student = makeStudent({
			email: "jonhdoe@example.com",
			password: await fakeHasher.hash("123456"),
		}); //como vamos precisar fazer o login, vamos passar o email e senha, pois ñ queremos q gere um email e senha aleatório

		inMemoryStudentsRepository.items.push(student); //aqui poderia ser o o método create no lugar de item.push

		const result = await sut.execute({
			email: "jonhdoe@example.com",
			password: "123456",
		});

		expect(result.isRight()).toBe(true);
		expect(result.value).toEqual({
			accessToken: expect.any(String),
		});
	});
});
