import {
  Injectable,
  ConflictException,
  BadRequestException,
  Logger,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Consulta } from './schemas/consulta.schema';
import { CreateConsultaDto } from './dto/create-consulta.dto';

@Injectable()
export class ConsultaService {
  private readonly logger = new Logger(ConsultaService.name);

  constructor(
    @InjectModel(Consulta.name)
    private consultaModel: Model<Consulta>,
  ) {}

  async create(dto: CreateConsultaDto) {
    try {
      const consulta = new this.consultaModel(dto);
      return await consulta.save();
    } catch (error: any) {
      this.logger.error('Erro ao cadastrar consulta', error.stack);

      if (error.code === 11000) {
        throw new ConflictException('Código de atendimento já cadastrado');
      }

      if (error.name === 'ValidationError') {
        throw new BadRequestException(error.message);
      }

      throw error;
    }
  }
}