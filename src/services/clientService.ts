import axios from 'axios';

const API_URL = 'http://localhost:8080/api'; 

export default {
  getLegacyClients() {
    return axios.get(`${API_URL}/legacy/clients`);
  },
  migrateClient(id: number) {
    return axios.post(`${API_URL}/migrate/${id}`);
  },
  getNewClients() {
    return axios.get(`${API_URL}/new/clients`);
  }
};
