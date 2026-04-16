import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Produto } from '../entities/produto.entity';

@Injectable()
export class ProdutoService {
    categoriaRepository: any;

  constructor(
    @InjectRepository(Produto)
    private produtoRepository: Repository<Produto>,
  ) {}

   async findAll(): Promise<Produto[]> {
    return this.produtoRepository.find({ relations: ['categoria'] });
  }

   async findById(id: number): Promise<Produto | null> {
    return this.produtoRepository.findOne({
      where: { id },
      relations: ['categoria'],
    });
  }

   async create(produto: Produto): Promise<Produto> {
    return this.produtoRepository.save(produto);
  }

   async update(produto: Produto): Promise<Produto> {
   
           const buscaProduto = await this.produtoRepository.findOne({
               where: { id: produto.id }
           });
   
           if (!buscaProduto) {
               throw new NotFoundException('Produto não encontrada!');
           }

           return this.produtoRepository.save(produto);
    }
   
       

   
    async delete(id: number): Promise<any> {
    const buscaProduto = await this.produtoRepository.findOne({
        where: { id }
    });

    if (!buscaProduto) {
        throw new NotFoundException('O produto que você está buscando não foi encontrado!');
    }

    await this.produtoRepository.delete(id);

    
    return { mensagem: 'Produto apagado com sucesso!' };
}

}