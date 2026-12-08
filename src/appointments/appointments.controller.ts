import { Controller, Get, Post, Body, Param, Patch, UseGuards, ParseIntPipe } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { Appointment, AppointmentStatus } from './appointment.entity';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/role.enum';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('appointments')
@ApiBearerAuth()
@Controller('appointments')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Post()
  @Roles(UserRole.OWNER, UserRole.ADMIN)
  @ApiOperation({ summary: 'Записать питомца на приём' })
  create(@Body() data: Partial<Appointment>) {
    return this.appointmentsService.create(data);
  }

  @Get('pet/:petId')
  @ApiOperation({ summary: 'Записи питомца' })
  findByPet(@Param('petId', ParseIntPipe) petId: number) {
    return this.appointmentsService.findByPet(petId);
  }

  @Get('vet/:vetId')
  @Roles(UserRole.VET, UserRole.ADMIN)
  @ApiOperation({ summary: 'Записи ветеринара' })
  findByVet(@Param('vetId', ParseIntPipe) vetId: number) {
    return this.appointmentsService.findByVet(vetId);
  }

  @Patch(':id/status')
  @Roles(UserRole.VET, UserRole.ADMIN)
  @ApiOperation({ summary: 'Изменить статус записи' })
  updateStatus(@Param('id', ParseIntPipe) id: number, @Body('status') status: AppointmentStatus) {
    return this.appointmentsService.updateStatus(id, status);
  }

  @Patch(':id/diagnosis')
  @Roles(UserRole.VET, UserRole.ADMIN)
  @ApiOperation({ summary: 'Указать диагноз' })
  setDiagnosis(@Param('id', ParseIntPipe) id: number, @Body('diagnosis') diagnosis: string) {
    return this.appointmentsService.setDiagnosis(id, diagnosis);
  }
}
