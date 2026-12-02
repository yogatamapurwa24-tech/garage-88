import React, { useState, useEffect, useMemo } from 'react';
import {
  Wrench,
  Cog,
  Droplets,
  Gauge,
  Disc,
  Flame,
  ShieldCheck,
  Car,
  Bike,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Search,
  Calendar,
  Phone,
  MapPin,
  Star,
  Plus,
  Trash2,
  Edit3,
  Lock,
  LogOut,
  Download,
  ChevronDown,
  Sparkles,
  Bell,
  History,
  FileText,
  Menu,
  X,
  Award,
  Users,
  TrendingUp,
  DollarSign,
  ArrowRight,
  Copy,
  Check,
  Tag,
  MessageCircle,
  Zap,
  Thermometer,
  Activity,
} from 'lucide-react';

// ============================================================================
// INITIAL DATA & CONSTANTS
// ============================================================================

const STATUS_STEPS = [
  { id: 1, label: 'Booking diterima', desc: 'Jadwal servis terdaftar di sistem GARAGE 88.' },
  { id: 2, label: 'Kendaraan menunggu pemeriksaan', desc: 'Unit telah tiba di area penerimaan (Service Bay).' },
  { id: 3, label: 'Sedang diperiksa mekanik', desc: 'Inspeksi menyeluruh & diagnosa komputer/fisik.' },
  { id: 4, label: 'Menunggu persetujuan pelanggan', desc: 'Rincian estimasi biaya & suku cadang siap dikonfirmasi.' },
  { id: 5, label: 'Sedang dalam pengerjaan', desc: 'Mekanik sedang melakukan servis & penggantian part.' },
  { id: 6, label: 'Proses selesai', desc: 'Quality Control (QC) & test drive akhir selesai.' },
  { id: 7, label: 'Kendaraan siap diambil', desc: 'Unit bersih, teruji, dan siap serah terima.' },
];

const INITIAL_SERVICES = [
  // LAYANAN MOTOR (8)
  {
    id: 'm-1',
    category: 'Motor',
    name: 'Servis Ringan Motor',
    description: 'Pembersihan throttle body/karburator, cek busi, filter udara, penyetelan rantai, dan inspeksi 25 titik keselamatan.',
    laborCost: 65000,
    partsCost: 35000,
    duration: '45 - 60 Menit',
    featured: true,
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'm-2',
    category: 'Motor',
    name: 'Servis Besar Motor',
    description: 'Overhaul mesin atas & bawah, skir klep, pembersihan ruang bakar (carbon clean), dan penggantian paking mesin.',
    laborCost: 350000,
    partsCost: 250000,
    duration: '4 - 6 Jam',
    featured: false,
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'm-3',
    category: 'Motor',
    name: 'Ganti Oli Motor',
    description: 'Penggantian oli mesin & oli gardan (matic) dengan pelumas full synthetic berkualitas tinggi serta pembersihan filter.',
    laborCost: 20000,
    partsCost: 75000,
    duration: '20 - 30 Menit',
    featured: true,
    image: 'https://images.unsplash.com/photo-1635073908681-b4dfbd6015e8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'm-4',
    category: 'Motor',
    name: 'Tune Up Motor',
    description: 'Optimalisasi performa mesin, kalibrasi injektor dengan ultrasonic cleaner, reset ECU, dan penyetelan AFR.',
    laborCost: 95000,
    partsCost: 55000,
    duration: '60 - 90 Menit',
    featured: true,
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'm-5',
    category: 'Motor',
    name: 'Servis CVT',
    description: 'Bongkar pasang & pembersihan area CVT, pelumasan pulley, pengecekan v-belt, roller, dan kampas ganda.',
    laborCost: 60000,
    partsCost: 40000,
    duration: '45 - 60 Menit',
    featured: false,
    image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'm-6',
    category: 'Motor',
    name: 'Perbaikan Kelistrikan Motor',
    description: 'Diagnosa sistem pengisian (spul & kiprok), pemeriksaan aki, perbaikan jalur kabel, sensor injeksi, dan penerangan.',
    laborCost: 85000,
    partsCost: 65000,
    duration: '60 - 120 Menit',
    featured: false,
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'm-7',
    category: 'Motor',
    name: 'Penggantian Kampas Rem Motor',
    description: 'Penggantian kampas rem depan/belakang (cakram/tromol), pembersihan kaliper, dan bleeding minyak rem.',
    laborCost: 30000,
    partsCost: 65000,
    duration: '30 - 45 Menit',
    featured: false,
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'm-8',
    category: 'Motor',
    name: 'Penggantian Ban Motor',
    description: 'Bongkar pasang ban tubeless menggunakan mesin tire changer khusus motor agar velg bebas baret, plus pentil baru.',
    laborCost: 25000,
    partsCost: 285000,
    duration: '30 - 45 Menit',
    featured: false,
    image: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=900&q=80',
  },

  // LAYANAN MOBIL (8)
  {
    id: 'c-1',
    category: 'Mobil',
    name: 'Servis Berkala Mobil',
    description: 'Perawatan kelipatan 10.000 km meliputi pengecekan 40 titik komponen mesin, rem, fluida, suspensi, dan scanner OBD2.',
    laborCost: 275000,
    partsCost: 325000,
    duration: '2 - 3 Jam',
    featured: true,
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'c-2',
    category: 'Mobil',
    name: 'Ganti Oli Mesin Mobil',
    description: 'Penggantian oli mesin synthetic (4L), filter oli baru, engine flush opsional, dan pengecekan kebocoran seal.',
    laborCost: 75000,
    partsCost: 425000,
    duration: '45 Menit',
    featured: true,
    image: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'c-3',
    category: 'Mobil',
    name: 'Tune Up Mesin Mobil',
    description: 'Gurahn ruang bakar (carbon clean), kalibrasi throttle body, pembersihan injektor, pengecekan busi & koil pengapian.',
    laborCost: 300000,
    partsCost: 180000,
    duration: '2 - 3 Jam',
    featured: true,
    image: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'c-4',
    category: 'Mobil',
    name: 'Spooring dan Balancing',
    description: 'Penyelarasan sudut roda 3D komputerisasi (camber, caster, toe) dan balancing 4 roda untuk kestabilan berkendara.',
    laborCost: 220000,
    partsCost: 30000,
    duration: '60 - 90 Menit',
    featured: true,
    image: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'c-5',
    category: 'Mobil',
    name: 'Servis Rem Mobil',
    description: 'Pembersihan disc brake & kampas rem 4 roda, pelumasan pin kaliper, penyetelan rem tangan, dan kuras minyak rem DOT 4.',
    laborCost: 175000,
    partsCost: 225000,
    duration: '90 Menit',
    featured: true,
    image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'c-6',
    category: 'Mobil',
    name: 'Servis AC Mobil',
    description: 'Flushing freon R134a dengan mesin recovery otomatis, ganti oli kompresor, pembersihan kondensor & filter kabin.',
    laborCost: 200000,
    partsCost: 250000,
    duration: '90 - 120 Menit',
    featured: true,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'c-7',
    category: 'Mobil',
    name: 'Perbaikan Kaki-Kaki',
    description: 'Inspeksi & penggantian tie rod, ball joint, bushing arm, link stabil, dan shockbreaker untuk kenyamanan suspensi.',
    laborCost: 350000,
    partsCost: 450000,
    duration: '3 - 4 Jam',
    featured: false,
    image: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'c-8',
    category: 'Mobil',
    name: 'Pemeriksaan Sistem Kelistrikan',
    description: 'Full diagnostic scan ECU, tes kesehatan aki & alternator, perbaikan wiring harness, sensor mesin, dan modul kelistrikan.',
    laborCost: 200000,
    partsCost: 100000,
    duration: '1 - 2 Jam',
    featured: false,
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80',
  },
];

const INITIAL_PROMOS = [
  {
    id: 'p-1',
    title: 'DISKON 20% SERVIS BERKALA',
    subtitle: 'Potongan biaya jasa servis berkala mobil & servis lengkap motor khusus booking online.',
    code: 'G88SERVIS20',
    discountPercent: 20,
    validUntil: '31 Desember 2026',
    badge: 'TERLARIS',
    active: true,
  },
  {
    id: 'p-2',
    title: 'PAKET GANTI OLI + TUNE UP',
    subtitle: 'Hemat 15% untuk bundling ganti oli full synthetic + tune up injeksi & gratis cek aki.',
    code: 'OLITUNEUP15',
    discountPercent: 15,
    validUntil: '31 Desember 2026',
    badge: 'BUNDLING HEMAT',
    active: true,
  },
  {
    id: 'p-3',
    title: 'PROMO SPOORING & BALANCING',
    subtitle: 'Diskon 10% Spooring 3D + Balancing 4 Roda + Gratis Nitrogen & Inspeksi Kaki-Kaki.',
    code: 'KAKIKAKI10',
    discountPercent: 10,
    validUntil: '31 Desember 2026',
    badge: 'KHUSUS MOBIL',
    active: true,
  },
];

const INITIAL_MECHANICS = [
  {
    id: 'mec-1',
    name: 'Hendra Wijaya, S.T.',
    role: 'Chief Workshop & Engine Specialist',
    experience: '14 Tahun',
    certifications: ['BNSP Otomotif Level IV', 'Bosch Master Diagnostic'],
    specialty: 'Engine Overhaul & ECU Tuning',
    status: 'Tersedia',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'mec-2',
    name: 'Rizky Pratama',
    role: 'Senior Car & Undercarriage Tech',
    experience: '9 Tahun',
    certifications: ['ASE Suspension & Brakes', 'Hunter 3D Alignment Certified'],
    specialty: 'Spooring, Kaki-Kaki & Rem',
    status: 'Menangani Unit',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'mec-3',
    name: 'Dimas Saputra',
    role: 'Lead Motorcycle & CVT Specialist',
    experience: '8 Tahun',
    certifications: ['Yamaha Gold Technical Academy', 'Honda BigBike Certified'],
    specialty: 'Tune Up Injeksi, CVT & Sport 250cc+',
    status: 'Tersedia',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'mec-4',
    name: 'Budi Santoso',
    role: 'Automotive Electrical & AC Expert',
    experience: '11 Tahun',
    certifications: ['Denso AC Specialist', 'Auto Electrical Master'],
    specialty: 'Sistem AC & Kelistrikan Modern',
    status: 'Tersedia',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=500&q=80',
  },
];

