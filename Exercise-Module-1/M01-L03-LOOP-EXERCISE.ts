// SOAL 1: Cek ganjil atau genap
function cekGanjilGenap(angka: number): string {
    if (angka % 2 === 0) {
        return "genap";
    }
    return "ganjil";
}

console.log("25 adalah bilangan " + cekGanjilGenap(25));
console.log("2 adalah bilangan " + cekGanjilGenap(2));

// SOAL 2: Cek bilangan prima
function cekPrima(angka: number): boolean {
    if (angka < 2) {
        return false;
    }

    for (let pembagi = 2; pembagi < angka; pembagi++) {
        if (angka % pembagi === 0) {
            return false;
        }
    }
    return true;
}

console.log(cekPrima(7) ? "7 adalah bilangan prima" : "7 bukan bilangan prima");
console.log(cekPrima(6) ? "6 adalah bilangan prima" : "6 bukan bilangan prima");

// SOAL 3: Jumlah angka dari 1 sampai N
function jumlahSampaiN(n: number): number {
    let jumlah = 0;
    for (let angka = 1; angka <= n; angka++) {
        jumlah += angka;
    }
    return jumlah;
}

console.log("Jumlah 1 sampai 5 =", jumlahSampaiN(5));
console.log("Jumlah 1 sampai 3 =", jumlahSampaiN(3));

// SOAL 4: Menghitung faktorial
function faktorial(n: number): number {
    let hasil = 1;
    for (let angka = 1; angka <= n; angka++) {
        hasil *= angka;
    }
    return hasil;
}

console.log("4! =", faktorial(4));
console.log("6! =", faktorial(6));

// SOAL 5: Menampilkan N angka Fibonacci, dimulai dari 1 dan 1
function fibonacci(n: number): number[] {
    const angkaFibonacci: number[] = [];
    let angkaSebelumnya = 1;
    let angkaSekarang = 1;

    for (let urutan = 0; urutan < n; urutan++) {
        angkaFibonacci.push(angkaSebelumnya);
        const angkaBerikutnya = angkaSebelumnya + angkaSekarang;
        angkaSebelumnya = angkaSekarang;
        angkaSekarang = angkaBerikutnya;
    }

    return angkaFibonacci;
}

console.log("15 angka Fibonacci:", fibonacci(15));