/*
  Warnings:

  - You are about to drop the column `accessToken` on the `Student` table. All the data in the column will be lost.
  - You are about to drop the column `refreshToken` on the `Student` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Admin" ADD COLUMN     "deviceId" TEXT;

-- AlterTable
ALTER TABLE "Student" DROP COLUMN "accessToken",
DROP COLUMN "refreshToken",
ADD COLUMN     "deviceId" TEXT;

-- AlterTable
ALTER TABLE "Teacher" ADD COLUMN     "deviceId" TEXT;
