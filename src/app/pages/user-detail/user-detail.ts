// vai pegar o id da URL vai buscar o usuario na API e mostrar carregando se precisar 
// vai mostrar erro e depois gardar os dados na variavel usuario

import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router'; 
import { UserService } from '../../services/user';
import { User } from '../../models/user';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './user-detail.html',
  styleUrl: './user-detail.css'
})
export class UserDetail implements OnInit {
  usuario?: User;
  
  carregando: boolean = true; 
  mensagem: string = '';

  constructor(
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id'); 

      if (id) {
        this.carregando = true; 
        
        this.userService.buscarUsuarioPorId(Number(id)).subscribe({
          next: (dados) => {
            this.usuario = dados;
            this.carregando = false; 
            this.cdr.detectChanges();
          },
          error: (err) => {
            this.mensagem = 'Usuário não encontrado'; 
            this.carregando = false;
            this.cdr.detectChanges();
          }
        });
      }
    });
  }
}