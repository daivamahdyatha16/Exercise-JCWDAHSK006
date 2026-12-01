// SOAL 1: Cari nilai terendah, tertinggi, dan rata-rata (dengan sort)
function cariNilaiDenganSort(angka: number[]) {
    const angkaTerurut = angka.slice().sort((a, b) => a - b);
    let total = 0;

    for (let i = 0; i < angka.length; i++) {
        total += angka[i];
    }

    return {
        lowest: angkaTerurut[0],
        highest: angkaTerurut[angkaTerurut.length - 1],
        average: total / angka.length
    };
}

console.log(cariNilaiDenganSort([12, 5, 23, 18, 4, 45, 32]));

// SOAL 1: Cara yang sama tanpa sort
function cariNilaiTanpaSort(angka: number[]) {
    let lowest = angka[0];
    let highest = angka[0];
    let total = 0;

    for (let i = 0; i < angka.length; i++) {
        if (angka[i] < lowest) {
            lowest = angka[i];
        }
        if (angka[i] > highest) {
            highest = angka[i];
        }
        total += angka[i];
    }

    return {
        lowest: lowest,
        highest: highest,
        average: total / angka.length
    };
}

console.log(cariNilaiTanpaSort([12, 5, 23, 18, 4, 45, 32]));

// SOAL 2: Gabungkan kata dengan koma dan "and" sebelum kata terakhir
function gabungkanKata(kata: string[]): string {
    if (kata.length <= 1) {
        return kata.join("");
    }

    const kataSebelumTerakhir = kata.slice(0, kata.length - 1).join(",");
    const kataTerakhir = kata[kata.length - 1];
    return kataSebelumTerakhir + ", and " + kataTerakhir;
}

console.log(gabungkanKata(["apple", "banana", "cherry", "date"]));

// SOAL 3: Cari angka terkecil kedua
function angkaTerkecilKedua(angka: number[]): number {
    const angkaTerurut = angka.slice().sort((a, b) => a - b);
    return angkaTerurut[1];
}

console.log(angkaTerkecilKedua([5, 3, 1, 7, 2, 6]));

// SOAL 4: Jumlahkan angka pada posisi yang sama
function jumlahkanArray(angkaPertama: number[], angkaKedua: number[]): number[] {
    const hasil: number[] = [];

    for (let i = 0; i < angkaPertama.length; i++) {
        hasil.push(angkaPertama[i] + angkaKedua[i]);
    }

    return hasil;
}

console.log(jumlahkanArray([1, 2, 3], [3, 2, 1]));

// SOAL 5: Tambahkan angka kalau belum ada di dalam array
function tambahJikaBelumAda(angka: number[], angkaBaru: number): number[] {
    const hasil = angka.slice();

    if (!hasil.includes(angkaBaru)) {
        hasil.push(angkaBaru);
    }

    return hasil;
}

console.log(tambahJikaBelumAda([1, 2, 3, 4], 4));
console.log(tambahJikaBelumAda([1, 2, 3, 4], 7));

// EXERCISE 1: Jumlahkan hanya nilai yang bertipe number
function jumlahkanAngkaSaja(data: (string | number | null | boolean | undefined)[]): number {
    let total = 0;

    for (let i = 0; i < data.length; i++) {
        const nilai = data[i];
        if (typeof nilai === "number") {
            total += nilai;
        }
    }

    return total;
}

console.log(jumlahkanAngkaSaja(["3", 1, "string", null, false, undefined, 2]));

// EXERCISE 2: Masukkan angka sampai batas ukuran array
function batasiUkuranArray(maxSize: number, ...angka: number[]): number[] {
    const hasil: number[] = [];

    for (let i = 0; i < angka.length && i < maxSize; i++) {
        hasil.push(angka[i]);
    }

    return hasil;
}

console.log(batasiUkuranArray(5, 5, 10, 24, 3, 6, 7, 8));

// EXERCISE 3: Gabungkan dua array
function gabungkanArray(arrayPertama: number[], arrayKedua: number[]): number[] {
    const hasil: number[] = [];

    for (let i = 0; i < arrayPertama.length; i++) {
        hasil.push(arrayPertama[i]);
    }
    for (let i = 0; i < arrayKedua.length; i++) {
        hasil.push(arrayKedua[i]);
    }

    return hasil;
}

console.log(gabungkanArray([1, 2, 3], [4, 5, 6]));

// EXERCISE 4: Cari nilai yang muncul lebih dari sekali
function cariDuplikat(angka: number[]): number[] {
    const duplikat: number[] = [];

    for (let i = 0; i < angka.length; i++) {
        for (let j = i + 1; j < angka.length; j++) {
            if (angka[i] === angka[j] && !duplikat.includes(angka[i])) {
                duplikat.push(angka[i]);
            }
        }
    }

    return duplikat;
}

console.log(cariDuplikat([1, 2, 2, 2, 3, 3, 4, 5, 5]));

// EXERCISE 5: Cari angka yang hanya ada di salah satu array
function cariPerbedaan(arrayPertama: number[], arrayKedua: number[]): number[] {
    const perbedaan: number[] = [];

    for (let i = 0; i < arrayPertama.length; i++) {
        if (!arrayKedua.includes(arrayPertama[i]) && !perbedaan.includes(arrayPertama[i])) {
            perbedaan.push(arrayPertama[i]);
        }
    }
    for (let i = 0; i < arrayKedua.length; i++) {
        if (!arrayPertama.includes(arrayKedua[i]) && !perbedaan.includes(arrayKedua[i])) {
            perbedaan.push(arrayKedua[i]);
        }
    }

    return perbedaan;
}

console.log(cariPerbedaan([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));