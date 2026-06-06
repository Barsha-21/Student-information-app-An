import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { Student } from './components/student/student';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Student, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'student-info-app';
}
