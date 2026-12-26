const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

// "2025-12-16" ya da ISO tarih -> { iso: "2025-12-16", metin: "16 Aralık 2025" }
export default function tarih(deger) {
    const e = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(deger || ''));
    if (!e) {
        return null;
    }
    return { iso: e[0], metin: `${Number(e[3])} ${AYLAR[Number(e[2]) - 1]} ${e[1]}` };
}
