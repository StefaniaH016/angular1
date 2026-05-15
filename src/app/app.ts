import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from './services/api.service';
import { User } from './models/user.interface';
import { Post } from './models/post.interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  // Estado de Usuarios 
  usuarios = signal<User[]>([]);
  cargando = signal<boolean>(false);
  error = signal<string | null>(null);

  // variables nuevas para post
  posts = signal<Post[]>([]);
  cargandoPosts = signal<boolean>(false);
  errorPosts = signal<string | null>(null);

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    // Carga de Usuarios 
    this.cargando.set(true);
    this.apiService.obtenerUsuarios().subscribe({
      next: (data) => {
        this.usuarios.set(data);
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set('Error al cargar los usuarios');
        this.cargando.set(false);
      }
    });

    // Activa el estado de carga y solicita los posts al servicio
    this.cargandoPosts.set(true);
    this.apiService.obtenerPosts().subscribe({
      // Si hay éxito guarda los posts y oculta el indicador de carga
      next: (data) => {
        this.posts.set(data);
        this.cargandoPosts.set(false);
      },
      // Si hay error guarda el mensaje de fallo y oculta el indicador de carga
      error: (err) => {
        this.errorPosts.set('Error al cargar los posts');
        this.cargandoPosts.set(false);
      }
    });
  }
}
