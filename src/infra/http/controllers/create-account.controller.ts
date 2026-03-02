import { ZodValidationPipe } from "../pipes/zod-validation-pipe";
import {
	BadRequestException,
	Body,
	ConflictException,
	Controller,
	HttpCode,
	Post,
	UsePipes,
} from "@nestjs/common";
import z from "zod";
import { RegisterStudentUseCase } from "@/domain/forum/application/use-cases/register-student";
import { StudentAlreadyExistsError } from "@/domain/forum/application/use-cases/errors/student-already-exists-error";
import { Public } from "@/infra/auth/public";

const createAccountBodySchema = z.object({
	name: z.string(),
	email: z.email(),
	password: z.string(),
});
type TCreateAccountBodySchema = z.infer<typeof createAccountBodySchema>;

@Controller("/accounts")
@Public()
export class CreateAccountController {
	constructor(private registerStudent: RegisterStudentUseCase) {}

	@Post()
	@HttpCode(201)
	@UsePipes(new ZodValidationPipe(createAccountBodySchema))
	async handle(@Body() body: TCreateAccountBodySchema) {
		const { name, email, password } = body;

		const result = await this.registerStudent.execute({
			name,
			email,
			password,
		});

		if (result.isLeft()) {
			const error = result.value;

			switch (
				error.constructor //o constructor retorna qual é a classe que originou esse erro.
			) {
				case StudentAlreadyExistsError:
					throw new ConflictException(error.message); //esse erro tem status code 409
				default:
					throw new BadRequestException(error.message);
			}
		}
	}
}
