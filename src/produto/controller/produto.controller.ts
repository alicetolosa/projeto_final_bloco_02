import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { Produto } from '../entities/produto.entity';
import { ProdutoService } from '../services/produto.service';

@Controller('/produtos')
export class ProdutoController {

  constructor(private readonly service: ProdutoService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('/:id')
  findById(@Param('id') id: number) {
    return this.service.findById(id);
  }

  @Post()
  create(@Body() produto: Produto) {
    return this.service.create(produto);
  }

  @Put()
  update(@Body() produto: Produto) {
    return this.service.update(produto);
  }

  @Delete('/:id')
  delete(@Param('id') id: number) {
    return this.service.delete(id);
  }
}