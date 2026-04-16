import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Categoria } from '../entities/categoria.entity';


@Injectable()
export class CategoriaService {

  constructor(
    @InjectRepository(Categoria)
    private categoriaRepository: Repository<Categoria>,
  ) {}

  // 1 - 
    async findAll(): Promise<Categoria[]> {
    return this.categoriaRepository.find();
  }

  // 2 - 
    async findById(id: number): Promise<Categoria | null> {
    return this.categoriaRepository.findOneBy({ id });
  }

  // 3 - 
    async create(categoria: Categoria): Promise<Categoria> {
    return this.categoriaRepository.save(categoria);
  }

  // 4 - 
    async update(categoria: Categoria): Promise<Categoria> {

        const buscaCategoria = await this.categoriaRepository.findOne({
            where: { id: categoria.id }
        });

        if (!buscaCategoria) {
            throw new NotFoundException('Categoria não encontrada!');
        }


    return this.categoriaRepository.save(categoria);
  }

  // 5 - 
    async delete(id: number): Promise<any> {
        const categoria = await this.categoriaRepository.findOne({
            where: { id }
        });
 
        if (!categoria) {
            throw new HttpException('Categoria não encontrada!', HttpStatus.NOT_FOUND);
        }
 
        await this.categoriaRepository.delete(id);
 
        return {mensagem: 'Categoria apagada com sucesso!'};
    }
 

  // 6 - 
  
  async findAllByNome(nome: string): Promise <Categoria[]> {
        return await this.categoriaRepository.find({
            where: {
                nome: ILike(`%${nome}%`)
            }
        })
    }
}