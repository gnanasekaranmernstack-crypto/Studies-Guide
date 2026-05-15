import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Admin from '../models/Admin.js';
import connectDB from '../config/db.js';

dotenv.config();

connectDB();

const seedAdmin = async () => {
  try {
    await Admin.deleteMany();

    const admin = await Admin.create({
      name: 'Super Admin',
      email: process.env.ADMIN_EMAIL || 'admin@studiesguide.com',
      password: process.env.ADMIN_PASSWORD || 'admin123',
    });

    console.log('Admin seeded successfully:', admin.email);
    process.exit();
  } catch (error) {
    console.error('Error seeding admin:', error.message);
    process.exit(1);
  }
};

seedAdmin();
