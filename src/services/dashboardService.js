/**
 * src/services/dashboardService.js
 * Service untuk mengambil data analitik dan statistik dashboard dari backend.
 */
import api from './api';

export const dashboardService = {
  /**
   * Mengambil jadwal mengajar hari ini untuk dashboard guru
   */
  getGuruDashboard: async () => {
    const response = await api.get('/dashboard/guru');
    return response.data;
  },

};

export default dashboardService;
