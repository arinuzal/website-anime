// Fungsi untuk menghitung waktu relatif
function timeAgo(date) {
    const now = new Date();
    const diff = now - new Date(date); // selisih waktu dalam milidetik
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
  
    if (days > 0) {
      return `${days} hari yang lalu`;
    } else if (hours > 0) {
      return `${hours} jam yang lalu`;
    } else if (minutes > 0) {
      return `${minutes} menit yang lalu`;
    } else {
      return `baru saja`;
    }
  }
  export default timeAgo