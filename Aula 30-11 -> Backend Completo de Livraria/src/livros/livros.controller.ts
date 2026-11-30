import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { LivrosService } from './livros.service.js';
import { CreateLivroDto } from './dto/create-livro.dto.js';
import { UpdateLivroDto } from './dto/update-livro.dto.js';

@Controller('livros')
export class LivrosController {
  constructor(private readonly livrosService: LivrosService) {}

  @Post()
  create(@Body() dto: CreateLivroDto) {
    return this.livrosService.create(dto);
  }
  @Get()
  findAll() {
    return this.livrosService.findAll();
  }

  @Get("find")
  findByTitulo(@Query("titulo") titulo:string){
    return this.livrosService.findByTitulo(titulo);
  }

  @Get("find")
  findByAutor(@Query("autor") autor:string){
    return this.livrosService.findByAutor(autor);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.livrosService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateLivroDto) {
    return this.livrosService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.livrosService.remove(id);
  }
}
