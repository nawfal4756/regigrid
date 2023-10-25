-- AlterTable
ALTER TABLE "Student" ADD COLUMN     "accessToken" TEXT,
ADD COLUMN     "refreshToken" TEXT,
ALTER COLUMN "profilePicture" DROP NOT NULL,
ALTER COLUMN "cgpa" SET DEFAULT 0;
