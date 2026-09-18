// გაქვთ მასივი რომელიც მოიცავს ფოტოს მისამართებს. ყველა მისამართისთვის შექმენით ახალი img თეგი
// const urls = [
//      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXY2APMDMn6zlF2610Czj-ThZORVa4SVgVuXmcTe2OvA&s=10",
//      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp8GYp2oLaaMjY01xfHhtBN3lrZWIiBucYbFjyOq7Mqg&s=10",
//      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSinsB3DBmEtu84HJGarMPXqmTR4Z5pgYXj6Um8r27hAA&s=10",
//      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNP928Gf0sqVBiXGEaVd-NoPGXmUrMP9EDVVmq_qRUjQ&s=10",
//      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbxXfqEDDR06OLnQfpy1FxD26TPPGgKHRKIN9j0BVQkw&s=10",
//  ];

const container = document.createElement("div");
document.body.appendChild(container);
const urls = [
     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXY2APMDMn6zlF2610Czj-ThZORVa4SVgVuXmcTe2OvA&s=10",
     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp8GYp2oLaaMjY01xfHhtBN3lrZWIiBucYbFjyOq7Mqg&s=10",
     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSinsB3DBmEtu84HJGarMPXqmTR4Z5pgYXj6Um8r27hAA&s=10",
     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNP928Gf0sqVBiXGEaVd-NoPGXmUrMP9EDVVmq_qRUjQ&s=10",
     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbxXfqEDDR06OLnQfpy1FxD26TPPGgKHRKIN9j0BVQkw&s=10",
];
urls.forEach(url => {
    const img = document.createElement("img");
    img.src = url;
    container.appendChild(img);
});

