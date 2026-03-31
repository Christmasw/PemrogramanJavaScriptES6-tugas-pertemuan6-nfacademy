import { index, store, destroy } from "./controller.js";

const main = () => {
    store({
        nama: "Christ",
        umur: 19,
        alamat: "Jakarta",
        email: "christ@gmail.com"
    });

    store({
        nama: "Vinz",
        umur: 15,
        alamat: "Bogor",
        email: "vinz@mail.com"
    });

    index();

    destroy(2);

    console.log("\nSETELAH HAPUS:\n");

    index();
};

main();