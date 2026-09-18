const modal = document.getElementById("modal");
const open = document.getElementById("open");
const close = document.getElementById("close");

open.onclick = () => {
    modal.showModal();
};

close.onclick = () => {
    modal.close();
};