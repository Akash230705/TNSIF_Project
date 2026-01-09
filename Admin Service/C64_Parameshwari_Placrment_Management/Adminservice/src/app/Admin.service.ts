import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  API = "http://localhost:8087";

  constructor(private http: HttpClient) {}

  // Register a new Admin
  public registerAdmin(AdminData: any) {
    return this.http.post(`${this.API}/admin`, AdminData); // Adjusted to match backend endpoint
  }

  // Get all Admins
  public getAdmins() {
    return this.http.get(`${this.API}/admin`); // Adjusted to match backend endpoint
  }

  // Delete an Admin by ID
  public deleteAdmin(AdminId: number) {
    
    return this.http.delete(`${this.API}/admin/${AdminId}`); // Adjusted to match backend endpoint
  }

  // Update an Admin
  public updateAdmin(Admin: any) {
    const AdminId = Admin.id || Admin.AdminId; // Ensure compatibility
    return this.http.put(`${this.API}/admin/${AdminId}`, Admin); // Adjusted to match backend endpoint
  }
}
