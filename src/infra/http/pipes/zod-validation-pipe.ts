import { PipeTransform, BadRequestException } from "@nestjs/common";
import { z, ZodError, ZodType } from "zod";

export class ZodValidationPipe implements PipeTransform {
	constructor(private schema: ZodType<any>) {}

	transform(value: unknown) {
		try {
			const parsedValue = this.schema.parse(value);
			return parsedValue;
		} catch (error) {
			if (error instanceof ZodError) {
				throw new BadRequestException({
					message: "Validation failed",
					errors: z.flattenError(error).fieldErrors,
					statusCode: 400,
				});
			}
			throw new BadRequestException("Validation failed");
		}
	}
}

/* Na aula, no arquivo zod-validation-pipe.ts foi usado o zodSchema:
constructor(private schema: ZodSchema) {} */

//mas pelo que pesquiser o zodSchema foi depreciado no Zod 3.22+ (e removido no 3.23+).

/* Para resolver esse problema utilizei o zodType:
 constructor(private schema: ZodType) {} */
