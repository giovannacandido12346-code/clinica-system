import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { MedicoService } from './medico.service';
import { Res } from '@nestjs/common';
import type { Response } from 'express';
import { CreateMedicoDto } from './dto/create-medico.dto';

@Controller('medicos')
export class MedicoController {
  constructor(private readonly medicoService: MedicoService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() dto: CreateMedicoDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const medico = await this.medicoService.create(dto);

    res.location(`/medicos/${medico._id}`);

    return medico;
  }
}