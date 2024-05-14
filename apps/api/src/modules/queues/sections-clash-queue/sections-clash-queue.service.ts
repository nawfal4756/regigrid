import { Process, Processor } from '@nestjs/bull';
import { Injectable } from '@nestjs/common';
import {
  QueueProcessor,
  QueueProcess,
  SettingsKey,
  SettingsValue,
} from 'src/core';
import { SemesterRepository } from 'src/repositories/semester.repository';
import { PrismaService } from 'src/utils/prisma/prisma.service';

@Injectable()
@Processor(QueueProcessor.ClashCalculationQueue)
export class SectionsClashQueueService {
  constructor(
    private prisma: PrismaService,
    private _semesterRepo: SemesterRepository,
  ) {}

  @Process(QueueProcess.CalculateClashes)
  async generateClashes() {
    const semester = await this._semesterRepo.getActiveSemester();
    await this.prisma.$transaction(async (tx) => {
      await tx.sectionsClash.deleteMany();
      const sections = await tx.courseSemester.findMany({
        where: { semesterId: semester.id },
        include: {
          sections: {
            include: { students: { include: { studentSemester: true } } },
          },
        },
      });

      for (let i = 0; i < sections.length; i++) {
        for (let j = 0; j < sections.length; j++) {
          if (i === j) continue;

          const section1 = sections[i];
          const section2 = sections[j];

          const students1 = section1.sections.flatMap((s) => s.students);
          const students2 = section2.sections.flatMap((s) => s.students);

          const clash = students1.some((s1) =>
            students2.some(
              (s2) =>
                s1.studentSemester.studentRollNumber ===
                s2.studentSemester.studentRollNumber,
            ),
          );

          if (!clash) continue;
          await tx.sectionsClash.create({
            data: {
              sectionId1: section1.id,
              sectionId2: section2.id,
              isClash: clash,
            },
          });
        }
      }

      await tx.settings.update({
        where: { key: SettingsKey.TimetableGeneration },
        data: { value: SettingsValue.True },
      });

      return true;
    });
  }
}
