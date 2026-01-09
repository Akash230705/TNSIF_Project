import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AdminService } from './Admin.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Admindetails';

  constructor(private adminService: AdminService) {}

  AdminDetails: any[] = [];
  AdminToUpdate = {
    id: null,
    username: '',
    password: '',
    role: '',
    
  };

  ngOnInit(): void {
    this.getAdminDetails();
  }

  // Register a new Admin
  register(registerForm: NgForm): void {
    this.adminService.registerAdmin(registerForm.value).subscribe(
      (response: any) => {
        console.log('Admin registered:', response);
        registerForm.reset();
        this.getAdminDetails();
      },
      (error: any) => {
        console.error('Error registering Admin:', error);
      }
    );
  }

  // Get all Admins
  getAdminDetails(): void {
    this.adminService.getAdmins().subscribe(
      (response: any) => {
        console.log('Fetched Admins:', response);
        if (Array.isArray(response)) {
          this.AdminDetails = response.map(admin => ({
            ...admin,
            id: admin.id || admin.AdminId
          }));
        } else {
          console.error('Unexpected response structure:', response);
        }
      },
      (error: any) => {
        console.error('Error fetching Admins:', error);
      }
    );
  }

  // Delete an Admin
  deleteAdmin(admin: any): void {
    if (!admin.id) {
      console.error('Admin ID is undefined. Cannot delete Admin.');
      return;
    }
    console.log('Deleting Admin with ID:', admin.id);
    this.adminService.deleteAdmin(admin.id).subscribe(
      (response: any) => {
        console.log('Admin deleted:', response);
        this.getAdminDetails();
      },
      (error: any) => {
        console.error('Error deleting Admin:', error);
      }
    );
  }

  // Edit an Admin
  edit(admin: any): void {
    this.AdminToUpdate = { ...admin };
  }

  // Update an Admin
  updateAdmin(): void {
    this.adminService.updateAdmin(this.AdminToUpdate).subscribe(
      (response: any) => {
        console.log('Admin updated:', response);
        this.getAdminDetails();
      },
      (error: any) => {
        console.error('Error updating Admin:', error);
      }
    );
  }
}

