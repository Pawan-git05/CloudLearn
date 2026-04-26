import express from 'express';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import { db } from '../src/api/db';
const router = express.Router();

// ─── SMTP Transporter ──────────────────────────────────────────────────────────
let transporter: nodemailer.Transporter;

// Initialize the transporter
async function initTransporter() {
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
    console.log('✅ Real SMTP Email Transporter configured');
  } else {
    console.log('⏳ Creating Ethereal Test Email account...');
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
    console.log(`✅ Ethereal Test Email Transporter ready: ${testAccount.user}`);
  }
}
initTransporter();

// Helper: Generate 6-digit OTP
function generateOTP(): string {
  return crypto.randomInt(100000, 999999).toString();
}

// Helper: Send OTP email
async function sendOTPEmail(email: string, otp: string, name?: string): Promise<boolean> {
  try {
    // Always log to console for development
    console.log(`\n╔══════════════════════════════════════╗`);
    console.log(`║  OTP for ${email}: ${otp}  ║`);
    console.log(`╚══════════════════════════════════════╝\n`);

    if (!transporter) {
      console.log('Transporter not ready yet, waiting 1s...');
      await new Promise(r => setTimeout(r, 1000));
    }

    const info = await transporter.sendMail({
      from: process.env.SMTP_USER ? `"CloudLearn" <${process.env.SMTP_USER}>` : '"CloudLearn Demo" <no-reply@cloudlearn.test>',
      to: email,
      subject: '🔐 Your CloudLearn OTP Verification Code',
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px; background: #fafafa; border-radius: 16px;">
          <div style="text-align: center; margin-bottom: 24px;">
            <h1 style="color: #ef4444; margin: 0;">Cloud<span style="color: #1a1a1a;">Learn</span></h1>
            <p style="color: #666; font-size: 14px; margin-top: 4px;">Email Verification</p>
          </div>
          <div style="background: white; padding: 24px; border-radius: 12px; border: 1px solid #e5e5e5; text-align: center;">
            <p style="color: #333; margin-bottom: 8px;">Hello${name ? ' ' + name : ''},</p>
            <p style="color: #666; font-size: 14px; margin-bottom: 20px;">Your one-time password (OTP) is:</p>
            <div style="background: #f5f5f5; padding: 16px 32px; border-radius: 8px; display: inline-block; margin-bottom: 16px;">
              <span style="font-size: 32px; font-weight: 800; letter-spacing: 8px; color: #ef4444;">${otp}</span>
            </div>
            <p style="color: #999; font-size: 12px; margin-top: 12px;">This code expires in <strong>5 minutes</strong>. Do not share it.</p>
          </div>
          <p style="color: #aaa; font-size: 11px; text-align: center; margin-top: 16px;">If you didn't request this, ignore this email.</p>
        </div>
      `,
    });

    // If using ethereal test account, log the URL to view the email
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log(`\n📬 📬 📬 TEST EMAIL SENT! View it in your browser here:`);
      console.log(`➡️  ${nodemailer.getTestMessageUrl(info)}  ⬅️\n`);
    }

    return true;
  } catch (error) {
    console.error('Email send error:', error);
    return false;
  }
}

// ─── HARDCODED ADMIN CREDENTIALS ────────────────────────────────────────────────
const ADMIN_EMAIL = 'admin@cloudlearn.com';
const ADMIN_PASSWORD = 'CloudLearn@Admin2026';
const ADMIN_NAME = 'Admin';

// ═══════════════════════════════════════════════════════════════════════════════
// STUDENT / GENERAL LOGIN
// ═══════════════════════════════════════════════════════════════════════════════
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Missing credentials' });

  const user = await db.user.findUnique({ where: { email } });
  if (!user || !user.hashedPassword) return res.status(401).json({ error: 'Invalid credentials' });

  const isValid = await bcrypt.compare(password, user.hashedPassword);
  if (!isValid) return res.status(401).json({ error: 'Invalid credentials' });

  // Return name too!
  res.json({ id: user.id, email: user.email, role: user.role, name: user.name });
});

// ═══════════════════════════════════════════════════════════════════════════════
// GOOGLE OAUTH SYNC
// ═══════════════════════════════════════════════════════════════════════════════
router.post('/sync-google', async (req, res) => {
  const { email, name } = req.body;
  if (!email) return res.status(400).json({ error: 'Missing email' });

  try {
    let existingUser = await db.user.findUnique({ where: { email } });
    if (!existingUser) {
      existingUser = await db.user.create({
        data: { email, name, role: 'STUDENT' },
      });
    }
    res.json({ id: existingUser.id, email: existingUser.email, role: existingUser.role, name: existingUser.name });
  } catch (error) {
    res.status(500).json({ error: 'Database fail' });
  }
});

// ═══════════════════════════════════════════════════════════════════════════════
// REGISTRATION OTP
// ═══════════════════════════════════════════════════════════════════════════════
router.post('/register/request-otp', async (req, res) => {
  const { email, name } = req.body;
  if (!email) return res.status(400).json({ error: 'Email required' });

  try {
    const existingUser = await db.user.findUnique({ where: { email } });
    if (existingUser) return res.status(400).json({ error: 'User already exists' });

    await db.registrationOtp.updateMany({
      where: { email, used: false },
      data: { used: true },
    });

    const otp = generateOTP();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    await db.registrationOtp.create({
      data: { email, otp, expiresAt },
    });

    // We can reuse the same sendOTPEmail function for registration
    await sendOTPEmail(email, otp, name);

    res.json({ success: true, message: 'OTP sent to your email' });
  } catch (error) {
    console.error('Registration OTP error:', error);
    res.status(500).json({ error: 'Failed to send OTP' });
  }
});

// ═══════════════════════════════════════════════════════════════════════════════
// STUDENT & FACULTY REGISTRATION
// ═══════════════════════════════════════════════════════════════════════════════
router.post('/register', async (req, res) => {
  const { name, email, password, role, otp } = req.body;

  if (!name || !email || !password || !otp) {
    return res.status(400).json({ message: "Missing data (email, password, name, otp required)" });
  }

  // Verify OTP
  const otpRecord = await db.registrationOtp.findFirst({
    where: {
      email,
      otp,
      used: false,
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: 'desc' },
  });

  if (!otpRecord) {
    return res.status(400).json({ message: "Invalid or expired OTP." });
  }

  await db.registrationOtp.update({
    where: { id: otpRecord.id },
    data: { used: true },
  });

  const existingUser = await db.user.findUnique({ where: { email } });
  if (existingUser) return res.status(400).json({ message: "User already exists" });

  let requestedRole: any = role === "INSTRUCTOR" ? "INSTRUCTOR" : "STUDENT";

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await db.user.create({
    data: { name, email, hashedPassword, role: requestedRole },
  });

  // If registering as instructor, add to verifiedFacultyEmail as pending (verified = false)
  // Admin will see this and can verify them.
  if (requestedRole === "INSTRUCTOR") {
    const existingVer = await db.verifiedFacultyEmail.findUnique({ where: { email } });
    if (!existingVer) {
      await db.verifiedFacultyEmail.create({
        data: { email, name, verified: false }
      });
    }
  }

  res.status(201).json(newUser);
});

// ═══════════════════════════════════════════════════════════════════════════════
// ADMIN LOGIN (hardcoded credentials)
// ═══════════════════════════════════════════════════════════════════════════════
router.post('/admin/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Missing credentials' });
  }

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    // Check if admin user exists in DB, create if not
    let adminUser = await db.user.findUnique({ where: { email: ADMIN_EMAIL } });
    if (!adminUser) {
      const hashedPw = await bcrypt.hash(ADMIN_PASSWORD, 10);
      adminUser = await db.user.create({
        data: { email: ADMIN_EMAIL, name: ADMIN_NAME, hashedPassword: hashedPw, role: 'ADMIN' },
      });
    }
    return res.json({ id: adminUser.id, email: adminUser.email, role: 'ADMIN', name: ADMIN_NAME });
  }

  return res.status(401).json({ error: 'Invalid admin credentials' });
});

// ═══════════════════════════════════════════════════════════════════════════════
// ADMIN: LIST VERIFIED FACULTY EMAILS
// ═══════════════════════════════════════════════════════════════════════════════
router.get('/admin/faculty-list', async (req, res) => {
  try {
    const list = await db.verifiedFacultyEmail.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch' });
  }
});

// ═══════════════════════════════════════════════════════════════════════════════
// ADMIN: ADD/VERIFY A FACULTY EMAIL
// ═══════════════════════════════════════════════════════════════════════════════
router.post('/admin/verify-faculty', async (req, res) => {
  const { email, name } = req.body;
  if (!email) return res.status(400).json({ error: 'Email required' });

  try {
    // Check if already exists
    const existing = await db.verifiedFacultyEmail.findUnique({ where: { email } });
    if (existing) {
      return res.status(400).json({ error: 'Email already verified' });
    }

    const record = await db.verifiedFacultyEmail.create({
      data: { email, name: name || null, verified: true },
    });
    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add' });
  }
});

// ═══════════════════════════════════════════════════════════════════════════════
// ADMIN: REMOVE A VERIFIED FACULTY EMAIL
// ═══════════════════════════════════════════════════════════════════════════════
router.delete('/admin/faculty/:id', async (req, res) => {
  try {
    await db.verifiedFacultyEmail.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove' });
  }
});

// ═══════════════════════════════════════════════════════════════════════════════
// FACULTY: REQUEST OTP
// ═══════════════════════════════════════════════════════════════════════════════
router.post('/faculty/request-otp', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

  try {
    // Validate password
    const user = await db.user.findUnique({ where: { email } });
    if (!user || !user.hashedPassword) return res.status(401).json({ error: 'Invalid credentials' });
    const isValid = await bcrypt.compare(password, user.hashedPassword);
    if (!isValid) return res.status(401).json({ error: 'Invalid credentials' });
    if (user.role !== 'INSTRUCTOR') return res.status(403).json({ error: 'Access denied: Not an instructor' });

    // Check if email is admin-verified
    const verified = await db.verifiedFacultyEmail.findUnique({ where: { email } });
    if (!verified || !verified.verified) {
      return res.status(403).json({ error: 'This email is not verified by admin. Contact your administrator.' });
    }

    // Invalidate any existing unused OTPs for this email
    await db.facultyOtp.updateMany({
      where: { email, used: false },
      data: { used: true },
    });

    // Generate new OTP
    const otp = generateOTP();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    await db.facultyOtp.create({
      data: { email, otp, expiresAt },
    });

    // Send OTP
    await sendOTPEmail(email, otp, verified.name || undefined);

    res.json({ success: true, message: 'OTP sent to your email' });
  } catch (error) {
    console.error('Request OTP error:', error);
    res.status(500).json({ error: 'Failed to send OTP' });
  }
});

// ═══════════════════════════════════════════════════════════════════════════════
// FACULTY: VERIFY OTP & LOGIN
// ═══════════════════════════════════════════════════════════════════════════════
router.post('/faculty/verify-otp', async (req, res) => {
  const { email, password, otp } = req.body;
  if (!email || !password || !otp) return res.status(400).json({ error: 'Email, password, and OTP required' });

  try {
    // Validate password
    const user = await db.user.findUnique({ where: { email } });
    if (!user || !user.hashedPassword) return res.status(401).json({ error: 'Invalid credentials' });
    const isValid = await bcrypt.compare(password, user.hashedPassword);
    if (!isValid) return res.status(401).json({ error: 'Invalid credentials' });

    // Find the latest unused OTP for this email
    const otpRecord = await db.facultyOtp.findFirst({
      where: {
        email,
        otp,
        used: false,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!otpRecord) {
      return res.status(401).json({ error: 'Invalid or expired OTP. Please request a new one.' });
    }

    // Mark OTP as used
    await db.facultyOtp.update({
      where: { id: otpRecord.id },
      data: { used: true },
    });

    res.json({ id: user.id, email: user.email, role: user.role, name: user.name });
  } catch (error) {
    console.error('Verify OTP error:', error);
    res.status(500).json({ error: 'Verification failed' });
  }
});

export default router;
