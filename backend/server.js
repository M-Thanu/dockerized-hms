const express = require('express');
const cors = require('cors');
const promClient = require('prom-client');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

const { Pool } = require('pg');

// Use 'db' as our connection name
const db = new Pool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'hms',
  port: process.env.DB_PORT || 5432,
});

// ===== PROMETHEUS METRICS SETUP =====
const register = new promClient.Registry();
promClient.collectDefaultMetrics({ register });

const httpRequestDuration = new promClient.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  registers: [register]
});

const httpRequestCounter = new promClient.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code'],
  registers: [register]
});

app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = (Date.now() - start) / 1000;
    httpRequestDuration.labels(req.method, req.route?.path || req.path, res.statusCode).observe(duration);
    httpRequestCounter.labels(req.method, req.route?.path || req.path, res.statusCode).inc();
  });
  next();
});

// ===== HEALTH & METRICS =====
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.get('/metrics', async (req, res) => {
  res.setHeader('Content-Type', register.contentType);
  res.send(await register.metrics());
});

// ===== APPLICATION ROUTES =====

// 1. Get Categories
app.get('/api/categories', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM categories');
    res.json({ data: result.rows });
  } catch (error) {
    console.error('DB error:', error);
    res.status(500).json({ error: error.message });
  }
});

// 2. Get Doctors by Category
app.get('/api/doctors/category/:categoryId', async (req, res) => {
  const { categoryId } = req.params;
  try {
    // FIXED: Changed 'pool' to 'db' and matched the format { data: ... }
     const result = await db.query(
      `SELECT 
        d.doctor_id, 
        d.name AS full_name, 
        d.experience AS experience_years,
        d.specialization AS qualification,
        c.category_name
       FROM doctors d 
       JOIN categories c ON d.category_id = c.category_id 
       WHERE d.category_id = $1`, 
      [categoryId]
    );
    res.json({ data: result.rows });
  } catch (err) {
    console.error('DB error:', err);
    res.status(500).json({ error: 'Server Error' });
  }
});

// Get available time slots for a doctor
app.get('/api/timeslots/:doctorId', async (req, res) => {
  const { doctorId } = req.params;
  try {
    const result = await db.query(
      'SELECT * FROM timeslots WHERE doctor_id = $1 AND is_available = TRUE ORDER BY slot_date, slot_time',
      [doctorId]
    );
    res.json({ data: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server Error' });
  }
});

// Create a new patient
app.post('/api/patients', async (req, res) => {
  const { full_name, date_of_birth, gender, phone, email, address } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO patients (full_name, date_of_birth, gender, phone, email, address) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [full_name, date_of_birth, gender, phone, email, address]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create patient' });
  }
});

// Create an appointment
app.post('/api/appointments', async (req, res) => {
  const { patient_id, doctor_id, slot_id, appointment_date, appointment_time, notes } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO appointments (patient_id, doctor_id, slot_id, appointment_date, appointment_time, notes) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [patient_id, doctor_id, slot_id, appointment_date, appointment_time, notes]
    );
    // Mark slot as unavailable
    await db.query('UPDATE timeslots SET is_available = FALSE WHERE slot_id = $1', [slot_id]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create appointment' });
  }
});

// ===== ERROR HANDLING =====
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 HMS Backend running on port ${PORT}`);
});