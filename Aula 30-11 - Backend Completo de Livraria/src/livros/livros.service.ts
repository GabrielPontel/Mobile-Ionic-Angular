import { Get, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Livro } from './entities/livro.entity.js';
import { ILike, Repository } from 'typeorm';
import { CreateLivroDto } from './dto/create-livro.dto.js';
import { UpdateLivroDto } from './dto/update-livro.dto.js';

@Injectable()
export class LivrosService {
  constructor(
    @InjectRepository(Livro)
    private readonly livrosRepository: Repository<Livro>,
  ) {}

  // CREATE
  create(dto: CreateLivroDto): Promise<Livro> {
    const livro = this.livrosRepository.create(dto);
    return this.livrosRepository.save(livro);
  }

  // READ (todos)
  findAll(): Promise<Livro[]> {
    return this.livrosRepository.find({ order: { id: 'ASC' } });
  }

  // READ (um)
  async findOne(id: number): Promise<Livro> {
    const livro = await this.livrosRepository.findOneBy({ id });
    if (!livro) {
      throw new NotFoundException(`Livro com id ${id} não encontrado`);
    }
    return livro;
  }

  // UPDATE
  async update(id: number, dto: UpdateLivroDto): Promise<Livro> {
    const livro = await this.livrosRepository.preload({ id, ...dto });
    if (!livro) {
      throw new NotFoundException(`Livro com id ${id} não encontrado`);
    }
    return this.livrosRepository.save(livro);
  }

  // DELETE
  async remove(id: number): Promise<void> {
    const livro = await this.findOne(id);
    await this.livrosRepository.remove(livro);
  }

  findByTitulo(titulo: string) {
    return this.livrosRepository.find({
      where: {
        titulo: ILike(`%${titulo}%`),
      },
    });
  }

  findByAutor(autor: string) {
    return this.livrosRepository.findBy({
        autor: ILike(`%${autor}%`)
    });
  }
}
