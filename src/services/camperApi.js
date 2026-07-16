import axios from 'axios';

axios.defaults.baseURL = 'https://66b1f8e71ca8ad33d4f5f63e.mockapi.io/';

export const fetchCampers = (params = {}) =>
  axios.get('campers', { params }).then((r) => ({ items: r.data.items, total: r.data.total }));

export const fetchCamper = (id) => axios.get(`campers/${id}`).then((r) => r.data);
