import users from "./data.js";

const index = () => {
    console.log("=== DATA USERS ===");

    users.map(({ id, nama, umur, alamat, email }) => {
        console.log(`
            ID     : ${id}
            Nama   : ${nama}
            Umur   : ${umur}
            Alamat : ${alamat}
            Email  : ${email}
            -------------------------
        `);
    });
};

const store = (user) => {
    if(!user.nama || !user.email){
        console.log("Data tidak lengkap!");
        return;
    }

    user.id = users.length + 1;

    users.push(user);

    console.log("Data berhasil ditambahkan!");
};

const destroy = (id) => {
    const indexUser = users.findIndex(user => user.id === id);

    if(indexUser === -1){
        console.log("Data tidak ditemukan!");
        return;
    }

    users.splice(indexUser, 1);

    console.log("Data berhasil dihapus!");
};

export { index, store, destroy };