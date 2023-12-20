/*
  Warnings:

  - You are about to drop the `CourseSemesterMapping` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "CourseSemesterMapping";

-- CreateTable
CREATE TABLE "CourseSemester" (
    "courseId" TEXT NOT NULL,
    "semesterId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3),

    CONSTRAINT "CourseSemester_pkey" PRIMARY KEY ("courseId","semesterId")
);

-- AddForeignKey
ALTER TABLE "CourseSemester" ADD CONSTRAINT "CourseSemester_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "Course"("code") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CourseSemester" ADD CONSTRAINT "CourseSemester_semesterId_fkey" FOREIGN KEY ("semesterId") REFERENCES "Semester"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
