// user-list.ts é o "Cérebro" da lista, ele comanda o buscador (Service) e guarda os nomes dos usuários para mostrar na tela.


import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; //É o que faz o *ngFor funcionar. Sem ele não consegue repetir a lista de nomes na tela.
import { UserService } from '../../services/user'; // É o arquivo que tem o link da API. É quem vai lá buscar os dados para você.
import { User } from '../../models/user'; // É o molde. Ele garante que o código saiba que o usuário tem nome, id e e-mail.
import { RouterLink } from '@angular/router'; 

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule, RouterLink], 
  templateUrl: './users-list.html',
  styleUrl: './users-list.css'
})
export class UsersList implements OnInit {
   usuarios: User[] = [];
  carregando: boolean = true;
  erro: boolean = false;

  constructor(private userService: UserService, private cdr: ChangeDetectorRef,) {}

  ngOnInit(): void {
    this.obterTodosOsUsuarios();
  }

  obterTodosOsUsuarios(): void {

    this.userService.listarUsuarios().subscribe({
      next: (dados) => {
        this.usuarios = dados;
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao buscar usuários:', erro);
        this.erro = true;
        this.carregando = false;
      }
    });
  }
}