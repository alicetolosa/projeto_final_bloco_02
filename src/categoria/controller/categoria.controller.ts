import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { Categoria } from '../entities/categoria.entity';
import { CategoriaService } from '../services/categoria.service';


@Controller('/categorias')
export class CategoriaController {

  constructor(private readonly categoriaService: CategoriaService) {}

  // 1 - Buscar Todos
  @Get()
  findAll() {
    return this.categoriaService.findAll();
  }

  // 2 - Buscar por id
  @Get('/:id')
  findById(@Param('id') id: number) {
    return this.categoriaService.findById(id);
  }

  // 3 - Buscar por nome
  @Get('/nome/:nome')
  findByNome(@Param('nome') nome: string) {
    return this.categoriaService.findAllByNome(nome);
  }

  // 4 - Criar Categoria
  @Post()
  create(@Body() categoria: Categoria) {
    return this.categoriaService.create(categoria);
  }

  // 5 - Atualizar Categoria
  @Put()
  update(@Body() categoria: Categoria) {
    return this.categoriaService.update(categoria);
  }

  // 6 - Deletar Categoria
  @Delete('/:id')
  delete(@Param('id') id: number) {
    return this.categoriaService.delete(id);
  }

  
}