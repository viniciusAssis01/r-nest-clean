import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { TUserPayload } from "./jwt.strategy";

export const CurrentUser = createParamDecorator(
	(_: never, context: ExecutionContext) => {
		const request = context.switchToHttp().getRequest();

		return request.user as TUserPayload;
	}
);
