import { left, right, TEither } from "@/core/either";
import { Student } from "../../enterprise/entities/student";
import { StudentsRepository } from "../repositories/students-repository";
import { HashGenerator } from "../cryptography/hash-generator";
import { StudentAlreadyExistsError } from "./errors/student-already-exists-error";
import { Injectable } from "@nestjs/common";

interface IRegisterStudentUseCaseRequest {
	name: string;
	email: string;
	password: string;
}

type TRegisterStudentUseCaseResponse = TEither<
	StudentAlreadyExistsError,
	{
		student: Student;
	}
>;

@Injectable()
export class RegisterStudentUseCase {
	constructor(
		private studentsRepository: StudentsRepository,
		private hashGenerator: HashGenerator,
	) {}

	async execute({
		name,
		email,
		password,
	}: IRegisterStudentUseCaseRequest): Promise<TRegisterStudentUseCaseResponse> {
		const studentWithSameEmail =
			await this.studentsRepository.findByEmail(email);

		if (studentWithSameEmail) {
			return left(new StudentAlreadyExistsError(email));
		}

		const hashedPassword = await this.hashGenerator.hash(password);

		const student = Student.create({ name, email, password: hashedPassword });

		await this.studentsRepository.create(student);

		return right({ student });
	}
}
