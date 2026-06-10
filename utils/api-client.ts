import { APIRequestContext } from '@playwright/test';

export class ReqresApi {

  constructor(private request: APIRequestContext) {}

  async getUsers(pageNumber: number) {
    return this.request.get(`/api/users?page=${pageNumber}`);
  }

  async createUser(payload: object) {
    return this.request.post('/api/users', {
      data: payload
    });
  }

  async updateUser(id: number, payload: object) {
    return this.request.put(`/api/users/${id}`, {
      data: payload
    });
  }

  async deleteUser(id: number) {
    return this.request.delete(`/api/users/${id}`);
  }

  async login(payload: object) {
    return this.request.post('/api/login', {
      data: payload
    });
  }
}