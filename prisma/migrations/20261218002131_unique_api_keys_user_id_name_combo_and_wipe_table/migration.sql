/*
  Warnings:

  - A unique constraint covering the columns `[user_id,name]` on the table `api_keys` will be added. If there are existing duplicate values, this will fail.

*/
-- Empty table
DELETE FROM "api_keys";

-- AlterTable
ALTER TABLE "api_keys" ADD COLUMN "expire_at" TIMESTAMP(0);

-- CreateIndex
CREATE UNIQUE INDEX "api_keys_user_id_name_unique" ON "api_keys"("user_id", "name");
