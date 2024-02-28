import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/utils/prisma/prisma.service';

@Injectable()
export class SettingsRepository {
  constructor(private prisma: PrismaService) {}

  getById(key: string) {
    return this.prisma.settings.findUnique({
      where: {
        key,
      },
    });
  }

  getMultiple(keys: string[]) {
    return this.prisma.settings.findMany({
      where: {
        key: {
          in: keys,
        },
      },
    });
  }

  update(key: string, value: string) {
    return this.prisma.settings.update({
      where: {
        key,
      },
      data: {
        value,
      },
    });
  }
}
