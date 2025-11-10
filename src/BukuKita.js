import React, { useState } from 'react';
import { Home, MessageCircle, User, Search, Heart, Upload, MapPin, TrendingUp, Award, Bell, Send, Star, CheckCircle, Clock, Truck } from 'lucide-react';

const BukuKita = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [notifications] = useState(3);

  const donations = [
    { id: 1, title: 'Laskar Pelangi', author: 'Andrea Hirata', status: 'delivered', recipient: 'SD Harapan Bangsa', location: 'Belitung', image: '📚' },
    { id: 2, title: 'Bumi Manusia', author: 'Pramoedya Ananta Toer', status: 'shipping', recipient: 'Perpustakaan Desa Maju', location: 'Yogyakarta', image: '📖' },
    { id: 3, title: 'Sang Pemimpi', author: 'Andrea Hirata', status: 'verified', recipient: 'Taman Baca Ceria', location: 'Bandung', image: '📕' }
  ];

  const recipients = [
    { id: 1, name: 'SD Harapan Bangsa', location: 'Belitung Timur', books: 45, rating: 4.8, verified: true },
    { id: 2, name: 'Perpustakaan Desa Maju', location: 'Yogyakarta', books: 32, rating: 4.9, verified: true },
    { id: 3, name: 'Taman Baca Ceria', location: 'Bandung', books: 28, rating: 4.7, verified: true },
    { id: 4, name: 'Komunitas Literasi Nusantara', location: 'Jakarta', books: 56, rating: 4.9, verified: true }
  ];

  const forumPosts = [
    { id: 1, user: 'Sarah Syahrani Hidayat', avatar: '👩', content: 'Baru saja mendonasikan 5 buku ke SD di Maluku. Senang sekali bisa berbagi!', likes: 24, comments: 8, time: '2 jam lalu' },
    { id: 2, user: 'Nida Ulfa', avatar: '👩', content: 'Ada rekomendasi buku anak-anak yang bagus untuk didonasikan?', likes: 18, comments: 12, time: '4 jam lalu' },
    { id: 3, user: 'Ananda Amelia Putri', avatar: '👩', content: 'Terima kasih untuk semua donatur! Anak-anak di kampung kami sangat senang 📚❤️', likes: 45, comments: 15, time: '1 hari lalu' }
  ];

  const leaderboard = [
    { rank: 1, name: 'Luthfiyah Azzahra H', books: 127, badge: '🏆' },
    { rank: 2, name: 'Muzhaffar Shodiq H', books: 98, badge: '🥈' },
    { rank: 3, name: 'Fachrul Fauzy Muzafar', books: 87, badge: '🥉' },
    { rank: 4, name: 'Sarah Syahrani Hidayat', books: 64, badge: '⭐' },
    { rank: 5, name: 'Nida Ulfa', books: 52, badge: '📚' },
    { rank: 6, name: 'Ananda Amelia Putri', books: 45, badge: '📖' },
    { rank: 7, name: 'Dinda Maharani', books: 38, badge: '📕' },
    { rank: 8, name: 'Rifqi Ikhsan Rizkillah', books: 31, badge: '📗' },
    { rank: 9, name: 'Anggina Noviyanti', books: 25, badge: '📘' },
    { rank: 10, name: 'Rania', books: 19, badge: '📙' },
    { rank: 11, name: 'Anda', books: 12, badge: '📚' }
  ];

  const statusColors = {
    verified: { bg: 'bg-blue-100', text: 'text-blue-700', icon: Clock },
    shipping: { bg: 'bg-purple-100', text: 'text-purple-700', icon: Truck },
    delivered: { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle }
  };

  const statusText = {
    verified: 'Diverifikasi',
    shipping: 'Dalam Pengiriman',
    delivered: 'Terkirim'
  };

  const HomeScreen = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 rounded-3xl p-6 text-white shadow-xl">
        <h1 className="text-2xl font-bold mb-2">Berbagi Buku, Berbagi Ilmu 📚</h1>
        <p className="text-indigo-100 mb-4">Setiap buku yang kamu donasikan membuka jendela dunia baru</p>
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="text-2xl font-bold">1,247</div>
            <div className="text-xs text-indigo-100">Buku Terdonasi</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="text-2xl font-bold">342</div>
            <div className="text-xs text-indigo-100">Penerima</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="text-2xl font-bold">856</div>
            <div className="text-xs text-indigo-100">Donatur Aktif</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => setShowUploadModal(true)}
          className="bg-gradient-to-br from-orange-400 to-rose-500 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
        >
          <Upload className="w-8 h-8 mb-2 mx-auto" />
          <div className="font-semibold">Donasikan Buku</div>
        </button>
        <button 
          onClick={() => setActiveTab('recipients')}
          className="bg-gradient-to-br from-emerald-400 to-teal-500 text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
        >
          <MapPin className="w-8 h-8 mb-2 mx-auto" />
          <div className="font-semibold">Cari Penerima</div>
        </button>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Donasi Terbaru Anda</h2>
          <button className="text-indigo-600 text-sm font-medium">Lihat Semua</button>
        </div>
        <div className="space-y-3">
          {donations.map(don => {
            const StatusIcon = statusColors[don.status].icon;
            return (
              <div key={don.id} className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{don.image}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{don.title}</h3>
                    <p className="text-sm text-gray-500">{don.author}</p>
                    <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{don.recipient} • {don.location}</span>
                    </div>
                    <div className={`flex items-center gap-2 mt-2 ${statusColors[don.status].bg} ${statusColors[don.status].text} px-3 py-1 rounded-full text-xs font-medium w-fit`}>
                      <StatusIcon className="w-3 h-3" />
                      {statusText[don.status]}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-5 border border-amber-200">
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-6 h-6 text-amber-600" />
          <h2 className="text-xl font-bold text-gray-800">Top Donatur Bulan Ini</h2>
        </div>
        <div className="space-y-2">
          {leaderboard.slice(0, 3).map(user => (
            <div key={user.rank} className="flex items-center justify-between bg-white rounded-xl p-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{user.badge}</span>
                <div>
                  <div className="font-semibold text-gray-800">{user.name}</div>
                  <div className="text-sm text-gray-500">{user.books} buku didonasikan</div>
                </div>
              </div>
              <div className="text-2xl font-bold text-amber-600">#{user.rank}</div>
            </div>
          ))}
        </div>
        <button 
          onClick={() => setActiveTab('leaderboard')}
          className="w-full mt-3 py-2 bg-amber-600 text-white rounded-xl font-medium hover:bg-amber-700 transition-colors"
        >
          Lihat Leaderboard Lengkap
        </button>
      </div>
    </div>
  );

  const RecipientsScreen = () => (
    <div className="space-y-4">
      <div className="sticky top-0 bg-gray-50 pb-4 z-10">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Penerima Donasi</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Cari berdasarkan lokasi atau nama..."
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {recipients.map(recipient => (
        <div key={recipient.id} className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-all">
          <div className="flex justify-between items-start mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-gray-800">{recipient.name}</h3>
                {recipient.verified && (
                  <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-medium">✓ Terverifikasi</span>
                )}
              </div>
              <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{recipient.location}</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-indigo-50 rounded-lg p-3">
              <div className="text-xs text-indigo-600 mb-1">Total Buku Diterima</div>
              <div className="text-xl font-bold text-indigo-700">{recipient.books}</div>
            </div>
            <div className="bg-amber-50 rounded-lg p-3">
              <div className="text-xs text-amber-600 mb-1">Rating</div>
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                <span className="text-xl font-bold text-amber-700">{recipient.rating}</span>
              </div>
            </div>
          </div>

          <button className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 transition-all">
            Pilih Sebagai Penerima
          </button>
        </div>
      ))}
    </div>
  );

  const ForumScreen = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold text-gray-800">Forum Literasi</h1>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-indigo-700 transition-colors">
          + Buat Post
        </button>
      </div>

      {forumPosts.map(post => (
        <div key={post.id} className="bg-white rounded-2xl p-5 shadow-md">
          <div className="flex items-start gap-3 mb-3">
            <div className="text-3xl">{post.avatar}</div>
            <div className="flex-1">
              <div className="font-semibold text-gray-800">{post.user}</div>
              <div className="text-xs text-gray-500">{post.time}</div>
            </div>
          </div>
          <p className="text-gray-700 mb-4">{post.content}</p>
          <div className="flex items-center gap-6 text-gray-600">
            <button className="flex items-center gap-2 hover:text-rose-500 transition-colors">
              <Heart className="w-5 h-5" />
              <span className="text-sm font-medium">{post.likes}</span>
            </button>
            <button className="flex items-center gap-2 hover:text-indigo-500 transition-colors">
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm font-medium">{post.comments}</span>
            </button>
            <button className="flex items-center gap-2 hover:text-blue-500 transition-colors">
              <Send className="w-5 h-5" />
              <span className="text-sm font-medium">Bagikan</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  const LeaderboardScreen = () => (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 rounded-3xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <Award className="w-10 h-10" />
          <h1 className="text-2xl font-bold">Papan Peringkat</h1>
        </div>
        <p className="text-amber-50">Kompetisi donatur terbaik bulan November 2025</p>
      </div>

      <div className="space-y-3">
        {leaderboard.map(user => (
          <div 
            key={user.rank} 
            className={`rounded-2xl p-5 shadow-md ${user.name === 'Anda' ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white' : 'bg-white'}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-4xl">{user.badge}</div>
                <div>
                  <div className={`font-bold text-lg ${user.name === 'Anda' ? 'text-white' : 'text-gray-800'}`}>
                    {user.name}
                  </div>
                  <div className={`text-sm ${user.name === 'Anda' ? 'text-indigo-100' : 'text-gray-500'}`}>
                    {user.books} buku didonasikan
                  </div>
                </div>
              </div>
              <div className={`text-3xl font-bold ${user.name === 'Anda' ? 'text-white' : 'text-indigo-600'}`}>
                #{user.rank}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const ProfileScreen = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl">
            👤
          </div>
          <div>
            <h1 className="text-2xl font-bold">Profil Saya</h1>
            <p className="text-indigo-200">Member sejak Nov 2024</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="text-2xl font-bold">12</div>
            <div className="text-xs text-indigo-100">Buku Donasi</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="text-2xl font-bold">8</div>
            <div className="text-xs text-indigo-100">Penerima</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="text-2xl font-bold">245</div>
            <div className="text-xs text-indigo-100">Poin</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-md space-y-3">
        <h2 className="font-bold text-gray-800 mb-4">Pengaturan</h2>
        {['Edit Profil', 'Notifikasi', 'Riwayat Donasi', 'Bantuan & Dukungan', 'Tentang Aplikasi'].map(item => (
          <button key={item} className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors">
            {item}
          </button>
        ))}
      </div>

      <button className="w-full py-3 bg-rose-500 text-white rounded-xl font-medium hover:bg-rose-600 transition-colors">
        Keluar
      </button>
    </div>
  );

  const UploadModal = () => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end justify-center z-50 p-4">
      <div className="bg-white rounded-t-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Donasikan Buku</h2>
          <button onClick={() => setShowUploadModal(false)} className="text-gray-500 hover:text-gray-700 text-2xl">
            ✕
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="border-2 border-dashed border-indigo-300 rounded-2xl p-8 text-center bg-indigo-50 hover:bg-indigo-100 transition-colors cursor-pointer">
            <Upload className="w-12 h-12 mx-auto text-indigo-600 mb-3" />
            <p className="text-indigo-600 font-medium">Unggah Foto Buku</p>
            <p className="text-sm text-gray-500 mt-1">JPG, PNG maksimal 5MB</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Judul Buku</label>
            <input type="text" placeholder="Masukkan judul buku..." className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Penulis</label>
            <input type="text" placeholder="Nama penulis..." className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Kondisi Buku</label>
            <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option>Baru</option>
              <option>Seperti Baru</option>
              <option>Baik</option>
              <option>Cukup Baik</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
            <div className="grid grid-cols-3 gap-2">
              {['Fiksi', 'Non-Fiksi', 'Anak-anak', 'Pendidikan', 'Religi', 'Komik'].map(cat => (
                <button key={cat} className="px-4 py-2 border border-gray-300 rounded-xl hover:bg-indigo-50 hover:border-indigo-500 hover:text-indigo-600 transition-colors text-sm">
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Deskripsi (Opsional)</label>
            <textarea placeholder="Ceritakan tentang buku ini..." className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 h-24 resize-none"></textarea>
          </div>

          <button className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg">
            Lanjutkan Pilih Penerima →
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full md:max-w-4xl lg:max-w-6xl mx-auto bg-gray-50 min-h-screen">
      <div className="sticky top-0 bg-white shadow-sm z-40 px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
            📚 BukuKita
          </h1>
          <p className="text-xs text-gray-500">Berbagi Literasi Indonesia</p>
        </div>
        <button className="relative">
          <Bell className="w-6 h-6 text-gray-600" />
          {notifications > 0 && (
            <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {notifications}
            </span>
          )}
        </button>
      </div>

      <div className="px-6 py-6 pb-24">
        {activeTab === 'home' && <HomeScreen />}
        {activeTab === 'recipients' && <RecipientsScreen />}
        {activeTab === 'forum' && <ForumScreen />}
        {activeTab === 'leaderboard' && <LeaderboardScreen />}
        {activeTab === 'profile' && <ProfileScreen />}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 shadow-lg max-w-lg mx-auto">
        <div className="flex justify-around items-center">
          {[
            { id: 'home', icon: Home, label: 'Beranda' },
            { id: 'recipients', icon: MapPin, label: 'Penerima' },
            { id: 'forum', icon: MessageCircle, label: 'Forum' },
            { id: 'leaderboard', icon: TrendingUp, label: 'Ranking' },
            { id: 'profile', icon: User, label: 'Profil' }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-1 transition-all ${
                  isActive ? 'text-indigo-600' : 'text-gray-400'
                }`}
              >
                <Icon className={`w-6 h-6 ${isActive ? 'scale-110' : ''}`} />
                <span className="text-xs font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {showUploadModal && <UploadModal />}
    </div>
  );
};

export default BukuKita;