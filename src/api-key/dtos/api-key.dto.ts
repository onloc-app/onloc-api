import { ApiKey } from "@prisma/client"

export class ApiKeyDto {
  id: string
  user_id: string
  name: string
  expire_at: Date | null
  created_at: Date
  updated_at: Date

  static from(apiKey: ApiKey): ApiKeyDto {
    return {
      id: apiKey.id.toString(),
      user_id: apiKey.user_id.toString(),
      name: apiKey.name,
      expire_at: apiKey.expire_at,
      created_at: apiKey.created_at,
      updated_at: apiKey.updated_at,
    }
  }
}
