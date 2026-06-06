import { Component } from '@angular/core';

@Component({
  selector: 'app-student',
  imports: [],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Student {
  // Student data for String Interpolation
  student = {
    name: 'John Doe',
    email: 'john@gmail.com',
    course: 'Angular Masterclass',
    mobile: '+1 (555) 000-1234'
  };

  // Property for Property Binding
  profileImage = 'https://ui-avatars.com/api/?name=John+Doe&background=2563eb&color=fff&size=128';
  cardBorderColor = '#2563eb';
}
