import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { AppService, Pessoa } from './app.service.js';

//Esse controle responde pela raiz, ja que nao tem nada no controller
//http://localhost:3000
@Controller('api')
export class AppController {
  constructor(private readonly appService: AppService) {}
 /*
  @Get(':id')
  //quando coloca : significa um parametro
  //ent vai ficar http://localhost:3000/api/qualquerCoisa
  //so que se eu digitar teste em qualquer coisa, vai acabar caindo aqui nao na rota getTeste...
  //nesse caso a rota /teste ficou sobreposta
  //E como resolver??
  //Trocar a ordem colocar a getHello embaixo do getTeste
  getHello(@Param('id') param: string): string {
    //return this.appService.getHello();
    return 'Parametro '+param;
  }

  //Como não tem nada no get, ele vai ser a rota do controller, nesse caso raiz...

  //Se tiver duas rotas iguais uma acaba sobrescrevendo a outra e a primeira que foi encontrada vai ser chamada

  @Get('teste')
  getTeste(@Query('nome')param:string): string {
    console.log(param);
    return this.appService.getTeste();
  }


  //GET /pessoas/1 -> @Param para id
 
  //GET /pessoas?nome=cesar -> @Query (filtro)
  //GET /pessoas?email=cesar@ifsp.edu.br
  //GET /pessoas?nome=cesar&cidade=Presidente Epitacio -> Esse & significa que esta mandando dois parametro não qe é um and ou or...
  //                                                   -> Sempre chave=valor separados por &           

  @Get()
  teste2(): string {
    return 'Raiz';
  }

  @Post()
  adicionar(@Body() corpo:any){
    console.log(corpo);
    return corpo;
  } 

  @Delete(':id')
  excluir(@Param('id') param:string){
    return'Exclusão: ' + param;
  }
    */

  @Get('pessoa')
  obterPeloNome(@Query('nome') nome:string):Pessoa[]{
    return this.appService.obterPeloNome(nome);
  }

  @Get()
  obterTodos():Pessoa[]{
    return this.appService.obterTodos();
  }

  @Get(':id')
  obterPeloId(@Param('id') id:number){
    return this.appService.obterPeloId(id);
  }

  @Post()
  adicionar(@Body() corpo:any){
    return this.appService.adicionar(corpo);
  }

  @Delete(':id')
  excluir(@Param('id') id:number){
    return this.appService.excluir(id);
  }
}