const INITIAL_BOOKINGS = [
  {
    id: 'bk-1',
    bookingCode: 'G88-8841',
    customerName: 'Arif Setiawan',
    whatsapp: '081234567890',
    vehicleType: 'Mobil',
    vehicleModel: 'Toyota Innova Reborn 2.4 G',
    vehicleYear: '2021',
    plateNumber: 'AB 1234 GZ',
    services: ['Servis Berkala Mobil', 'Spooring dan Balancing'],
    date: '2026-12-02',
    time: '09:30',
    notes: 'Setir agak menarik ke kiri saat kecepatan di atas 80 km/jam.',
    statusStep: 5,
    mechanic: 'Rizky Pratama',
    bay: 'Bay 02 (Hydraulic Lift)',
    estimatedTotal: 850000,
    estimatedFinish: '12:30 WIB',
    nextServiceDate: '2027-06-02',
    nextServiceKm: '65.000 km',
    approved: true,
    history: [
      { date: '2026-06-10', service: 'Ganti Oli Mesin Mobil & Filter', cost: 520000 },
      { date: '2025-12-15', service: 'Servis Rem Mobil & Kuras Minyak Rem', cost: 400000 },
    ],
  },
  {
    id: 'bk-2',
    bookingCode: 'G88-8842',
    customerName: 'Nadia Putri',
    whatsapp: '085712349876',
    vehicleType: 'Motor',
    vehicleModel: 'Yamaha NMAX 155 Connected',
    vehicleYear: '2023',
    plateNumber: 'AB 5588 XY',
    services: ['Servis CVT', 'Ganti Oli Motor'],
    date: '2026-12-02',
    time: '11:00',
    notes: 'Tarikan awal agak bergetar (gredek) di kemacetan.',
    statusStep: 4,
    mechanic: 'Dimas Saputra',
    bay: 'Moto Bay 01',
    estimatedTotal: 235000,
    estimatedFinish: '12:15 WIB',
    nextServiceDate: '2027-02-02',
    nextServiceKm: '18.500 km',
    approved: false,
    history: [
      { date: '2026-09-05', service: 'Servis Ringan Motor & Ganti Oli', cost: 195000 },
    ],
  },
  {
    id: 'bk-3',
    bookingCode: 'G88-8843',
    customerName: 'Bagas Prakoso',
    whatsapp: '081399887766',
    vehicleType: 'Mobil',
    vehicleModel: 'Honda Civic Turbo RS',
    vehicleYear: '2022',
    plateNumber: 'B 8890 KLM',
    services: ['Tune Up Mesin Mobil', 'Servis AC Mobil'],
    date: '2026-12-02',
    time: '13:00',
    notes: 'AC kurang dingin saat siang hari.',
    statusStep: 7,
    mechanic: 'Budi Santoso',
    bay: 'Bay 04 (Diagnostic)',
    estimatedTotal: 930000,
    estimatedFinish: 'Selesai',
    nextServiceDate: '2027-06-02',
    nextServiceKm: '45.000 km',
    approved: true,
    history: [
      { date: '2026-05-20', service: 'Ganti Oli Mesin Mobil & Balancing', cost: 680000 },
    ],
  },
  {
    id: 'bk-4',
    bookingCode: 'G88-8844',
    customerName: 'Raka Mahendra',
    whatsapp: '082144556677',
    vehicleType: 'Motor',
    vehicleModel: 'Kawasaki Ninja ZX-25R',
    vehicleYear: '2023',
    plateNumber: 'AB 2500 RR',
    services: ['Tune Up Motor', 'Penggantian Kampas Rem Motor'],
    date: '2026-12-03',
    time: '09:30',
    notes: 'Cek kerenggangan rantai dan kampas rem depan.',
    statusStep: 1,
    mechanic: 'Hendra Wijaya, S.T.',
    bay: 'Moto Bay 02',
    estimatedTotal: 245000,
    estimatedFinish: 'Menunggu Kedatangan',
    nextServiceDate: '2027-03-03',
    nextServiceKm: '12.000 km',
    approved: true,
    history: [],
  },
];

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Arif Setiawan',
    vehicle: 'Toyota Innova Reborn',
    rating: 5,
    comment: 'Bengkel paling rapi dan transparan yang pernah saya datangi. Sebelum ganti part selalu dikonfirmasi dulu harganya, dan part bekasnya dikembalikan.',
    date: '2 hari lalu',
  },
  {
    id: 'rev-2',
    name: 'Nadia Putri',
    vehicle: 'Yamaha NMAX 155',
    rating: 5,
    comment: 'Gredek CVT langsung hilang total! Ruang tunggunya nyaman ber-AC, bisa pantau progres servis dari HP tanpa harus bolak-balik nanya.',
    date: '5 hari lalu',
  },
  {
    id: 'rev-3',
    name: 'Bagas Prakoso',
    vehicle: 'Honda Civic Turbo',
    rating: 5,
    comment: 'Peralatan diagnostic-nya lengkap banget, spooring 3D presisi. Habis tune up & servis AC tarikan enteng dan kabin langsung dingin menggigil.',
    date: '1 minggu lalu',
  },
];

const GALLERY_ITEMS = [
  {
    title: 'Hydraulic Lift Bay Area',
    category: 'Fasilitas Mobil',
    url: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Engine Overhaul & Diagnostic',
    category: 'Perbaikan Mesin',
    url: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Motorcycle Performance Bay',
    category: 'Layanan Roda Dua',
    url: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Precision Tools & Calibration',
    category: 'Peralatan Modern',
    url: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=1000&q=80',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Apakah harus melakukan booking online sebelum datang ke GARAGE 88?',
    a: 'Kami menerima pelanggan walk-in maupun booking online. Namun dengan booking online, Anda mendapatkan prioritas antrean Service Bay tanpa menunggu lama serta berhak menggunakan kode promo khusus.',
  },
  {
    q: 'Apakah harga estimasi di website bersifat mengikat?',
    a: 'Harga yang ditampilkan adalah estimasi akurat berdasarkan standar pengerjaan dan suku cadang. Jika saat pemeriksaan mekanik ditemukan komponen tambahan yang perlu diganti, kami akan meminta persetujuan Anda terlebih dahulu melalui fitur Cek Status atau WhatsApp sebelum pengerjaan dilakukan.',
  },
  {
    q: 'Apakah tersedia garansi setelah servis di GARAGE 88?',
    a: 'Ya! Setiap pengerjaan servis di GARAGE 88 dilindungi garansi pengerjaan selama 14 hari atau 1.000 km (mana yang tercapai lebih dulu).',
  },
  {
    q: 'Suku cadang merek apa saja yang digunakan?',
    a: 'Kami menyediakan pilihan suku cadang Original/Genuine (OEM) maupun part aftermarket performa tinggi (seperti Motul, Liqui Moly, Brembo, NGK, Denso, KYB) sesuai kebutuhan dan anggaran Anda.',
  },
];

// ============================================================================
// UTILITY HELPERS
// ============================================================================

const formatRupiah = (num) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(num || 0);
};

