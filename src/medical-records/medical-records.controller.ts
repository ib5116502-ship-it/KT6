import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { MedicalRecordsService } from './medical-records.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/role.enum';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('medical-records')
@ApiBearerAuth()
@Controller('medical-records')
@UseGuards(JwtAuthGuard, RolesGuard)
export class MedicalRecordsController {
  constructor(private readonly medicalRecordsService: MedicalRecordsService) {}

  @Post()
  @Roles(UserRole.VET, UserRole.ADMIN)
  @ApiOperation({ summary: 'Создать запись в истории болезни (ветеринар)' })
  create(@Body() data: any) {
    return this.medicalRecordsService.create(data);
  }

  @Get('pet/:petId')
  @ApiOperation({ summary: 'История болезни питомца' })
  findByPet(@Param('petId') petId: number) {
    return this.medicalRecordsService.findByPet(petId);
  }

  @Get('vet/:vetId')
  @Roles(UserRole.VET, UserRole.ADMIN)
  @ApiOperation({ summary: 'Записи, сделанные ветеринаром' })
  findByVet(@Param('vetId') vetId: number) {
    return this.medicalRecordsService.findByVet(vetId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Запись по id' })
  findOne(@Param('id') id: string) {
    return this.medicalRecordsService.findOne(id);
  }
}
