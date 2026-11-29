/**
 * src/services/jadwalService.js
 * Service frontend untuk komunikasi API jadwal pelajaran & mata pelajaran.
 */
import api from './api';

export const jadwalService = {
  /**
   * Mengambil jadwal mengajar guru yang sedang login
   */
  getTeacherSchedules: async () => {
    const response = await api.get('/jadwal/guru');
    return response.data || [];
  },

  /**
   * Mengambil seluruh daftar mata pelajaran
   */
  getAllSubjects: async () => {
    const response = await api.get('/jadwal/mata-pelajaran');
    return response.data || [];
  },

};

export default jadwalService;
