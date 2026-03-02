import simpleRestProvider from 'ra-data-simple-rest';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

/**
 * React Admin data provider - Laravel API adapter.
 * A ra-data-simple-rest kezeli a standard REST konvenciokat:
 * GET /resource, GET /resource/:id, POST, PUT, DELETE
 */
export const dataProvider = simpleRestProvider(API_BASE);
