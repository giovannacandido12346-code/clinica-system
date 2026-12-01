import {
  Injectable,
  ConflictException,
  BadRequestException,
  Logger,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Paciente } from './schemas/paciente.schema';
import { CreatePacienteDto } from './dto/create-paciente.dto';

@Injectable()
export class PacienteService {
  private readonly logger = new Logger(PacienteService.name);

  constructor(
    @InjectModel(Paciente.name)
    private pacienteModel: Model<Paciente>,
  ) {}

  async create(dto: CreatePacienteDto) {
    try {
      const paciente = new this.pacienteModel(dto);

      return await paciente.save();
    } catch (error: any) {
      this.logger.error('Erro ao cadastrar paciente', error.stack);

      if (error.code === 11000) {
        throw new ConflictException('CPF já cadastrado');
      }

      if (error.name === 'ValidationError') {
        throw new BadRequestException(error.message);
      }

      throw error;
    }
  }
}