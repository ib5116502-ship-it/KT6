import { Controller, Get, Post, Body, Param, Delete, Patch, UseGuards, ParseIntPipe, Req } from '@nestjs/common';
import { PetsService } from './pets.service';
import { Pet } from './pet.entity';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('pets')
@ApiBearerAuth()
@Controller('pets')
@UseGuards(JwtAuthGuard)
export class PetsController {
  constructor(private readonly petsService: PetsService) {}

  @Get()
  @ApiOperation({ summary: 'Список питомцев текущего владельца' })
  findAll(@Req() req: any) {
    return this.petsService.findAllByOwner(req.user.userId);
  }

  @Post()
  @ApiOperation({ summary: 'Добавить питомца' })
  create(@Body() data: Partial<Pet>, @Req() req: any) {
    return this.petsService.create({ ...data, ownerId: req.user.userId });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Питомец по id' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.petsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Изменить данные питомца' })
  update(@Param('id', ParseIntPipe) id: number, @Body() data: Partial<Pet>) {
    return this.petsService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить питомца' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.petsService.remove(id);
  }
}
