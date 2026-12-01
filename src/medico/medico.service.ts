import {
  Injectable,
  ConflictException,
  BadRequestException,
  Logger,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Medico } from './schemas/medico.schema';
import { CreateMedicoDto } from './dto/create-medico.dto';

@Injectable()
export class MedicoService {
  private readonly logger = new Logger(MedicoService.name);

  constructor(
    @InjectModel(Medico.name)
    private medicoModel: Model<Medico>,
  ) {}

  async create(dto: CreateMedicoDto) {
    try {
      const medico = new this.medicoModel(dto);
      return await medico.save();
    } catch (error: any) {
      this.logger.error('Erro ao cadastrar médico', error.stack);

      if (error.code === 11000) {
        throw new ConflictException('CRM já cadastrado');
      }

      if (error.name === 'ValidationError') {
        throw new BadRequestException(error.message);
      }

      throw error;
    }
  }
}