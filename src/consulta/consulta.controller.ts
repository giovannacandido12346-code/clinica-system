import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ConsultaService } from './consulta.service';
import { Res } from '@nestjs/common';
import type { Response } from 'express';
import { CreateConsultaDto } from './dto/create-consulta.dto';

@Controller('consultas')
export class ConsultaController {
  constructor(private readonly consultaService: ConsultaService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() dto: CreateConsultaDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const consulta = await this.consultaService.create(dto);

    res.location(`/consultas/${consulta._id}`);

    return consulta;
  }
}