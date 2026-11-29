/**
 * src/services/kelasService.js
 * Service untuk komunikasi API manajemen kelas.
 */
import api from './api';

export const kelasService = {
  /**
   * Mengambil daftar seluruh kelas dari database
   */
  getAllClasses: async (tingkat = '') => {
    const params = tingkat && tingkat !== 'Semua' ? `?tingkat=${tingkat}` : '';
    const response = await api.get(`/kelas${params}`);
    return response.data || [];
  },

  /**
   * Mengambil detail kelas beserta daftar siswa
   */
  getClassDetail: async (id) => {
    const response = await api.get(`/kelas/${id}`);
    return response.data;
  },

};

export default kelasService;
