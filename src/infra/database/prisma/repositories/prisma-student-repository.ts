//prisma-students-repository.ts
import { StudentsRepository } from "@/domain/forum/application/repositories/students-repository";
import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { Student } from "@/domain/forum/enterprise/entities/student";
import { PrismaStudentMapper } from "../mappers/prisma-student-mapper";

@Injectable()
export class PrismaStudentRepository implements StudentsRepository {
	constructor(private prisma: PrismaService) {}

	async create(student: Student): Promise<void> {
		const data = PrismaStudentMapper.toPrisma(student);

		await this.prisma.user.create({
			data,
		});
	}

	async findByEmail(email: string): Promise<Student | null> {
		//em Db, é muito comum acontecer de termos uma entidade e ter um nome na camada de persistencia mas ela ter um outro nome na camada de dominio (isso é totalmente aceitavel). ñ necessariamente isso significa que sempre uma tabela do banco vai ser mapeada para uma entidade dentro da minha app
		const student = await this.prisma.user.findUnique({
			where: {
				email,
			},
		});

		if (!student) {
			return null;
		}

		return PrismaStudentMapper.toDomain(student);
	}
}