const getServiceIcon = (name) => {
  const lower = name.toLowerCase();
  if (lower.includes('oli')) return Droplets;
  if (lower.includes('tune')) return Gauge;
  if (lower.includes('rem')) return Disc;
  if (lower.includes('ac')) return Thermometer;
  if (lower.includes('listrik')) return Zap;
  if (lower.includes('spooring') || lower.includes('kaki')) return Activity;
  if (lower.includes('ban')) return Cog;
  if (lower.includes('mesin') || lower.includes('besar')) return Flame;
  return Wrench;
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Navigation & UI State
  const [activeTab, setActiveTab] = useState('beranda');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [copiedCode, setCopiedCode] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const [lightboxImg, setLightboxImg] = useState(null);

  // Persistent Workshop Data
  const [services, setServices] = useState(() => {
    const saved = localStorage.getItem('g88_services');
    return saved ? JSON.parse(saved) : INITIAL_SERVICES;
  });

  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('g88_bookings');
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  const [promos, setPromos] = useState(() => {
    const saved = localStorage.getItem('g88_promos');
    return saved ? JSON.parse(saved) : INITIAL_PROMOS;
  });

  const [mechanics, setMechanics] = useState(() => {
    const saved = localStorage.getItem('g88_mechanics');
    return saved ? JSON.parse(saved) : INITIAL_MECHANICS;
  });

  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem('g88_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  useEffect(() => {
    localStorage.setItem('g88_services', JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem('g88_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('g88_promos', JSON.stringify(promos));
  }, [promos]);

  useEffect(() => {
    localStorage.setItem('g88_mechanics', JSON.stringify(mechanics));
  }, [mechanics]);

  useEffect(() => {
    localStorage.setItem('g88_reviews', JSON.stringify(reviews));
  }, [reviews]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const navigateTo = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==========================================================================
  // SERVICES PAGE STATE
  // ==========================================================================
  const [serviceFilter, setServiceFilter] = useState('Semua');
  const [serviceSearch, setServiceSearch] = useState('');

  const filteredServices = useMemo(() => {
    return services.filter((item) => {
      const matchCat = serviceFilter === 'Semua' || item.category === serviceFilter;
      const matchQuery =
        item.name.toLowerCase().includes(serviceSearch.toLowerCase()) ||
        item.description.toLowerCase().includes(serviceSearch.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [services, serviceFilter, serviceSearch]);

  // ==========================================================================
  // COST ESTIMATOR STATE
  // ==========================================================================
  const [estVehicleType, setEstVehicleType] = useState('Mobil');
  const [estVehicleTier, setEstVehicleTier] = useState('standard');
  const [estPackageTier, setEstPackageTier] = useState('oem');
  const [estSelectedIds, setEstSelectedIds] = useState(['c-1', 'c-4']);

  const handleEstVehicleChange = (type) => {
    setEstVehicleType(type);
    setEstSelectedIds(type === 'Mobil' ? ['c-1', 'c-4'] : ['m-1', 'm-3']);
  };

  const toggleEstService = (id) => {
    setEstSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimationBreakdown = useMemo(() => {
    const vehicleMultiplier =
      estVehicleType === 'Mobil'
        ? estVehicleTier === 'premium'
          ? 1.25
          : 1.0
        : estVehicleTier === 'premium'
        ? 1.3
        : 1.0;

    const partsMultiplier =
      estPackageTier === 'hemat' ? 0.85 : estPackageTier === 'racing' ? 1.35 : 1.0;

    const selectedItems = services
      .filter((s) => estSelectedIds.includes(s.id))
      .map((s) => {
        const labor = Math.round((s.laborCost * vehicleMultiplier) / 5000) * 5000;
        const parts = Math.round((s.partsCost * vehicleMultiplier * partsMultiplier) / 5000) * 5000;
        return {
          ...s,
          calcLabor: labor,
          calcParts: parts,
          calcTotal: labor + parts,
        };
      });

    const totalLabor = selectedItems.reduce((acc, i) => acc + i.calcLabor, 0);
    const totalParts = selectedItems.reduce((acc, i) => acc + i.calcParts, 0);
    return {
      items: selectedItems,
      totalLabor,
      totalParts,
      grandTotal: totalLabor + totalParts,
    };
  }, [services, estSelectedIds, estVehicleType, estVehicleTier, estPackageTier]);

  // ==========================================================================
  // BOOKING FORM STATE
  // ==========================================================================
  const [bookingForm, setBookingForm] = useState({
    customerName: '',
    whatsapp: '',
    vehicleType: 'Mobil',
    vehicleModel: '',
    vehicleYear: '2022',
    plateNumber: '',
    selectedService: 'Servis Berkala Mobil',
    date: new Date().toISOString().split('T')[0],
    time: '09:30',
    promoCode: '',
    notes: '',
  });

  const [lastSubmittedBooking, setLastSubmittedBooking] = useState(null);

  const handleQuickBook = (serviceItem) => {
    setBookingForm((prev) => ({
      ...prev,
      vehicleType: serviceItem.category,
      selectedService: serviceItem.name,
    }));
    navigateTo('booking');
  };

  const handleApplyPromoToBooking = (code) => {
    setBookingForm((prev) => ({ ...prev, promoCode: code }));
    navigateTo('booking');
    showToast(`Kode promo ${code} diterapkan ke formulir booking!`);
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingForm.customerName.trim() || !bookingForm.whatsapp.trim() || !bookingForm.plateNumber.trim()) {
      showToast('Mohon lengkapi nama, nomor WhatsApp, dan nomor polisi.', 'error');
      return;
    }

    const matchedService = services.find((s) => s.name === bookingForm.selectedService);
    const basePrice = matchedService ? matchedService.laborCost + matchedService.partsCost : 250000;

    const validPromo = promos.find(
      (p) => p.active && p.code.toUpperCase() === bookingForm.promoCode.trim().toUpperCase()
    );
    const discountAmount = validPromo ? Math.round((basePrice * validPromo.discountPercent) / 100) : 0;
    const finalEstimate = Math.max(0, basePrice - discountAmount);

    const newCode = `G88-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking = {
      id: `bk-${Date.now()}`,
      bookingCode: newCode,
      customerName: bookingForm.customerName.trim(),
      whatsapp: bookingForm.whatsapp.trim(),
      vehicleType: bookingForm.vehicleType,
      vehicleModel: bookingForm.vehicleModel.trim() || `${bookingForm.vehicleType} Customer`,
      vehicleYear: bookingForm.vehicleYear,
      plateNumber: bookingForm.plateNumber.trim().toUpperCase(),
      services: [bookingForm.selectedService],
      date: bookingForm.date,
      time: bookingForm.time,
      notes: bookingForm.notes.trim() || 'Tidak ada catatan khusus.',
      statusStep: 1,
      mechanic: mechanics[0]?.name || 'Hendra Wijaya, S.T.',
      bay: bookingForm.vehicleType === 'Mobil' ? 'Bay 01 (Hydraulic)' : 'Moto Bay 01',
      estimatedTotal: finalEstimate,
      estimatedFinish: 'Menunggu Kedatangan',
      nextServiceDate: '2027-06-01',
      nextServiceKm: '+5.000 km dari odometer saat ini',
      approved: true,
      history: [],
    };

    setBookings((prev) => [newBooking, ...prev]);
    setLastSubmittedBooking(newBooking);
    showToast(`Booking berhasil! Kode Anda: ${newCode}`);
  };

  // ==========================================================================
  // SERVICE STATUS TRACKER STATE
  // ==========================================================================
  const [trackQuery, setTrackQuery] = useState('G88-8842');

  const trackedBooking = useMemo(() => {
    const q = trackQuery.trim().toUpperCase();
    if (!q) return null;
    return bookings.find(
      (b) =>
        b.bookingCode.toUpperCase() === q ||
        b.plateNumber.replace(/\s+/g, '').toUpperCase() === q.replace(/\s+/g, '')
    );
  }, [bookings, trackQuery]);

  const handleApproveEstimate = (bookingId) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId ? { ...b, approved: true, statusStep: 5 } : b
      )
    );
    showToast('Estimasi biaya disetujui! Mekanik segera melanjutkan pengerjaan.');
  };

  // ==========================================================================
  // CUSTOMER REVIEW FORM STATE
  // ==========================================================================
  const [newReview, setNewReview] = useState({
    name: '',
    vehicle: '',
    rating: 5,
    comment: '',
  });

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.comment.trim()) return;
    const item = {
      id: `rev-${Date.now()}`,
      name: newReview.name.trim(),
      vehicle: newReview.vehicle.trim() || 'Pelanggan GARAGE 88',
      rating: Number(newReview.rating),
      comment: newReview.comment.trim(),
      date: 'Baru saja',
    };
    setReviews((prev) => [item, ...prev]);
    setNewReview({ name: '', vehicle: '', rating: 5, comment: '' });
    showToast('Terima kasih atas ulasan Anda!');
  };

  // ==========================================================================
  // ADMIN DASHBOARD STATE
  // ==========================================================================
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [adminSubTab, setAdminSubTab] = useState('bookings');

  // Admin Service Modal/Form State
  const [editingService, setEditingService] = useState(null);
  const [serviceForm, setServiceForm] = useState({
    category: 'Mobil',
    name: '',
    description: '',
    laborCost: 150000,
    partsCost: 100000,
    duration: '60 Menit',
  });

  // Admin Mechanic Form State
  const [mechanicForm, setMechanicForm] = useState({
    name: '',
    role: '',
    experience: '5 Tahun',
    specialty: '',
    status: 'Tersedia',
  });

  // Admin Promo Form State
  const [promoForm, setPromoForm] = useState({
    title: '',
    subtitle: '',
    code: '',
    discountPercent: 15,
    validUntil: '31 Desember 2026',
  });

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminPassword === 'admin88' || adminPassword === '') {
      setIsAdminAuth(true);
      showToast('Berhasil masuk ke Dashboard Admin GARAGE 88');
    } else {
      showToast('Password salah. Gunakan "admin88" atau klik Masuk Demo.', 'error');
    }
  };

  const updateBookingStatus = (id, step) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, statusStep: Number(step) } : b))
    );
    showToast(`Status booking diperbarui ke tahap ${step}/7`);
  };

  const updateBookingMechanic = (id, mechanicName) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, mechanic: mechanicName } : b))
    );
    showToast(`Mekanik ditugaskan: ${mechanicName}`);
  };

  const deleteBooking = (id) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
    showToast('Data booking dihapus.');
  };

  const handleSaveService = (e) => {
    e.preventDefault();
    if (!serviceForm.name.trim()) return;
    if (editingService) {
      setServices((prev) =>
        prev.map((s) =>
          s.id === editingService.id
            ? {
                ...s,
                ...serviceForm,
                laborCost: Number(serviceForm.laborCost),
                partsCost: Number(serviceForm.partsCost),
              }
            : s
        )
      );
      setEditingService(null);
      showToast('Layanan berhasil diperbarui.');
    } else {
      const created = {
        id: `srv-${Date.now()}`,
        ...serviceForm,
        laborCost: Number(serviceForm.laborCost),
        partsCost: Number(serviceForm.partsCost),
        featured: false,
        image:
          serviceForm.category === 'Mobil'
            ? 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80'
            : 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=80',
      };
      setServices((prev) => [created, ...prev]);
      showToast('Layanan baru ditambahkan.');
    }
    setServiceForm({
      category: 'Mobil',
      name: '',
      description: '',
      laborCost: 150000,
      partsCost: 100000,
      duration: '60 Menit',
    });
  };

  const handleAddMechanic = (e) => {
    e.preventDefault();
    if (!mechanicForm.name.trim()) return;
    setMechanics((prev) => [
      ...prev,
      {
        id: `mec-${Date.now()}`,
        ...mechanicForm,
        certifications: ['BNSP Certified Technician'],
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80',
      },
    ]);
    setMechanicForm({
      name: '',
      role: '',
      experience: '5 Tahun',
      specialty: '',
      status: 'Tersedia',
    });
    showToast('Mekanik baru berhasil ditambahkan.');
  };

  const handleAddPromo = (e) => {
    e.preventDefault();
    if (!promoForm.title.trim() || !promoForm.code.trim()) return;
    setPromos((prev) => [
      {
        id: `p-${Date.now()}`,
        ...promoForm,
        code: promoForm.code.toUpperCase(),
        discountPercent: Number(promoForm.discountPercent),
        badge: 'PROMO BARU',
        active: true,
      },
      ...prev,
    ]);
    setPromoForm({
      title: '',
      subtitle: '',
      code: '',
      discountPercent: 15,
      validUntil: '31 Desember 2026',
    });
    showToast('Promo baru dipublikasikan.');
  };

  const exportTransactionsCSV = () => {
    const headers = ['Kode Booking,Pelanggan,No Polisi,Kendaraan,Layanan,Tanggal,Status,Estimasi Biaya'];
    const rows = bookings.map(
      (b) =>
        `${b.bookingCode},"${b.customerName}",${b.plateNumber},"${b.vehicleModel}","${b.services.join(' + ')}",${b.date},Tahap ${b.statusStep}/7,${b.estimatedTotal}`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Laporan_Transaksi_GARAGE88_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Laporan transaksi CSV berhasil diunduh.');
  };

  // ==========================================================================
  // RENDER HELPERS
  // ==========================================================================

  const totalRevenue = bookings.reduce((sum, b) => sum + (b.estimatedTotal || 0), 0);
  const todayStr = new Date().toISOString().split('T')[0];
  const todayBookingsCount = bookings.filter((b) => b.date === todayStr).length || 3;
  const pendingBookingsCount = bookings.filter((b) => b.statusStep <= 4).length;

  return (
    <div className="min-h-screen bg-[#090A0D] text-zinc-100 font-sans selection:bg-[#FF5500] selection:text-white">
      {/* Custom Industrial CSS Styles */}
      <style>{`
        .carbon-bg {
          background-color: #0B0D12;
          background-image: 
            linear-gradient(27deg, #13161f 5px, transparent 5px),
            linear-gradient(207deg, #13161f 5px, transparent 5px),
            linear-gradient(27deg, #181c26 5px, transparent 5px),
            linear-gradient(207deg, #181c26 5px, transparent 5px),
            linear-gradient(90deg, #0e1017 10px, transparent 10px),
            linear-gradient(#0e1017 25%, #11141c 25%, #11141c 50%, transparent 50%, transparent 75%, #161922 75%, #161922);
          background-size: 20px 20px;
        }
        .steel-card {
          background: linear-gradient(145deg, #14171F 0%, #0E1016 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.7);
        }
        .steel-card:hover {
          border-color: rgba(255, 85, 0, 0.45);
        }
        .hazard-stripe {
          background: repeating-linear-gradient(
            -45deg,
            #FF5500,
            #FF5500 10px,
            #111318 10px,
            #111318 20px
          );
        }
      `}</style>

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed top-20 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-lg bg-zinc-900 border border-[#FF5500] shadow-2xl text-sm font-medium animate-bounce">
          <Bell className="w-4 h-4 text-[#FF5500] shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}

      {/* TOP ANNOUNCEMENT BAR */}
      <div className="bg-zinc-950 border-b border-zinc-800/80 text-xs py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-zinc-400">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#FF5500]" />
              Jl. Ringroad Selatan No. 88, Yogyakarta
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#FF5500]" />
              Senin - Minggu: 08.00 - 20.00 WIB
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              BENGKEL BUKA • BAY TERSEDIA
            </span>
            <span className="text-zinc-600">|</span>
            <a
              href="https://wa.me/6281288880088"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Hotline Darurat: +62 812-8888-0088
            </a>
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#090A0D]/95 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 h-18 py-3 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => navigateTo('beranda')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-[#FF5500] to-red-700 flex items-center justify-center shadow-lg shadow-orange-600/25 group-hover:scale-105 transition">
              <Cog className="w-6 h-6 text-white animate-[spin_12s_linear_infinite]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black tracking-wider text-white uppercase">
                  GARAGE <span className="text-[#FF5500]">88</span>
                </span>
              </div>
              <p className="text-[10px] tracking-[0.22em] text-zinc-400 uppercase font-semibold">
                Automotive Service Center
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {[
              { id: 'beranda', label: 'Beranda' },
              { id: 'layanan', label: 'Layanan' },
              { id: 'estimasi', label: 'Estimasi Harga' },
              { id: 'booking', label: 'Booking' },
              { id: 'status', label: 'Cek Status' },
              { id: 'tentang', label: 'Tentang Kami' },
            ].map((nav) => (
              <button
                key={nav.id}
                onClick={() => navigateTo(nav.id)}
                className={`px-3.5 py-2 rounded-md text-sm font-semibold transition ${
                  activeTab === nav.id
                    ? 'bg-[#FF5500] text-white shadow-md shadow-orange-600/20'
                    : 'text-zinc-300 hover:text-white hover:bg-zinc-800/70'
                }`}
              >
                {nav.label}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              onClick={() => navigateTo('admin')}
              className={`px-3 py-2 rounded-md text-xs font-bold uppercase tracking-wider border transition flex items-center gap-1.5 ${
                activeTab === 'admin'
                  ? 'border-[#FF5500] bg-[#FF5500]/15 text-[#FF5500]'
                  : 'border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white'
              }`}
            >
              <Lock className="w-3.5 h-3.5" />
              Admin
            </button>
            <button
              onClick={() => navigateTo('booking')}
              className="px-4 py-2 rounded-md bg-white text-zinc-950 hover:bg-[#FF5500] hover:text-white text-sm font-extrabold uppercase tracking-wide transition flex items-center gap-1.5"
            >
              <Calendar className="w-4 h-4" />
              Booking
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-zinc-950 border-b border-zinc-800 px-4 py-4 space-y-2">
            {[
              { id: 'beranda', label: 'Beranda' },
              { id: 'layanan', label: 'Layanan Motor & Mobil' },
              { id: 'estimasi', label: 'Estimasi Harga Servis' },
              { id: 'booking', label: 'Booking Service Online' },
              { id: 'status', label: 'Cek Status & Riwayat Servis' },
              { id: 'tentang', label: 'Tentang Kami' },
              { id: 'admin', label: 'Dashboard Admin Bengkel' },
            ].map((nav) => (
              <button
                key={nav.id}
                onClick={() => navigateTo(nav.id)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold transition ${
                  activeTab === nav.id
                    ? 'bg-[#FF5500] text-white'
                    : 'text-zinc-300 hover:bg-zinc-900'
                }`}
              >
                {nav.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ==================================================================== */}
      {/* PAGE 1: BERANDA (HOMEPAGE)                                           */}
      {/* ==================================================================== */}
      {activeTab === 'beranda' && (
        <main>
          {/* HERO SECTION */}
          <section className="relative overflow-hidden border-b border-zinc-800">
            <div className="absolute inset-0">
              <img
                src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1920&q=85"
                alt="GARAGE 88 Modern Workshop"
                className="w-full h-full object-cover object-center opacity-35 scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#090A0D] via-[#090A0D]/90 to-[#090A0D]/55" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0D] via-transparent to-transparent" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-28">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FF5500]/15 border border-[#FF5500]/40 text-[#FF5500] text-xs font-extrabold uppercase tracking-widest mb-6">
                  <Wrench className="w-3.5 h-3.5" />
                  BENGKEL SPESIALIS MOTOR & MOBIL • EST. 2014
                </div>

                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white uppercase leading-[1.05]">
                  YOUR VEHICLE,{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5500] to-amber-500">
                    OUR PRIORITY.
                  </span>
                </h1>

                <p className="mt-6 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
                  Solusi perawatan dan perbaikan kendaraan motor dan mobil dengan layanan
                  profesional, cepat, dan terpercaya. Didukung peralatan diagnostik modern,
                  mekanik bersertifikat, dan transparansi biaya penuh.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => navigateTo('booking')}
                    className="px-7 py-4 rounded-lg bg-[#FF5500] hover:bg-orange-600 text-white font-extrabold uppercase tracking-wider text-sm shadow-xl shadow-orange-600/30 transition transform hover:-translate-y-0.5 flex items-center gap-2"
                  >
                    <Calendar className="w-5 h-5" />
                    Booking Service
                  </button>
                  <button
                    onClick={() => navigateTo('layanan')}
                    className="px-7 py-4 rounded-lg bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700 text-white font-extrabold uppercase tracking-wider text-sm transition flex items-center gap-2"
                  >
                    Lihat Layanan
                    <ArrowRight className="w-4 h-4 text-[#FF5500]" />
                  </button>
                  <button
                    onClick={() => navigateTo('status')}
                    className="px-5 py-4 rounded-lg text-zinc-300 hover:text-white text-sm font-bold underline underline-offset-4"
                  >
                    Cek Progres Servis →
                  </button>
                </div>
              </div>

              {/* STATS BAR */}
              <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { value: '12+ Tahun', label: 'Pengalaman Bengkel', icon: Award },
                  { value: '14.850+', label: 'Pelanggan Terlayani', icon: Users },
                  { value: '28.900+', label: 'Kendaraan Diservis', icon: Car },
                  { value: '4.9 / 5.0', label: 'Rating Kepuasan', icon: Star },
                ].map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={idx}
                      className="steel-card rounded-xl p-5 flex items-center gap-4"
                    >
                      <div className="w-12 h-12 rounded-lg bg-[#FF5500]/15 border border-[#FF5500]/30 flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6 text-[#FF5500]" />
                      </div>
                      <div>
                        <div className="text-xl sm:text-2xl font-black text-white">
                          {stat.value}
                        </div>
                        <div className="text-xs text-zinc-400 font-medium uppercase tracking-wider">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="h-2 hazard-stripe opacity-80" />
          </section>

          {/* QUICK SERVICE SECTION */}
          <section className="py-20 carbon-bg border-b border-zinc-800">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FF5500]">
                    LAYANAN UNGGULAN
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black text-white uppercase mt-1">
                    Quick Service Bay
                  </h2>
                </div>
                <button
                  onClick={() => navigateTo('layanan')}
                  className="text-sm font-bold text-[#FF5500] hover:text-orange-400 flex items-center gap-1.5"
                >
                  Lihat Semua 16 Layanan Motor & Mobil
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  { title: 'Ganti Oli', cat: 'Motor & Mobil', price: 'Mulai Rp 95.000', desc: 'Pelumas full synthetic & penggantian filter oli.', icon: Droplets },
                  { title: 'Tune Up', cat: 'Motor & Mobil', price: 'Mulai Rp 150.000', desc: 'Kalibrasi injeksi, ruang bakar & performa optimal.', icon: Gauge },
                  { title: 'Servis Berkala', cat: 'Motor & Mobil', price: 'Mulai Rp 100.000', desc: 'Inspeksi menyeluruh kelipatan km sesuai standar.', icon: Wrench },
                  { title: 'Perbaikan Mesin', cat: 'Motor & Mobil', price: 'Mulai Rp 600.000', desc: 'Overhaul presisi, skir klep & penggantian seal.', icon: Flame },
                  { title: 'Servis Rem', cat: 'Motor & Mobil', price: 'Mulai Rp 95.000', desc: 'Kampas rem, bubut disc, & kuras minyak rem.', icon: Disc },
                  { title: 'Spooring & Balancing', cat: 'Khusus Mobil', price: 'Mulai Rp 250.000', desc: 'Penyelarasan roda 3D komputerisasi super presisi.', icon: Activity },
                  { title: 'Ganti Ban', cat: 'Motor & Mobil', price: 'Mulai Rp 310.000', desc: 'Tire changer modern anti-baret & isi nitrogen.', icon: Cog },
                  { title: 'Servis AC Mobil', cat: 'Khusus Mobil', price: 'Mulai Rp 450.000', desc: 'Flushing freon otomatis & pembersihan evaporator.', icon: Thermometer },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="steel-card rounded-xl p-6 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-12 h-12 rounded-lg bg-zinc-900 border border-zinc-700 group-hover:border-[#FF5500] group-hover:bg-[#FF5500]/15 flex items-center justify-center transition">
                            <Icon className="w-6 h-6 text-[#FF5500]" />
                          </div>
                          <span className="text-[11px] font-bold px-2.5 py-1 rounded bg-zinc-800 text-zinc-300">
                            {item.cat}
                          </span>
                        </div>
                        <h3 className="text-lg font-extrabold text-white group-hover:text-[#FF5500] transition">
                          {item.title}
                        </h3>
                        <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-amber-400">
                          {item.price}
                        </span>
                        <button
                          onClick={() => navigateTo('booking')}
                          className="text-xs font-extrabold uppercase tracking-wider text-white hover:text-[#FF5500] flex items-center gap-1"
                        >
                          Booking <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* WHY CHOOSE US */}
          <section className="py-20 bg-[#090A0D] border-b border-zinc-800">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FF5500]">
                  STANDAR KUALITAS GARAGE 88
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-white uppercase mt-2">
                  Mengapa Memilih Kami?
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: 'Mekanik Profesional & Berpengalaman',
                    desc: 'Ditangani teknisi bersertifikat BNSP & spesialis otomotif dengan jam terbang tinggi pada motor harian, sport, hingga mobil modern.',
                    icon: Award,
                  },
                  {
                    title: 'Harga Transparan',
                    desc: 'Estimasi biaya jasa dan suku cadang diinformasikan di awal. Tidak ada biaya tersembunyi tanpa persetujuan pelanggan.',
                    icon: DollarSign,
                  },
                  {
                    title: 'Peralatan Modern',
                    desc: 'Dilengkapi scanner OBD2 diagnostik, mesin spooring 3D, injector cleaner ultrasonic, dan hydraulic lift berstandar internasional.',
                    icon: Gauge,
                  },
                  {
                    title: 'Suku Cadang Berkualitas',
                    desc: 'Menyediakan pilihan spare part Original (OEM) dan brand aftermarket terpercaya dengan jaminan keaslian 100%.',
                    icon: Cog,
                  },
                  {
                    title: 'Garansi Pengerjaan',
                    desc: 'Setiap unit yang diservis dilindungi garansi resmi bengkel selama 14 hari atau 1.000 km untuk ketenangan berkendara Anda.',
                    icon: ShieldCheck,
                  },
                  {
                    title: 'Pelayanan Cepat & Terpercaya',
                    desc: 'Sistem antrean terintegrasi dan pantauan status pengerjaan secara live dari smartphone Anda.',
                    icon: Clock,
                  },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="steel-card rounded-xl p-6 flex gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#FF5500]/15 border border-[#FF5500]/30 flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6 text-[#FF5500]" />
                      </div>
                      <div>
                        <h3 className="text-base font-extrabold text-white">{item.title}</h3>
                        <p className="text-sm text-zinc-400 mt-1.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* PROMO SECTION */}
          <section className="py-20 carbon-bg border-b border-zinc-800">
            <div className="max-w-7xl mx-auto px-4">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FF5500]">
                    PENAWARAN SPESIAL
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black text-white uppercase mt-1">
                    Promo & Paket Perawatan
                  </h2>
                </div>
                <p className="text-sm text-zinc-400">
                  Salin kode promo dan masukkan saat melakukan Booking Service Online.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {promos
                  .filter((p) => p.active)
                  .map((promo) => (
                    <div
                      key={promo.id}
                      className="rounded-2xl bg-gradient-to-br from-zinc-900 via-zinc-900 to-orange-950/40 border border-[#FF5500]/40 p-6 flex flex-col justify-between relative overflow-hidden"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="px-3 py-1 rounded-full bg-[#FF5500] text-white text-[11px] font-black uppercase tracking-wider">
                            {promo.badge}
                          </span>
                          <Tag className="w-5 h-5 text-[#FF5500]" />
                        </div>
                        <h3 className="text-xl font-black text-white uppercase">
                          {promo.title}
                        </h3>
                        <p className="text-sm text-zinc-300 mt-2 leading-relaxed">
                          {promo.subtitle}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-zinc-800">
                        <div className="flex items-center justify-between bg-zinc-950 px-3 py-2 rounded-lg border border-zinc-800 mb-3">
                          <span className="font-mono text-sm font-bold text-amber-400">
                            {promo.code}
                          </span>
                          <button
                            onClick={() => {
                              navigator.clipboard?.writeText(promo.code);
                              setCopiedCode(promo.code);
                              showToast(`Kode ${promo.code} disalin!`);
                              setTimeout(() => setCopiedCode(''), 2000);
                            }}
                            className="text-xs font-bold text-zinc-300 hover:text-white flex items-center gap-1"
                          >
                            {copiedCode === promo.code ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" /> Tersalin
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" /> Salin
                              </>
                            )}
                          </button>
                        </div>
                        <button
                          onClick={() => handleApplyPromoToBooking(promo.code)}
                          className="w-full py-2.5 rounded-lg bg-[#FF5500] hover:bg-orange-600 text-white text-xs font-extrabold uppercase tracking-wider transition"
                        >
                          Gunakan Promo Ini
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </section>

          {/* TESTIMONIALS & REVIEW FORM */}
          <section className="py-20 bg-[#090A0D] border-b border-zinc-800">
            <div className="max-w-7xl mx-auto px-4">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2">
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FF5500]">
                    ULASAN PELANGGAN
                  </span>
                  <h2 className="text-3xl font-black text-white uppercase mt-1 mb-8">
                    Apa Kata Pemilik Kendaraan?
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {reviews.map((rev) => (
                      <div key={rev.id} className="steel-card rounded-xl p-6">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-1 text-amber-400">
                            {Array.from({ length: rev.rating }).map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-amber-400" />
                            ))}
                          </div>
                          <span className="text-xs text-zinc-500">{rev.date}</span>
                        </div>
                        <p className="text-sm text-zinc-300 leading-relaxed italic">
                          "{rev.comment}"
                        </p>
                        <div className="mt-4 pt-3 border-t border-zinc-800">
                          <div className="font-bold text-sm text-white">{rev.name}</div>
                          <div className="text-xs text-[#FF5500] font-medium">{rev.vehicle}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Add Review Card */}
                <div className="steel-card rounded-2xl p-6 h-fit">
                  <h3 className="text-lg font-black text-white uppercase mb-1">
                    Tulis Ulasan Anda
                  </h3>
                  <p className="text-xs text-zinc-400 mb-5">
                    Sudah servis di GARAGE 88? Bagikan pengalaman Anda.
                  </p>
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        required
                        value={newReview.name}
                        onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                        placeholder="Contoh: Dimas Anggara"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:border-[#FF5500] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">
                        Kendaraan
                      </label>
                      <input
                        type="text"
                        value={newReview.vehicle}
                        onChange={(e) => setNewReview({ ...newReview, vehicle: e.target.value })}
                        placeholder="Contoh: Honda Vario 160 / Avanza"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:border-[#FF5500] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">
                        Rating Pelayanan
                      </label>
                      <select
                        value={newReview.rating}
                        onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:border-[#FF5500] outline-none"
                      >
                        <option value={5}>★★★★★ (5/5 - Sangat Memuaskan)</option>
                        <option value={4}>★★★★☆ (4/5 - Memuaskan)</option>
                        <option value={3}>★★★☆☆ (3/5 - Cukup)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-zinc-300 mb-1">
                        Komentar
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={newReview.comment}
                        onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                        placeholder="Ceritakan hasil servis kendaraan Anda..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:border-[#FF5500] outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-lg bg-[#FF5500] hover:bg-orange-600 text-white text-xs font-extrabold uppercase tracking-wider transition"
                    >
                      Kirim Ulasan
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </section>

          {/* GALLERY, FAQ & LOCATION MAP */}
          <section className="py-20 carbon-bg">
            <div className="max-w-7xl mx-auto px-4 space-y-20">
              {/* Workshop Gallery */}
              <div>
                <div className="text-center max-w-xl mx-auto mb-10">
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FF5500]">
                    GALERI AKTIVITAS BENGKEL
                  </span>
                  <h2 className="text-3xl font-black text-white uppercase mt-1">
                    Inside GARAGE 88
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {GALLERY_ITEMS.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setLightboxImg(img)}
                      className="group relative h-60 rounded-xl overflow-hidden border border-zinc-800 text-left"
                    >
                      <img
                        src={img.url}
                        alt={img.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5500]">
                          {img.category}
                        </span>
                        <div className="text-sm font-bold text-white">{img.title}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* FAQ & Google Maps */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FF5500]">
                    PERTANYAAN UMUM
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white uppercase mt-1 mb-6">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-3">
                    {FAQ_ITEMS.map((item, idx) => (
                      <div
                        key={idx}
                        className="steel-card rounded-xl overflow-hidden"
                      >
                        <button
                          onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                          className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-white"
                        >
                          <span>{item.q}</span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#FF5500] shrink-0 transition-transform ${
                              openFaq === idx ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {openFaq === idx && (
                          <div className="px-5 pb-4 text-sm text-zinc-400 leading-relaxed border-t border-zinc-800/70 pt-3">
                            {item.a}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FF5500]">
                    LOKASI & JAM OPERASIONAL
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white uppercase mt-1 mb-6">
                    Kunjungi Workshop Kami
                  </h2>
                  <div className="steel-card rounded-2xl overflow-hidden">
                    <div className="h-64 w-full bg-zinc-900">
                      <iframe
                        title="Lokasi GARAGE 88"
                        src="https://www.openstreetmap.org/export/embed.html?bbox=110.355%2C-7.835%2C110.385%2C-7.815&layer=mapnik&marker=-7.825%2C110.370"
                        className="w-full h-full border-0 grayscale contrast-125 opacity-85"
                      />
                    </div>
                    <div className="p-6 space-y-3 text-sm">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-[#FF5500] shrink-0 mt-0.5" />
                        <div>
                          <div className="font-bold text-white">GARAGE 88 – Automotive Service Center</div>
                          <div className="text-zinc-400">
                            Jl. Ringroad Selatan No. 88, Panggungharjo, Sewon, Bantul, DI Yogyakarta
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-[#FF5500] shrink-0" />
                        <div className="text-zinc-300">
                          Senin - Minggu: <span className="font-bold text-white">08.00 – 20.00 WIB</span> (Tetap Buka Akhir Pekan)
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ==================================================================== */}
      {/* PAGE 2: LAYANAN (SERVICES - MOTOR & MOBIL)                           */}
      {/* ==================================================================== */}
      {activeTab === 'layanan' && (
        <main className="py-16 carbon-bg min-h-screen">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FF5500]">
                  KATALOG SERVIS LENGKAP
                </span>
                <h1 className="text-3xl sm:text-5xl font-black text-white uppercase mt-1">
                  Layanan Motor & Mobil
                </h1>
                <p className="text-zinc-400 text-sm mt-2 max-w-2xl">
                  Pilih kategori kendaraan untuk melihat daftar lengkap perawatan, estimasi biaya,
                  serta durasi pengerjaan di workshop kami.
                </p>
              </div>

              {/* Filter Tabs & Search */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="inline-flex rounded-lg bg-zinc-950 p-1 border border-zinc-800">
                  {[
                    { id: 'Semua', label: 'Semua (16)' },
                    { id: 'Motor', label: 'Motor (8)', icon: Bike },
                    { id: 'Mobil', label: 'Mobil (8)', icon: Car },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setServiceFilter(tab.id)}
                        className={`px-4 py-2 rounded-md text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 transition ${
                          serviceFilter === tab.id
                            ? 'bg-[#FF5500] text-white'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {Icon && <Icon className="w-3.5 h-3.5" />}
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={serviceSearch}
                    onChange={(e) => setServiceSearch(e.target.value)}
                    placeholder="Cari layanan..."
                    className="pl-10 pr-4 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:border-[#FF5500] outline-none w-full sm:w-56"
                  />
                </div>
              </div>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredServices.map((srv) => {
                const Icon = getServiceIcon(srv.name);
                const totalEst = srv.laborCost + srv.partsCost;
                return (
                  <div
                    key={srv.id}
                    className="steel-card rounded-2xl overflow-hidden flex flex-col justify-between group"
                  >
                    <div>
                      <div className="relative h-44 overflow-hidden bg-zinc-900">
                        <img
                          src={srv.image}
                          alt={srv.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-85"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#11131A] via-transparent to-transparent" />
                        <span
                          className={`absolute top-3 left-3 px-2.5 py-1 rounded text-[11px] font-black uppercase tracking-wider flex items-center gap-1 ${
                            srv.category === 'Mobil'
                              ? 'bg-blue-600/90 text-white'
                              : 'bg-[#FF5500] text-white'
                          }`}
                        >
                          {srv.category === 'Mobil' ? (
                            <Car className="w-3 h-3" />
                          ) : (
                            <Bike className="w-3 h-3" />
                          )}
                          {srv.category}
                        </span>
                      </div>

                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <Icon className="w-4 h-4 text-[#FF5500] shrink-0" />
                          <h3 className="text-base font-extrabold text-white">
                            {srv.name}
                          </h3>
                        </div>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          {srv.description}
                        </p>
                      </div>
                    </div>

                    <div className="p-5 pt-0 space-y-3">
                      <div className="p-3 rounded-lg bg-zinc-950/90 border border-zinc-800/80 space-y-1.5 text-xs">
                        <div className="flex justify-between">
                          <span className="text-zinc-400">Estimasi Harga:</span>
                          <span className="font-mono font-bold text-amber-400">
                            {formatRupiah(totalEst)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-400">Estimasi Waktu:</span>
                          <span className="font-semibold text-zinc-200">{srv.duration}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleQuickBook(srv)}
                        className="w-full py-2.5 rounded-lg bg-[#FF5500] hover:bg-orange-600 text-white text-xs font-extrabold uppercase tracking-wider transition flex items-center justify-center gap-1.5"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        Booking Layanan Ini
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* PAGE 3: ESTIMASI HARGA (COST ESTIMATOR)                              */}
      {/* ==================================================================== */}
      {activeTab === 'estimasi' && (
        <main className="py-16 carbon-bg min-h-screen">
          <div className="max-w-7xl mx-auto px-4">
            <div className="mb-10">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FF5500]">
                TRANSPARANSI BIAYA
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-white uppercase mt-1">
                Kalkulator Estimasi Biaya Servis
              </h1>
              <p className="text-zinc-400 text-sm mt-2">
                Hitung perkiraan biaya jasa mekanik dan suku cadang sebelum Anda datang ke bengkel.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Configuration Column */}
              <div className="lg:col-span-2 space-y-6">
                {/* Step 1 */}
                <div className="steel-card rounded-2xl p-6">
                  <h2 className="text-base font-black text-white uppercase mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#FF5500] text-white text-xs flex items-center justify-center">
                      1
                    </span>
                    Pilih Jenis & Kelas Kendaraan
                  </h2>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    {['Mobil', 'Motor'].map((type) => (
                      <button
                        key={type}
                        onClick={() => handleEstVehicleChange(type)}
                        className={`p-4 rounded-xl border text-left flex items-center gap-3 transition ${
                          estVehicleType === type
                            ? 'bg-[#FF5500]/15 border-[#FF5500] text-white'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                        }`}
                      >
                        {type === 'Mobil' ? (
                          <Car className="w-6 h-6 text-[#FF5500]" />
                        ) : (
                          <Bike className="w-6 h-6 text-[#FF5500]" />
                        )}
                        <div>
                          <div className="font-extrabold text-sm">{type}</div>
                          <div className="text-xs text-zinc-400">
                            {type === 'Mobil' ? 'Roda Empat' : 'Roda Dua'}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={() => setEstVehicleTier('standard')}
                      className={`p-3 rounded-lg border text-xs font-bold text-left ${
                        estVehicleTier === 'standard'
                          ? 'border-[#FF5500] bg-zinc-900 text-white'
                          : 'border-zinc-800 bg-zinc-950 text-zinc-400'
                      }`}
                    >
                      {estVehicleType === 'Mobil'
                        ? 'City Car / LCGC / MPV Standar (1.000 - 1.800cc)'
                        : 'Matic / Bebek / Sport Harian (110 - 160cc)'}
                    </button>
                    <button
                      onClick={() => setEstVehicleTier('premium')}
                      className={`p-3 rounded-lg border text-xs font-bold text-left ${
                        estVehicleTier === 'premium'
                          ? 'border-[#FF5500] bg-zinc-900 text-white'
                          : 'border-zinc-800 bg-zinc-950 text-zinc-400'
                      }`}
                    >
                      {estVehicleType === 'Mobil'
                        ? 'SUV / Sedan / Diesel / Turbo (2.000cc+)'
                        : 'Sport 250cc+ / Matic Premium / BigBike'}
                    </button>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="steel-card rounded-2xl p-6">
                  <h2 className="text-base font-black text-white uppercase mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#FF5500] text-white text-xs flex items-center justify-center">
                      2
                    </span>
                    Pilih Layanan yang Dibutuhkan (Bisa Lebih dari Satu)
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {services
                      .filter((s) => s.category === estVehicleType)
                      .map((srv) => {
                        const checked = estSelectedIds.includes(srv.id);
                        return (
                          <button
                            key={srv.id}
                            onClick={() => toggleEstService(srv.id)}
                            className={`p-3.5 rounded-xl border text-left transition flex items-start justify-between gap-2 ${
                              checked
                                ? 'bg-[#FF5500]/15 border-[#FF5500] text-white'
                                : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                            }`}
                          >
                            <div>
                              <div className="text-sm font-bold">{srv.name}</div>
                              <div className="text-xs text-zinc-400 mt-0.5">{srv.duration}</div>
                            </div>
                            <div
                              className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                                checked ? 'bg-[#FF5500] text-white' : 'border border-zinc-600'
                              }`}
                            >
                              {checked && <Check className="w-3.5 h-3.5" />}
                            </div>
                          </button>
                        );
                      })}
                  </div>
                </div>

                {/* Step 3 */}
                <div className="steel-card rounded-2xl p-6">
                  <h2 className="text-base font-black text-white uppercase mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#FF5500] text-white text-xs flex items-center justify-center">
                      3
                    </span>
                    Pilih Paket Suku Cadang & Pelumas
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      {
                        id: 'hemat',
                        title: 'Paket Hemat',
                        desc: 'Aftermarket standar berkualitas & pelumas semi-synthetic.',
                      },
                      {
                        id: 'oem',
                        title: 'Paket OEM Genuine',
                        desc: 'Suku cadang standar pabrikan & oli full synthetic.',
                      },
                      {
                        id: 'racing',
                        title: 'Paket Performance',
                        desc: 'Part upgrade premium (Motul/Liqui Moly/Brembo).',
                      },
                    ].map((pkg) => (
                      <button
                        key={pkg.id}
                        onClick={() => setEstPackageTier(pkg.id)}
                        className={`p-4 rounded-xl border text-left transition ${
                          estPackageTier === pkg.id
                            ? 'bg-[#FF5500]/15 border-[#FF5500] text-white'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                        }`}
                      >
                        <div className="font-extrabold text-sm text-white">{pkg.title}</div>
                        <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{pkg.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Breakdown Summary Column */}
              <div className="steel-card rounded-2xl p-6 h-fit sticky top-24">
                <h3 className="text-lg font-black text-white uppercase border-b border-zinc-800 pb-4">
                  Rincian Estimasi Biaya
                </h3>

                {estimationBreakdown.items.length === 0 ? (
                  <p className="text-sm text-zinc-400 py-8 text-center">
                    Silakan pilih minimal satu layanan di sebelah kiri untuk menghitung biaya.
                  </p>
                ) : (
                  <div className="mt-4 space-y-4">
                    <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                      {estimationBreakdown.items.map((item) => (
                        <div
                          key={item.id}
                          className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs space-y-1"
                        >
                          <div className="font-bold text-white">{item.name}</div>
                          <div className="flex justify-between text-zinc-400">
                            <span>Biaya Jasa Mekanik</span>
                            <span className="font-mono">{formatRupiah(item.calcLabor)}</span>
                          </div>
                          <div className="flex justify-between text-zinc-400">
                            <span>Estimasi Suku Cadang</span>
                            <span className="font-mono">{formatRupiah(item.calcParts)}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-zinc-800 pt-4 space-y-2 text-sm">
                      <div className="flex justify-between text-zinc-300">
                        <span>Total Jasa Mekanik:</span>
                        <span className="font-mono font-semibold">
                          {formatRupiah(estimationBreakdown.totalLabor)}
                        </span>
                      </div>
                      <div className="flex justify-between text-zinc-300">
                        <span>Total Suku Cadang:</span>
                        <span className="font-mono font-semibold">
                          {formatRupiah(estimationBreakdown.totalParts)}
                        </span>
                      </div>
                      <div className="flex justify-between text-zinc-300">
                        <span>Inspeksi OBD2 / 25 Titik:</span>
                        <span className="font-mono font-bold text-emerald-400">GRATIS</span>
                      </div>
                      <div className="flex justify-between items-center pt-3 border-t border-zinc-800">
                        <span className="font-black text-white uppercase">Estimasi Total:</span>
                        <span className="text-2xl font-mono font-black text-[#FF5500]">
                          {formatRupiah(estimationBreakdown.grandTotal)}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 flex gap-2.5 text-xs text-amber-200/90">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        Harga merupakan estimasi awal dan dapat berubah setelah pemeriksaan fisik
                        kendaraan oleh mekanik.
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        setBookingForm((prev) => ({
                          ...prev,
                          vehicleType: estVehicleType,
                          selectedService: estimationBreakdown.items[0]?.name || prev.selectedService,
                          notes: `Estimasi kalkulator: ${estimationBreakdown.items
                            .map((i) => i.name)
                            .join(', ')} (${formatRupiah(estimationBreakdown.grandTotal)})`,
                        }));
                        navigateTo('booking');
                      }}
                      className="w-full py-3.5 rounded-lg bg-[#FF5500] hover:bg-orange-600 text-white text-xs font-extrabold uppercase tracking-wider transition"
                    >
                      Booking Dengan Estimasi Ini
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* PAGE 4: BOOKING SERVICE ONLINE                                       */}
      {/* ==================================================================== */}
      {activeTab === 'booking' && (
        <main className="py-16 carbon-bg min-h-screen">
          <div className="max-w-4xl mx-auto px-4">
            <div className="mb-8">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FF5500]">
                RESERVASI ONLINE
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-white uppercase mt-1">
                Booking Service GARAGE 88
              </h1>
              <p className="text-zinc-400 text-sm mt-1">
                Amankan slot Service Bay Anda tanpa antre. Dapatkan kode booking instan untuk
                pantau progres servis.
              </p>
            </div>

            {lastSubmittedBooking ? (
              <div className="steel-card rounded-2xl p-8 border-emerald-500/50">
                <div className="flex items-center gap-3 text-emerald-400 mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                  <div>
                    <h2 className="text-xl font-black text-white uppercase">
                      Booking Berhasil Diterima!
                    </h2>
                    <p className="text-xs text-zinc-400">
                      Simpan kode booking di bawah ini untuk mengecek status pengerjaan.
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm my-6">
                  <div>
                    <span className="text-xs text-zinc-500 uppercase">Kode Booking</span>
                    <div className="text-2xl font-mono font-black text-[#FF5500]">
                      {lastSubmittedBooking.bookingCode}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 uppercase">Estimasi Biaya</span>
                    <div className="text-xl font-mono font-bold text-amber-400">
                      {formatRupiah(lastSubmittedBooking.estimatedTotal)}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 uppercase">Pelanggan & WhatsApp</span>
                    <div className="font-bold text-white">
                      {lastSubmittedBooking.customerName} ({lastSubmittedBooking.whatsapp})
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 uppercase">Kendaraan & Plat</span>
                    <div className="font-bold text-white">
                      {lastSubmittedBooking.vehicleModel} ({lastSubmittedBooking.vehicleYear}) •{' '}
                      <span className="text-[#FF5500]">{lastSubmittedBooking.plateNumber}</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 uppercase">Pilihan Layanan</span>
                    <div className="font-bold text-white">
                      {lastSubmittedBooking.services.join(', ')}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 uppercase">Jadwal Kedatangan</span>
                    <div className="font-bold text-white">
                      {lastSubmittedBooking.date} • Pukul {lastSubmittedBooking.time} WIB
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={`https://wa.me/6281288880088?text=${encodeURIComponent(
                      `Halo GARAGE 88! Saya ingin konfirmasi booking servis:\n• Kode: ${lastSubmittedBooking.bookingCode}\n• Nama: ${lastSubmittedBooking.customerName}\n• Kendaraan: ${lastSubmittedBooking.vehicleModel} (${lastSubmittedBooking.plateNumber})\n• Layanan: ${lastSubmittedBooking.services.join(', ')}\n• Jadwal: ${lastSubmittedBooking.date} jam ${lastSubmittedBooking.time} WIB`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold uppercase tracking-wider flex items-center gap-2 transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Konfirmasi via WhatsApp
                  </a>
                  <button
                    onClick={() => {
                      setTrackQuery(lastSubmittedBooking.bookingCode);
                      navigateTo('status');
                    }}
                    className="px-6 py-3.5 rounded-lg bg-[#FF5500] hover:bg-orange-600 text-white text-xs font-extrabold uppercase tracking-wider transition"
                  >
                    Lacak Status Servis
                  </button>
                  <button
                    onClick={() => setLastSubmittedBooking(null)}
                    className="px-5 py-3.5 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-300 text-xs font-bold"
                  >
                    Buat Booking Baru
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="steel-card rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-300 mb-1.5">
                      Nama Pelanggan *
                    </label>
                    <input
                      type="text"
                      required
                      value={bookingForm.customerName}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, customerName: e.target.value })
                      }
                      placeholder="Masukkan nama lengkap"
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:border-[#FF5500] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-300 mb-1.5">
                      Nomor WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={bookingForm.whatsapp}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, whatsapp: e.target.value })
                      }
                      placeholder="Contoh: 081234567890"
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:border-[#FF5500] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-300 mb-1.5">
                      Jenis Kendaraan *
                    </label>
                    <select
                      value={bookingForm.vehicleType}
                      onChange={(e) => {
                        const type = e.target.value;
                        const firstSrv = services.find((s) => s.category === type)?.name || '';
                        setBookingForm({
                          ...bookingForm,
                          vehicleType: type,
                          selectedService: firstSrv,
                        });
                      }}
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:border-[#FF5500] outline-none"
                    >
                      <option value="Mobil">Mobil (Roda 4)</option>
                      <option value="Motor">Motor (Roda 2)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-300 mb-1.5">
                      Merek & Model *
                    </label>
                    <input
                      type="text"
                      required
                      value={bookingForm.vehicleModel}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, vehicleModel: e.target.value })
                      }
                      placeholder={
                        bookingForm.vehicleType === 'Mobil'
                          ? 'Contoh: Honda HR-V / Avanza'
                          : 'Contoh: Yamaha Aerox / Vario'
                      }
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:border-[#FF5500] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-300 mb-1.5">
                      Tahun Kendaraan *
                    </label>
                    <input
                      type="number"
                      min="1990"
                      max="2026"
                      required
                      value={bookingForm.vehicleYear}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, vehicleYear: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:border-[#FF5500] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-300 mb-1.5">
                      Nomor Polisi *
                    </label>
                    <input
                      type="text"
                      required
                      value={bookingForm.plateNumber}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, plateNumber: e.target.value.toUpperCase() })
                      }
                      placeholder="Contoh: AB 1234 XY"
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-sm font-mono uppercase text-white focus:border-[#FF5500] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-300 mb-1.5">
                      Pilihan Layanan Utama *
                    </label>
                    <select
                      value={bookingForm.selectedService}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, selectedService: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:border-[#FF5500] outline-none"
                    >
                      {services
                        .filter((s) => s.category === bookingForm.vehicleType)
                        .map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.name} ({formatRupiah(s.laborCost + s.partsCost)})
                          </option>
                        ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-300 mb-1.5">
                      Tanggal Servis *
                    </label>
                    <input
                      type="date"
                      required
                      value={bookingForm.date}
                      onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:border-[#FF5500] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-300 mb-1.5">
                      Jam Kedatangan *
                    </label>
                    <select
                      value={bookingForm.time}
                      onChange={(e) => setBookingForm({ ...bookingForm, time: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:border-[#FF5500] outline-none"
                    >
                      <option value="08:00">08:00 WIB</option>
                      <option value="09:30">09:30 WIB</option>
                      <option value="11:00">11:00 WIB</option>
                      <option value="13:00">13:00 WIB</option>
                      <option value="14:30">14:30 WIB</option>
                      <option value="16:00">16:00 WIB</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-300 mb-1.5">
                      Kode Promo (Opsional)
                    </label>
                    <input
                      type="text"
                      value={bookingForm.promoCode}
                      onChange={(e) =>
                        setBookingForm({ ...bookingForm, promoCode: e.target.value.toUpperCase() })
                      }
                      placeholder="Contoh: G88SERVIS20"
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-sm font-mono uppercase text-amber-400 focus:border-[#FF5500] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-300 mb-1.5">
                    Keluhan atau Catatan Tambahan
                  </label>
                  <textarea
                    rows={3}
                    value={bookingForm.notes}
                    onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                    placeholder="Jelaskan gejala pada kendaraan Anda (misal: bunyi di bagian depan, tarikan berat, AC kurang dingin)..."
                    className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:border-[#FF5500] outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-lg bg-[#FF5500] hover:bg-orange-600 text-white font-extrabold uppercase tracking-wider text-sm shadow-lg shadow-orange-600/25 transition"
                >
                  Konfirmasi & Kirim Booking Servis
                </button>
              </form>
            )}
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* PAGE 5: CEK STATUS SERVIS & RIWAYAT                                  */}
      {/* ==================================================================== */}
      {activeTab === 'status' && (
        <main className="py-16 carbon-bg min-h-screen">
          <div className="max-w-5xl mx-auto px-4">
            <div className="mb-8">
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FF5500]">
                LIVE WORKSHOP TRACKER
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-white uppercase mt-1">
                Cek Status Pengerjaan Servis
              </h1>
              <p className="text-zinc-400 text-sm mt-1">
                Masukkan Kode Booking atau Nomor Polisi kendaraan Anda untuk memantau 7 tahapan
                servis secara real-time.
              </p>
            </div>

            {/* Search Box */}
            <div className="steel-card rounded-2xl p-6 mb-8">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-5 h-5 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={trackQuery}
                    onChange={(e) => setTrackQuery(e.target.value)}
                    placeholder="Masukkan Kode Booking (G88-8842) atau Plat Nomor (AB 1234 GZ)"
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm font-mono uppercase text-white focus:border-[#FF5500] outline-none"
                  />
                </div>
              </div>

              {/* Quick Test Chips */}
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <span>Contoh cepat:</span>
                {bookings.slice(0, 4).map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setTrackQuery(b.bookingCode)}
                    className={`px-2.5 py-1 rounded font-mono border transition ${
                      trackQuery.toUpperCase() === b.bookingCode
                        ? 'border-[#FF5500] bg-[#FF5500]/20 text-white'
                        : 'border-zinc-800 bg-zinc-950 hover:border-zinc-600'
                    }`}
                  >
                    {b.bookingCode} ({b.plateNumber})
                  </button>
                ))}
              </div>
            </div>

            {trackedBooking ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* 7-Step Vertical Timeline */}
                <div className="lg:col-span-2 steel-card rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-zinc-800">
                    <div>
                      <span className="text-xs font-mono text-[#FF5500] font-bold">
                        {trackedBooking.bookingCode}
                      </span>
                      <h2 className="text-xl font-black text-white">
                        {trackedBooking.vehicleModel} ({trackedBooking.plateNumber})
                      </h2>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#FF5500]/15 border border-[#FF5500]/40 text-[#FF5500] text-xs font-extrabold">
                      Tahap {trackedBooking.statusStep} dari 7
                    </span>
                  </div>

                  {/* Step 4 Customer Approval Alert */}
                  {trackedBooking.statusStep === 4 && !trackedBooking.approved && (
                    <div className="mb-6 p-4 rounded-xl bg-amber-500/15 border border-amber-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-extrabold text-amber-300">
                          Konfirmasi Persetujuan Estimasi Biaya
                        </div>
                        <p className="text-xs text-zinc-300 mt-1">
                          Hasil pemeriksaan selesai. Total estimasi pengerjaan:{' '}
                          <strong className="text-white">
                            {formatRupiah(trackedBooking.estimatedTotal)}
                          </strong>
                          . Setujui agar mekanik melanjutkan pengerjaan.
                        </p>
                      </div>
                      <button
                        onClick={() => handleApproveEstimate(trackedBooking.id)}
                        className="px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold uppercase tracking-wider shrink-0"
                      >
                        Setujui Pengerjaan
                      </button>
                    </div>
                  )}

                  <div className="space-y-6 relative before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-0.5 before:bg-zinc-800">
                    {STATUS_STEPS.map((step) => {
                      const isDone = trackedBooking.statusStep > step.id;
                      const isCurrent = trackedBooking.statusStep === step.id;
                      return (
                        <div key={step.id} className="relative flex items-start gap-4 pl-10">
                          <div
                            className={`absolute left-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black border-2 transition ${
                              isDone
                                ? 'bg-emerald-500 border-emerald-500 text-zinc-950'
                                : isCurrent
                                ? 'bg-[#FF5500] border-[#FF5500] text-white shadow-lg shadow-orange-600/40'
                                : 'bg-zinc-950 border-zinc-700 text-zinc-500'
                            }`}
                          >
                            {isDone ? <Check className="w-4 h-4" /> : step.id}
                          </div>
                          <div>
                            <div
                              className={`text-sm font-extrabold ${
                                isCurrent
                                  ? 'text-[#FF5500]'
                                  : isDone
                                  ? 'text-white'
                                  : 'text-zinc-500'
                              }`}
                            >
                              {step.label}
                              {isCurrent && (
                                <span className="ml-2 text-[10px] uppercase px-2 py-0.5 rounded bg-[#FF5500]/20 text-[#FF5500]">
                                  Status Saat Ini
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-zinc-400 mt-0.5">{step.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Vehicle Info, Reminder & Service History */}
                <div className="space-y-6">
                  <div className="steel-card rounded-2xl p-6 space-y-3 text-sm">
                    <h3 className="text-sm font-black text-white uppercase border-b border-zinc-800 pb-3">
                      Detail Pengerjaan
                    </h3>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Pemilik:</span>
                      <span className="font-bold text-white">{trackedBooking.customerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Mekanik:</span>
                      <span className="font-bold text-white">{trackedBooking.mechanic}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Lokasi Bay:</span>
                      <span className="font-bold text-zinc-200">{trackedBooking.bay}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Estimasi Selesai:</span>
                      <span className="font-bold text-amber-400">
                        {trackedBooking.estimatedFinish}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-zinc-800">
                      <span className="text-zinc-400">Total Biaya:</span>
                      <span className="font-mono font-black text-[#FF5500]">
                        {formatRupiah(trackedBooking.estimatedTotal)}
                      </span>
                    </div>
                  </div>

                  {/* Periodic Maintenance Reminder */}
                  <div className="rounded-2xl p-5 bg-gradient-to-br from-zinc-900 to-orange-950/30 border border-[#FF5500]/40 space-y-2">
                    <div className="flex items-center gap-2 text-[#FF5500] text-xs font-extrabold uppercase">
                      <Bell className="w-4 h-4" />
                      Pengingat Servis Berkala
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      Jadwal servis berikutnya direkomendasikan pada{' '}
                      <strong className="text-white">{trackedBooking.nextServiceDate}</strong> atau
                      odometer <strong className="text-white">{trackedBooking.nextServiceKm}</strong>.
                    </p>
                  </div>

                  {/* Vehicle Service History */}
                  <div className="steel-card rounded-2xl p-6">
                    <div className="flex items-center gap-2 text-sm font-black text-white uppercase mb-4">
                      <History className="w-4 h-4 text-[#FF5500]" />
                      Riwayat Servis Kendaraan
                    </div>
                    {trackedBooking.history && trackedBooking.history.length > 0 ? (
                      <div className="space-y-3">
                        {trackedBooking.history.map((h, i) => (
                          <div
                            key={i}
                            className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs"
                          >
                            <div className="text-zinc-500 font-mono">{h.date}</div>
                            <div className="font-bold text-white mt-0.5">{h.service}</div>
                            <div className="text-amber-400 font-mono mt-1">
                              {formatRupiah(h.cost)}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-zinc-400">
                        Ini adalah kunjungan servis pertama kendaraan ini di GARAGE 88.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="steel-card rounded-2xl p-12 text-center">
                <Search className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-white">Data Servis Tidak Ditemukan</h3>
                <p className="text-sm text-zinc-400 mt-1">
                  Periksa kembali kode booking atau nomor polisi yang Anda masukkan.
                </p>
              </div>
            )}
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* PAGE 6: TENTANG KAMI (ABOUT US)                                      */}
      {/* ==================================================================== */}
      {activeTab === 'tentang' && (
        <main className="py-16 carbon-bg min-h-screen">
          <div className="max-w-7xl mx-auto px-4 space-y-16">
            {/* Profile & History */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FF5500]">
                  PROFIL & SEJARAH SINGKAT
                </span>
                <h1 className="text-3xl sm:text-5xl font-black text-white uppercase mt-2">
                  Standar Baru Bengkel Otomotif Modern
                </h1>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mt-5">
                  Berdiri sejak tahun 2014, <strong>GARAGE 88 – Automotive Service Center</strong>{' '}
                  lahir dari visi untuk menghadirkan bengkel umum rasa dealer resmi yang melayani
                  kendaraan roda dua dan roda empat dalam satu atap terpadu.
                </p>
                <p className="text-zinc-400 text-sm leading-relaxed mt-4">
                  Berawal dari 2 service bay sederhana, kini GARAGE 88 berkembang menjadi pusat
                  perawatan otomotif modern dengan 8 bay aktif, ruang diagnostik komputerisasi,
                  serta tim mekanik bersertifikasi nasional dan internasional.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                  <div className="steel-card rounded-xl p-5">
                    <h3 className="text-sm font-black text-[#FF5500] uppercase">Visi Kami</h3>
                    <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                      Menjadi pusat layanan perawatan dan perbaikan motor & mobil paling terpercaya,
                      modern, dan transparan di Indonesia.
                    </p>
                  </div>
                  <div className="steel-card rounded-xl p-5">
                    <h3 className="text-sm font-black text-[#FF5500] uppercase">Misi Kami</h3>
                    <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                      Memberikan pengerjaan presisi berbasis data diagnostik, suku cadang terjamin,
                      serta edukasi jujur kepada setiap pemilik kendaraan.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80"
                  alt="Workshop Car Lift"
                  className="rounded-2xl h-64 w-full object-cover border border-zinc-800"
                />
                <img
                  src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=800&q=80"
                  alt="Motorcycle Bay"
                  className="rounded-2xl h-64 w-full object-cover border border-zinc-800 mt-6"
                />
              </div>
            </div>

            {/* Mechanics Team & Certifications */}
            <div>
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#FF5500]">
                  TIM TEKNISI AHLI
                </span>
                <h2 className="text-3xl font-black text-white uppercase mt-1">
                  Mekanik Bersertifikat Kami
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {mechanics.map((mec) => (
                  <div key={mec.id} className="steel-card rounded-2xl overflow-hidden">
                    <img
                      src={mec.avatar}
                      alt={mec.name}
                      className="w-full h-56 object-cover object-top"
                    />
                    <div className="p-5">
                      <span className="text-[11px] font-bold uppercase text-[#FF5500]">
                        Pengalaman {mec.experience}
                      </span>
                      <h3 className="text-lg font-extrabold text-white mt-0.5">{mec.name}</h3>
                      <p className="text-xs text-zinc-400">{mec.role}</p>
                      <div className="mt-3 pt-3 border-t border-zinc-800 space-y-1.5">
                        <div className="text-xs text-zinc-300">
                          <strong>Spesialisasi:</strong> {mec.specialty}
                        </div>
                        <div className="flex flex-wrap gap-1 pt-1">
                          {mec.certifications?.map((cert, idx) => (
                            <span
                              key={idx}
                              className="text-[10px] px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-amber-300"
                            >
                              {cert}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Service Commitment */}
            <div className="steel-card rounded-2xl p-8 border-[#FF5500]/40 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-black text-white uppercase">
                  Komitmen Pelayanan & Garansi 100%
                </h3>
                <p className="text-sm text-zinc-300 mt-1 max-w-2xl">
                  Semua suku cadang bekas penggantian wajib kami kembalikan kepada pemilik
                  kendaraan sebagai bukti transparansi penuh pengerjaan di GARAGE 88.
                </p>
              </div>
              <button
                onClick={() => navigateTo('booking')}
                className="px-6 py-3.5 rounded-lg bg-[#FF5500] hover:bg-orange-600 text-white text-xs font-extrabold uppercase tracking-wider shrink-0"
              >
                Jadwalkan Kunjungan
              </button>
            </div>
          </div>
        </main>
      )}

      {/* ==================================================================== */}
      {/* PAGE 7: DASHBOARD ADMIN BENGKEL                                      */}
      {/* ==================================================================== */}
      {activeTab === 'admin' && (
        <main className="py-12 carbon-bg min-h-screen">
          <div className="max-w-7xl mx-auto px-4">
            {!isAdminAuth ? (
              <div className="max-w-md mx-auto steel-card rounded-2xl p-8 mt-10">
                <div className="w-12 h-12 rounded-xl bg-[#FF5500]/15 border border-[#FF5500]/40 flex items-center justify-center mb-4">
                  <Lock className="w-6 h-6 text-[#FF5500]" />
                </div>
                <h1 className="text-2xl font-black text-white uppercase">
                  Login Dashboard Admin
                </h1>
                <p className="text-xs text-zinc-400 mt-1 mb-6">
                  Kelola antrean servis, update progres 7 tahap, harga layanan, promo, dan laporan
                  transaksi.
                </p>
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-300 mb-1">
                      Kata Sandi Admin (Default: admin88)
                    </label>
                    <input
                      type="password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="Masukkan admin88"
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white focus:border-[#FF5500] outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-lg bg-[#FF5500] hover:bg-orange-600 text-white text-xs font-extrabold uppercase tracking-wider transition"
                  >
                    Masuk Dashboard Admin
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-8">
                {/* Admin Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                      WORKSHOP CONTROL CENTER
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-black text-white uppercase">
                      Dashboard Admin GARAGE 88
                    </h1>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={exportTransactionsCSV}
                      className="px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5"
                    >
                      <Download className="w-4 h-4" />
                      Export Laporan CSV
                    </button>
                    <button
                      onClick={() => setIsAdminAuth(false)}
                      className="px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-300 hover:text-white text-xs font-bold flex items-center gap-1.5"
                    >
                      <LogOut className="w-4 h-4" />
                      Keluar
                    </button>
                  </div>
                </div>

                {/* Admin KPI Summary Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                  <div className="steel-card rounded-xl p-4">
                    <div className="text-xs text-zinc-400">Total Booking</div>
                    <div className="text-2xl font-black text-white mt-1">{bookings.length}</div>
                  </div>
                  <div className="steel-card rounded-xl p-4">
                    <div className="text-xs text-zinc-400">Kendaraan Diservis</div>
                    <div className="text-2xl font-black text-emerald-400 mt-1">
                      {28900 + bookings.length}
                    </div>
                  </div>
                  <div className="steel-card rounded-xl p-4">
                    <div className="text-xs text-zinc-400">Booking Hari Ini</div>
                    <div className="text-2xl font-black text-[#FF5500] mt-1">
                      {todayBookingsCount}
                    </div>
                  </div>
                  <div className="steel-card rounded-xl p-4">
                    <div className="text-xs text-zinc-400">Menunggu Konfirmasi</div>
                    <div className="text-2xl font-black text-amber-400 mt-1">
                      {pendingBookingsCount}
                    </div>
                  </div>
                  <div className="steel-card rounded-xl p-4 col-span-2 lg:col-span-1">
                    <div className="text-xs text-zinc-400">Estimasi Pendapatan</div>
                    <div className="text-lg font-mono font-black text-white mt-1">
                      {formatRupiah(totalRevenue)}
                    </div>
                  </div>
                </div>

                {/* Admin Sub-Navigation Tabs */}
                <div className="flex flex-wrap gap-2 border-b border-zinc-800 pb-4">
                  {[
                    { id: 'bookings', label: 'Manajemen Booking & Status' },
                    { id: 'services', label: 'Layanan & Harga' },
                    { id: 'mechanics', label: 'Manajemen Mekanik' },
                    { id: 'promos', label: 'Manajemen Promo' },
                    { id: 'customers', label: 'Data Pelanggan & Transaksi' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setAdminSubTab(tab.id)}
                      className={`px-4 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider transition ${
                        adminSubTab === tab.id
                          ? 'bg-[#FF5500] text-white'
                          : 'bg-zinc-900 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* TAB 1: BOOKINGS & 7-STAGE STATUS UPDATE */}
                {adminSubTab === 'bookings' && (
                  <div className="steel-card rounded-2xl overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-zinc-950 text-zinc-400 uppercase border-b border-zinc-800">
                          <tr>
                            <th className="p-4">Kode & Jadwal</th>
                            <th className="p-4">Pelanggan & Unit</th>
                            <th className="p-4">Layanan</th>
                            <th className="p-4">Mekanik</th>
                            <th className="p-4">Update Status (7 Tahap)</th>
                            <th className="p-4">Biaya</th>
                            <th className="p-4 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800/80">
                          {bookings.map((bk) => (
                            <tr key={bk.id} className="hover:bg-zinc-900/50">
                              <td className="p-4">
                                <div className="font-mono font-bold text-[#FF5500]">
                                  {bk.bookingCode}
                                </div>
                                <div className="text-zinc-400 mt-0.5">
                                  {bk.date} • {bk.time}
                                </div>
                              </td>
                              <td className="p-4">
                                <div className="font-bold text-white">{bk.customerName}</div>
                                <div className="text-zinc-400">
                                  {bk.vehicleModel} ({bk.plateNumber})
                                </div>
                              </td>
                              <td className="p-4 font-semibold text-zinc-200">
                                {bk.services.join(', ')}
                              </td>
                              <td className="p-4">
                                <select
                                  value={bk.mechanic}
                                  onChange={(e) => updateBookingMechanic(bk.id, e.target.value)}
                                  className="px-2.5 py-1.5 rounded bg-zinc-950 border border-zinc-700 text-zinc-200"
                                >
                                  {mechanics.map((m) => (
                                    <option key={m.id} value={m.name}>
                                      {m.name}
                                    </option>
                                  ))}
                                </select>
                              </td>
                              <td className="p-4">
                                <select
                                  value={bk.statusStep}
                                  onChange={(e) => updateBookingStatus(bk.id, e.target.value)}
                                  className="px-2.5 py-1.5 rounded bg-zinc-950 border border-[#FF5500]/50 text-white font-semibold"
                                >
                                  {STATUS_STEPS.map((st) => (
                                    <option key={st.id} value={st.id}>
                                      {st.id}. {st.label}
                                    </option>
                                  ))}
                                </select>
                              </td>
                              <td className="p-4 font-mono font-bold text-amber-400">
                                {formatRupiah(bk.estimatedTotal)}
                              </td>
                              <td className="p-4 text-right">
                                <button
                                  onClick={() => deleteBooking(bk.id)}
                                  className="p-2 rounded bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition"
                                  title="Hapus Booking"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* TAB 2: SERVICES & PRICING CRUD */}
                {adminSubTab === 'services' && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <form onSubmit={handleSaveService} className="steel-card rounded-2xl p-6 space-y-4 h-fit">
                      <h3 className="text-base font-black text-white uppercase">
                        {editingService ? 'Edit Layanan' : 'Tambah Layanan Baru'}
                      </h3>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Kategori</label>
                        <select
                          value={serviceForm.category}
                          onChange={(e) =>
                            setServiceForm({ ...serviceForm, category: e.target.value })
                          }
                          className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white"
                        >
                          <option value="Mobil">Mobil</option>
                          <option value="Motor">Motor</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Nama Layanan</label>
                        <input
                          type="text"
                          required
                          value={serviceForm.name}
                          onChange={(e) =>
                            setServiceForm({ ...serviceForm, name: e.target.value })
                          }
                          className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-zinc-400 mb-1">Biaya Jasa (Rp)</label>
                          <input
                            type="number"
                            required
                            value={serviceForm.laborCost}
                            onChange={(e) =>
                              setServiceForm({ ...serviceForm, laborCost: e.target.value })
                            }
                            className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-zinc-400 mb-1">Suku Cadang (Rp)</label>
                          <input
                            type="number"
                            required
                            value={serviceForm.partsCost}
                            onChange={(e) =>
                              setServiceForm({ ...serviceForm, partsCost: e.target.value })
                            }
                            className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Estimasi Waktu</label>
                        <input
                          type="text"
                          value={serviceForm.duration}
                          onChange={(e) =>
                            setServiceForm({ ...serviceForm, duration: e.target.value })
                          }
                          className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1">Deskripsi</label>
                        <textarea
                          rows={2}
                          value={serviceForm.description}
                          onChange={(e) =>
                            setServiceForm({ ...serviceForm, description: e.target.value })
                          }
                          className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="flex-1 py-2.5 rounded-lg bg-[#FF5500] text-white text-xs font-extrabold uppercase"
                        >
                          {editingService ? 'Simpan Perubahan' : 'Tambah Layanan'}
                        </button>
                        {editingService && (
                          <button
                            type="button"
                            onClick={() => setEditingService(null)}
                            className="px-4 py-2.5 rounded-lg bg-zinc-800 text-xs font-bold"
                          >
                            Batal
                          </button>
                        )}
                      </div>
                    </form>

                    <div className="lg:col-span-2 steel-card rounded-2xl overflow-hidden">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-zinc-950 text-zinc-400 uppercase border-b border-zinc-800">
                          <tr>
                            <th className="p-4">Layanan</th>
                            <th className="p-4">Kategori</th>
                            <th className="p-4">Jasa + Part</th>
                            <th className="p-4 text-right">Aksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800">
                          {services.map((s) => (
                            <tr key={s.id}>
                              <td className="p-4 font-bold text-white">{s.name}</td>
                              <td className="p-4">{s.category}</td>
                              <td className="p-4 font-mono text-amber-400">
                                {formatRupiah(s.laborCost + s.partsCost)}
                              </td>
                              <td className="p-4 text-right space-x-2">
                                <button
                                  onClick={() => {
                                    setEditingService(s);
                                    setServiceForm({
                                      category: s.category,
                                      name: s.name,
                                      description: s.description,
                                      laborCost: s.laborCost,
                                      partsCost: s.partsCost,
                                      duration: s.duration,
                                    });
                                  }}
                                  className="p-1.5 rounded bg-zinc-800 text-zinc-200 hover:text-white"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => {
                                    setServices((prev) => prev.filter((item) => item.id !== s.id));
                                    showToast('Layanan dihapus.');
                                  }}
                                  className="p-1.5 rounded bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* TAB 3: MECHANICS CRUD */}
                {adminSubTab === 'mechanics' && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <form onSubmit={handleAddMechanic} className="steel-card rounded-2xl p-6 space-y-4 h-fit">
                      <h3 className="text-base font-black text-white uppercase">
                        Tambah Mekanik Baru
                      </h3>
                      <input
                        type="text"
                        required
                        placeholder="Nama Lengkap Mekanik"
                        value={mechanicForm.name}
                        onChange={(e) =>
                          setMechanicForm({ ...mechanicForm, name: e.target.value })
                        }
                        className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Jabatan (misal: Senior Mechanic)"
                        value={mechanicForm.role}
                        onChange={(e) =>
                          setMechanicForm({ ...mechanicForm, role: e.target.value })
                        }
                        className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white"
                      />
                      <input
                        type="text"
                        placeholder="Spesialisasi (misal: Mesin & CVT)"
                        value={mechanicForm.specialty}
                        onChange={(e) =>
                          setMechanicForm({ ...mechanicForm, specialty: e.target.value })
                        }
                        className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white"
                      />
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-lg bg-[#FF5500] text-white text-xs font-extrabold uppercase"
                      >
                        Simpan Mekanik
                      </button>
                    </form>

                    <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {mechanics.map((m) => (
                        <div
                          key={m.id}
                          className="steel-card rounded-xl p-5 flex items-center justify-between gap-4"
                        >
                          <div>
                            <div className="font-bold text-white">{m.name}</div>
                            <div className="text-xs text-zinc-400">{m.role}</div>
                            <div className="text-xs text-[#FF5500] mt-1">{m.specialty}</div>
                          </div>
                          <button
                            onClick={() => {
                              setMechanics((prev) => prev.filter((item) => item.id !== m.id));
                              showToast('Mekanik dihapus.');
                            }}
                            className="p-2 rounded bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 4: PROMOS CRUD */}
                {adminSubTab === 'promos' && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <form onSubmit={handleAddPromo} className="steel-card rounded-2xl p-6 space-y-4 h-fit">
                      <h3 className="text-base font-black text-white uppercase">Buat Promo Baru</h3>
                      <input
                        type="text"
                        required
                        placeholder="Judul Promo"
                        value={promoForm.title}
                        onChange={(e) => setPromoForm({ ...promoForm, title: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Kode Promo (misal: G88HEMAT)"
                        value={promoForm.code}
                        onChange={(e) => setPromoForm({ ...promoForm, code: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm font-mono uppercase text-white"
                      />
                      <input
                        type="number"
                        min="5"
                        max="80"
                        value={promoForm.discountPercent}
                        onChange={(e) =>
                          setPromoForm({ ...promoForm, discountPercent: e.target.value })
                        }
                        className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white"
                      />
                      <textarea
                        rows={2}
                        placeholder="Deskripsi singkat promo"
                        value={promoForm.subtitle}
                        onChange={(e) =>
                          setPromoForm({ ...promoForm, subtitle: e.target.value })
                        }
                        className="w-full px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white"
                      />
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-lg bg-[#FF5500] text-white text-xs font-extrabold uppercase"
                      >
                        Publikasikan Promo
                      </button>
                    </form>

                    <div className="lg:col-span-2 space-y-4">
                      {promos.map((p) => (
                        <div
                          key={p.id}
                          className="steel-card rounded-xl p-5 flex items-center justify-between gap-4"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-white">{p.title}</span>
                              <span className="font-mono text-xs px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                                {p.code} (-{p.discountPercent}%)
                              </span>
                            </div>
                            <p className="text-xs text-zinc-400 mt-1">{p.subtitle}</p>
                          </div>
                          <button
                            onClick={() => {
                              setPromos((prev) => prev.filter((item) => item.id !== p.id));
                              showToast('Promo dihapus.');
                            }}
                            className="p-2 rounded bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* TAB 5: CUSTOMERS & TRANSACTION REPORT */}
                {adminSubTab === 'customers' && (
                  <div className="steel-card rounded-2xl overflow-hidden">
                    <div className="p-5 border-b border-zinc-800 flex items-center justify-between">
                      <h3 className="text-sm font-black text-white uppercase">
                        Database Pelanggan & Laporan Transaksi
                      </h3>
                      <span className="text-xs text-zinc-400">
                        Total {bookings.length} Transaksi Tercatat
                      </span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-zinc-950 text-zinc-400 uppercase border-b border-zinc-800">
                          <tr>
                            <th className="p-4">Nama Pelanggan</th>
                            <th className="p-4">Kontak WhatsApp</th>
                            <th className="p-4">Kendaraan & Plat</th>
                            <th className="p-4">Tanggal</th>
                            <th className="p-4">Nilai Transaksi</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800">
                          {bookings.map((b) => (
                            <tr key={b.id}>
                              <td className="p-4 font-bold text-white">{b.customerName}</td>
                              <td className="p-4 font-mono text-zinc-300">{b.whatsapp}</td>
                              <td className="p-4">
                                {b.vehicleModel} •{' '}
                                <span className="text-[#FF5500] font-mono">{b.plateNumber}</span>
                              </td>
                              <td className="p-4 text-zinc-400">{b.date}</td>
                              <td className="p-4 font-mono font-bold text-emerald-400">
                                {formatRupiah(b.estimatedTotal)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      )}

      {/* GALLERY LIGHTBOX MODAL */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
        >
          <div className="max-w-3xl w-full relative">
            <img
              src={lightboxImg.url}
              alt={lightboxImg.title}
              className="w-full rounded-2xl border border-zinc-700"
            />
            <div className="mt-3 flex items-center justify-between text-white">
              <div>
                <div className="text-xs text-[#FF5500] font-bold uppercase">
                  {lightboxImg.category}
                </div>
                <div className="text-lg font-bold">{lightboxImg.title}</div>
              </div>
              <button
                onClick={() => setLightboxImg(null)}
                className="px-4 py-2 rounded-lg bg-zinc-800 text-xs font-bold"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FLOATING WHATSAPP CONSULTATION BUTTON */}
      <a
        href="https://wa.me/6281288880088?text=Halo%20GARAGE%2088,%20saya%20ingin%20konsultasi%20servis%20kendaraan."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-2xl shadow-emerald-900/50 transition transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">Konsultasi WA</span>
      </a>

      {/* FOOTER */}
      <footer className="bg-zinc-950 border-t border-zinc-800/90 text-zinc-400">
        <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#FF5500] flex items-center justify-center">
                <Cog className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-lg font-black text-white uppercase">
                  GARAGE <span className="text-[#FF5500]">88</span>
                </div>
                <div className="text-[10px] tracking-[0.2em] uppercase">
                  Automotive Service Center
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed max-w-md text-zinc-400">
              Pusat perawatan dan perbaikan kendaraan roda dua (motor) dan roda empat (mobil)
              dengan standar pengerjaan presisi, peralatan diagnostik modern, dan transparansi
              harga penuh.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider mb-4">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => navigateTo('layanan')} className="hover:text-white">
                  Layanan Motor & Mobil
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('estimasi')} className="hover:text-white">
                  Kalkulator Estimasi Biaya
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('booking')} className="hover:text-white">
                  Booking Service Online
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('status')} className="hover:text-white">
                  Cek Status Pengerjaan
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-wider mb-4">
              Kontak & Jam Buka
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#FF5500]" />
                +62 812-8888-0088
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#FF5500]" />
                Setiap Hari: 08.00 – 20.00 WIB
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#FF5500] shrink-0 mt-0.5" />
                Jl. Ringroad Selatan No. 88, Yogyakarta
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-zinc-900 py-5 text-center text-xs text-zinc-500">
          © 2026 GARAGE 88 – Automotive Service Center. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}