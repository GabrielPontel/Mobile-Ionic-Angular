import { Injectable } from '@nestjs/common';
import { filter } from 'rxjs';

export interface Pessoa {
  id: number;
  nome: string;
  email: string;
  cidade: string;
}

//Quem cria a instancia da classe é o injectable
@Injectable()
export class AppService {
  private pessoas: Pessoa[] = [
    {
      id: 1,
      nome: 'Ana Silva',
      email: 'ana.silva@exemplo.com',
      cidade: 'São Paulo',
    },
    {
      id: 2,
      nome: 'Bruno Oliveira',
      email: 'bruno.oliveira@exemplo.com',
      cidade: 'Rio de Janeiro',
    },
    {
      id: 3,
      nome: 'Carla Souza',
      email: 'carla.souza@exemplo.com',
      cidade: 'Belo Horizonte',
    },
    {
      id: 4,
      nome: 'Diego Santos',
      email: 'diego.santos@exemplo.com',
      cidade: 'Curitiba',
    },
    {
      id: 5,
      nome: 'Eduarda Lima',
      email: 'eduarda.lima@exemplo.com',
      cidade: 'Porto Alegre',
    },
    {
      id: 6,
      nome: 'Felipe Costa',
      email: 'felipe.costa@exemplo.com',
      cidade: 'Salvador',
    },
    {
      id: 7,
      nome: 'Gabriela Almeida',
      email: 'gabriela.almeida@exemplo.com',
      cidade: 'Recife',
    },
    {
      id: 8,
      nome: 'Henrique Pereira',
      email: 'henrique.pereira@exemplo.com',
      cidade: 'Fortaleza',
    },
    {
      id: 9,
      nome: 'Isabela Ferreira',
      email: 'isabela.ferreira@exemplo.com',
      cidade: 'Brasília',
    },
    {
      id: 10,
      nome: 'João Rodrigues',
      email: 'joao.rodrigues@exemplo.com',
      cidade: 'Florianópolis',
    },
  ];

  obterTodos() {
    return this.pessoas;
  }
  obterPeloId(id: number) {
    return this.pessoas.filter((pessoa) => {
      if (pessoa.id == id) {
        return true;
      }
      return false;
    });
  }

  obterPeloNome(nome: string) {
    const termo = nome.toLowerCase().trim();
    return this.pessoas.filter((pessoa) =>
      pessoa.nome.toLowerCase().includes(termo),
    );
  }

  excluir(id: number) {
    let indice = -1;
    let i = 0;
    while (i < this.pessoas.length && indice == -1) {
      if (this.pessoas[i].id == id) {
        indice = i;
      }
      i++;
    }
    if (indice != -1) return this.pessoas.splice(indice, 1);
  }

  adicionar(pessoa: Pessoa) {
    return this.pessoas.push(pessoa);
  }

  getHello(): string {
    return 'Hello World do service';
  }

  getTeste(): string {
    return 'teste';
  }
}
