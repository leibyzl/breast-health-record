// Shared Tailwind config and utilities for 乳腺健康档案

// Tailwind configuration
window.tailwind && (tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: '#0891B2',
        'primary-light': '#22D3EE',
        'primary-dark': '#0E7490',
        cta: '#22C55E',
        'cta-hover': '#16A34A',
        surface: '#F0FDFA',
        'surface-alt': '#ECFEFF',
        heading: '#134E4A',
        body: '#1E293B',
        muted: '#475569',
        border: '#CBD5E1',
        'border-light': '#E2E8F0',
        danger: '#EF4444',
        'danger-light': '#FEF2F2',
        warning: '#F59E0B',
        'warning-light': '#FFFBEB',
        info: '#3B82F6',
        'info-light': '#EFF6FF',
      },
      fontFamily: {
        heading: ['Figtree', 'Noto Sans SC', 'sans-serif'],
        body: ['Noto Sans SC', 'Figtree', 'sans-serif'],
      },
    },
  },
});

// ===== Mock Data Store =====
const DEFAULT_PATIENTS = [
  {
    id: 'BH-2025-003182',
    name: '王丽华',
    gender: '女',
    age: 52,
    birthday: '1974-03-15',
    phone: '138****5678',
    doctor: '张明',
    diagnosisDate: '2025-01-10',
    stage: 'IIA',
    tnm: 'T2N0M0',
    pathType: '浸润性导管癌 (IDC)',
    grade: 'II级',
    tumorSize: '2.3 × 1.8 cm',
    lymphNode: '前哨淋巴结 0/3 阴性',
    margin: '阴性 (净切缘)',
    ki67: '20%',
    molecularType: 'Luminal A',
    er: '阳性 (90%)',
    pr: '阳性 (75%)',
    her2: '阴性 (1+)',
    treatmentPhase: '术后随访',
    currentTreatment: '内分泌治疗中',
    nextVisit: '2026-04-15',
    password: '123456',
  },
  {
    id: 'BH-2025-004501',
    name: '李秀英',
    gender: '女',
    age: 45,
    birthday: '1981-08-22',
    phone: '139****2345',
    doctor: '张明',
    diagnosisDate: '2025-06-18',
    stage: 'IA',
    tnm: 'T1cN0M0',
    pathType: '浸润性导管癌 (IDC)',
    grade: 'I级',
    tumorSize: '1.5 × 1.2 cm',
    lymphNode: '前哨淋巴结 0/2 阴性',
    margin: '阴性',
    ki67: '12%',
    molecularType: 'Luminal A',
    er: '阳性 (95%)',
    pr: '阳性 (80%)',
    her2: '阴性 (0)',
    treatmentPhase: '化疗中',
    currentTreatment: 'TC方案 第4周期',
    nextVisit: '2026-03-28',
    password: '123456',
  },
  {
    id: 'BH-2025-005873',
    name: '陈美玲',
    gender: '女',
    age: 38,
    birthday: '1988-01-10',
    phone: '137****8901',
    doctor: '李芳',
    diagnosisDate: '2025-09-05',
    stage: 'IIB',
    tnm: 'T2N1M0',
    pathType: '浸润性导管癌 (IDC)',
    grade: 'III级',
    tumorSize: '3.1 × 2.5 cm',
    lymphNode: '腋窝淋巴结 2/12 阳性',
    margin: '阴性',
    ki67: '45%',
    molecularType: 'Luminal B (HER2-)',
    er: '阳性 (60%)',
    pr: '阳性 (30%)',
    her2: '阴性 (1+)',
    treatmentPhase: '新辅助化疗',
    currentTreatment: 'AC-T方案 第6周期',
    nextVisit: '2026-03-20',
    password: '123456',
  },
];

// Data access
function getPatients() {
  const stored = localStorage.getItem('breast_health_patients');
  if (stored) return JSON.parse(stored);
  localStorage.setItem('breast_health_patients', JSON.stringify(DEFAULT_PATIENTS));
  return DEFAULT_PATIENTS;
}

function savePatients(patients) {
  localStorage.setItem('breast_health_patients', JSON.stringify(patients));
}

function getPatientById(id) {
  return getPatients().find(p => p.id === id);
}

function addPatient(patient) {
  const patients = getPatients();
  patients.push(patient);
  savePatients(patients);
}

function updatePatient(id, data) {
  const patients = getPatients();
  const idx = patients.findIndex(p => p.id === id);
  if (idx !== -1) {
    patients[idx] = { ...patients[idx], ...data };
    savePatients(patients);
  }
}

function generatePatientId() {
  const year = new Date().getFullYear();
  const num = String(Math.floor(Math.random() * 900000) + 100000);
  return `BH-${year}-${num}`;
}

// Session management
function setSession(role, userId) {
  sessionStorage.setItem('health_role', role);
  sessionStorage.setItem('health_user', userId);
}

function getSession() {
  return {
    role: sessionStorage.getItem('health_role'),
    user: sessionStorage.getItem('health_user'),
  };
}

function logout() {
  sessionStorage.removeItem('health_role');
  sessionStorage.removeItem('health_user');
  window.location.href = 'index.html';
}

function requireAuth(expectedRole) {
  const { role } = getSession();
  if (!role || (expectedRole && role !== expectedRole)) {
    window.location.href = 'index.html';
    return false;
  }
  return true;
}
