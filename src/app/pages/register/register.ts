import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,

  imports: [
    FormsModule,
    CommonModule,
    RouterLink
  ],

  templateUrl: './register.html',
  styleUrl: './register.css'
})

export class Register {

  showPassword = false;

profilePreview:any = '';

passwordStrength = '';

passwordStrengthText = '';

  // ==========================
  // ACCOUNT INFO
  // ==========================

  fullName = '';
  studentId = '';
  username = '';
  password = '';

  // ==========================
  // PERSONAL INFO
  // ==========================

  sex = 'Male';
  birth = '';
  age = '';
  city = '';
  phone = '';

  // ==========================
  // EXTRA INFO
  // ==========================

  bio = '';
  interests = '';
  role = '';
  adminKey = '';

  // ==========================
  // PROFILE IMAGE
  // ==========================

  profileImage: string =
    'https://i.imgur.com/6VBx3io.png';

  constructor(private router: Router) {}

  // ==========================
  // REGISTER
  // ==========================

  register() {
if(!this.role){

  alert(
    'Select role first'
  );

  return;

}

if(
  this.password.length < 8
){

  alert(
    'Password too short'
  );

  return;

}

if(
  isNaN(Number(this.studentId))
){

  alert(
    'Student ID numbers only'
  );

  return;

}

const users = JSON.parse(
  localStorage.getItem('users') || '[]'
);

const usernameExists =
users.find(
  (u:any)=>

  u.username ===
  this.username
);

if(usernameExists){

  alert(
    'Username already exists'
  );

  return;

}

const idExists =
users.find(
  (u:any)=>

  u.studentId ===
  this.studentId
);

if(idExists){

  alert(
    'Student ID already used'
  );

  return;

}
  const ADMIN_KEY = 'ADMINONLY2026';

  if (
    this.role &&
    this.role.toLowerCase() === 'admin'
  ) {

    if (
      !this.adminKey ||
      this.adminKey.trim() !== ADMIN_KEY
    ) {

      alert('Invalid Admin Secret Key');
      return;

    }

  }

  const userData = {

    fullName: this.fullName,
    username: this.username,
    password: this.password,
    role: this.role,
    sex: this.sex,
    age: this.age,
    city: this.city,
    phone: this.phone,
    bio: this.bio,
    interests: this.interests,
    studentId: this.studentId,
    profileImage: this.profileImage || ''

  };

  users.push(userData);

  localStorage.setItem(
    'users',
    JSON.stringify(users)
  );

  alert('Account Created Successfully');

  window.location.href = '/login';

}

  goLogin() {

    this.router.navigate(['/login']);

  }
numbersOnly(event:any){

  event.target.value =
  event.target.value.replace(
    /[^0-9]/g,
    ''
  );

  this.studentId =
  event.target.value;

}

numbersOnlyPhone(event:any){

  event.target.value =
  event.target.value.replace(
    /[^0-9]/g,
    ''
  );

  this.phone =
  event.target.value;

}

formatName(){

  this.fullName =
  this.fullName.replace(
    /\b\w/g,

    (char:string)=>
    char.toUpperCase()
  );

}

formatUsername(){

  this.username =
  this.username
  .replace(/\s/g,'')

  .toLowerCase();

}

checkPasswordStrength(){

  const pass =
  this.password;

  if(pass.length < 8){

    this.passwordStrength =
    'weak';

    this.passwordStrengthText =
    'Weak Password';

  }

  else if(

    /[A-Z]/.test(pass) &&
    /[0-9]/.test(pass) &&
    /[!@#$%^&*]/.test(pass)

  ){

    this.passwordStrength =
    'strong';

    this.passwordStrengthText =
    'Strong Password';

  }

  else{

    this.passwordStrength =
    'medium';

    this.passwordStrengthText =
    'Medium Password';

  }

}

onImageSelected(event:any){

  const file =
  event.target.files[0];

  if(!file) return;

  if(
    !file.type.includes('image')
  ){

    alert('Image only');

    return;

  }

  const reader =
  new FileReader();

  reader.onload = ()=>{

    this.profilePreview =
    reader.result;

    this.profileImage =
reader.result as string;

  };

  reader.readAsDataURL(file);

}
}