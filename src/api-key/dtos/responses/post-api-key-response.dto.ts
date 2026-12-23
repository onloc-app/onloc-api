import { ApiKeyDto } from "../api-key.dto.js"

export class PostApiKeyResponseDto {
  api_key: ApiKeyDto
  secret: string
}
