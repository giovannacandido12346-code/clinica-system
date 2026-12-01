import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Medico, MedicoSchema } from './schemas/medico.schema';
import { MedicoService } from './medico.service';
import { MedicoController } from './medico.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Medico.name,
        schema: MedicoSchema,
        collection: 'medicos',
      },
    ]),
  ],

  controllers: [MedicoController],

  providers: [MedicoService],

  exports: [MedicoService],
})
export class MedicoModule {}
