import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Consulta, ConsultaSchema } from './schemas/consulta.schema';
import { ConsultaService } from './consulta.service';
import { ConsultaController } from './consulta.controller';


@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Consulta.name, schema: ConsultaSchema, collection: 'consultas' },
    ]),
  ],
  providers: [ConsultaService],
  exports: [ConsultaService],
  controllers: [ConsultaController],
})
export class ConsultaModule {}