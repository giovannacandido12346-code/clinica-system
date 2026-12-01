import { Controller, Post, Body, Res, HttpCode, HttpStatus } from '@nestjs/common';
import { PacienteService } from './paciente.service';
import type { Response } from 'express';
import { CreatePacienteDto } from './dto/create-paciente.dto';

@Controller('pacientes')
export class PacienteController {
  constructor(private readonly pacienteService: PacienteService) {}

 @Post()
@HttpCode(HttpStatus.CREATED)
async create(
  @Body() dto: CreatePacienteDto,
  @Res({ passthrough: true }) res: Response,
) {
  const paciente = await this.pacienteService.create(dto);

  res.location(`/pacientes/${paciente._id}`);

  return paciente;
}
}