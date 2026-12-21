// Keep topic ids stable: question files refer to them.
// Edit this file to add, remove or reorganise subjects and topics.
// Topic fields: notes, pdfUrl, youtubeId (all optional).
const t=(id,name,notes)=>({id,name,notes,pdfUrl:null,youtubeId:null});
const s=(id,name,desc,topics,extra={})=>({id,name,desc,topics:topics.map(x=>t(...x)),...extra});
export default [
s("pu","Penalaran Umum","Logika dan penalaran",[["inductive-reasoning","Penalaran induktif","Cari pola yang sama dari beberapa kasus, lalu uji pada setiap kasus."],["deductive-reasoning","Penalaran deduktif","Mulai dari premis. Terima hanya kesimpulan yang pasti mengikuti premis tersebut."]]),
s("ppu","Pengetahuan dan Pemahaman Umum","Kosakata dan pemahaman umum",[["word-meaning","Makna kata","Gunakan kalimat di sekitarnya untuk menentukan makna yang tepat."]]),
s("pbm","Pemahaman Bacaan dan Menulis","Membaca dan menulis",[["effective-sentences","Kalimat efektif","Hilangkan makna yang berulang dan pastikan subjek serta predikatnya jelas."]]),
s("pk","Pengetahuan Kuantitatif","Bilangan, aljabar, dan perbandingan",[["ratios","Perbandingan","Perbandingan a:b membagi jumlah total menjadi a + b bagian yang sama."],["linear-equations","Persamaan linear","Lakukan operasi yang sama pada kedua ruas sampai variabelnya berdiri sendiri."]]),
s("lip","Literasi Ilmu Pengetahuan","Sementara, menunggu silabus resmi",[
["bahasa-indonesia","Bahasa Indonesia","Pemahaman bacaan, penafsiran teks, ide pokok, kesimpulan, dan informasi dalam teks."],
["matematika","Matematika","Literasi matematika, aljabar, aritmetika, interpretasi data, dan statistika dasar."],
["fisika","Fisika","Konsep dasar, mekanika, energi dan gerak, listrik, serta fenomena ilmiah."],
["kimia","Kimia","Konsep dasar, reaksi, unsur dan senyawa, asam dan basa, serta fenomena kimia."],
["biologi","Biologi","Konsep dasar, sel dan makhluk hidup, sistem tubuh, ekologi, genetika, dan pewarisan sifat."],
["pkn","PKN","Kewarganegaraan, identitas nasional, Pancasila, konstitusi, serta hak dan kewajiban."],
["sosiologi","Sosiologi","Interaksi, struktur, lembaga, perubahan, dan fenomena sosial."]],{provisional:true}),
s("lbe","Literasi Bahasa Inggris","Kemampuan membaca teks bahasa Inggris",[["main-idea","Ide pokok","Baca kalimat pertama dan terakhir tiap paragraf, lalu pastikan dengan detailnya."]]),
s("pm","Penalaran Matematika","Matematika dalam konteks nyata",[["reading-data","Membaca data","Periksa judul, satuan, dan skala sebelum menghitung."]])];
