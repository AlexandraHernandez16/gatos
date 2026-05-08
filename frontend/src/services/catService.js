import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL

export const getCats = () => axios.get(API_URL)

export const getCat = (id) => axios.get(`${API_URL}${id}/`)

export const createCat = (data) => axios.post(API_URL, data)

export const updateCat = (id, data) => axios.put(`${API_URL}${id}/`, data)

export const deleteCat = (id) => axios.delete(`${API_URL}${id}/`)
