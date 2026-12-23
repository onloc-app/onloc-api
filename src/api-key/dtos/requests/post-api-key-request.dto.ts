import { Type } from "class-transformer"
import {
  IsDate,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinDate,
} from "class-validator"

export class PostApiKeyRequestDto {
  @IsString()
  @IsNotEmpty()
  name: string

  @Type(() => Date)
  @IsDate()
  @MinDate(() => new Date())
  @IsOptional()
  expire_at?: Date | null
}
