/**
 * src/services/presensiService.js
 * Service frontend untuk komunikasi API sesi belajar mengajar dan presensi.
 */
import api from './api';

export const presensiService = {
  /**
   * Mengambil data sesi mengajar, materi/tugas, dan daftar presensi siswa
   */
  getSession: async (jadwalId, tanggal = '') => {
    const query = tanggal ? `?tanggal=${tanggal}` : '';
    const response = await api.get(`/presensi/sesi/${jadwalId}${query}`);
    return response.data;
  },

  /**
   * Memulai sesi mengajar
   */
  startSession: async (jadwalId, tanggal = '') => {
    const response = await api.post(`/presensi/sesi/${jadwalId}/start`, { tanggal });
    return response.data;
  },

  /**
   * Menyimpan presensi siswa, materi pembelajaran, tugas, dan kuis
   */
  saveSession: async (jadwalId, payload) => {
    const response = await api.post(`/presensi/sesi/${jadwalId}/save`, payload);
    return response.data || response;
  },

  /**
   * Menyelesaikan sesi mengajar
   */
  finishSession: async (jadwalId, payload = {}) => {
    const response = await api.post(`/presensi/sesi/${jadwalId}/finish`, payload);
    return response.data || response;
  },

  getRekapitulasi: async (params = {}) => {
    const validParams = Object.entries(params).reduce((result, [key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        result[key] = value;
      }
      return result;
    }, {});
    const query = new URLSearchParams(validParams).toString();
    const response = await api.get(`/presensi/rekapitulasi${query ? `?${query}` : ''}`);
    return response.data;
  },

  getBulanan: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const response = await api.get(`/presensi/bulanan${query ? `?${query}` : ''}`);
    return response.data;
  },

};

export default presensiService;
