// 8)მოცემულია:
// let store = [
//     [
//         "Electronics",
//         [
//             ["Laptop", 2500, ["Black", "Silver"]],
//             ["Phone", 1500, ["Black", "White"]],
//             ["Tablet", 900, ["Gray", "Blue"]]
//         ]
//     ],

//     [
//         "Clothes",
//         [
//             ["T-Shirt", 80, ["Red", "Black", "White"]],
//             ["Jeans", 150, ["Blue", "Black"]],
//             ["Jacket", 300, ["Black", "Brown"]]
//         ]
//     ],

//     [
//         "Shoes",
//         [
//             ["Nike", 400, ["Black", "White"]],
//             ["Adidas", 350, ["White", "Blue"]],
//             ["Puma", 250, ["Black", "Red"]]
//         ]
//     ]
// ];

// შექმენი ფუნქცია:

// function manageStore(store) {
    
// }
// დავალება
// ფუნქციის შიგნით:

// წამოიღე "Phone"
// წამოიღე Phone-ის ფასი.
// წამოიღე Phone-ის მეორე ფერი.
// შეცვალე Tablet-ის ფასი 1000-ზე.
// Laptop-ის ფერების სიაში დაამატე "White".
// T-Shirt-ის მესამე ფერი შეცვალე "Green"-ით.
// Jeans-ის ფერების სიიდან წაშალე "Black"
// Nike-ის ფერების სიაში დასაწყისში დაამატე "Red"
// Puma-ის მეორე ფერი შეცვალე "Green"-ით.
// "Shoes" კატეგორიის პროდუქტების სიაში დაამატე ახალი პროდუქტი:
// ["New Balance", 450, ["Gray", "Black"]]
// "Clothes" კატეგორიიდან წაშალე "Jacket"
// slice()-ის გამოყენებით შექმენი ახალი სია, რომელიც შეიცავს მხოლოდ "Electronics" კატეგორიის პროდუქტებს.
// concat()-ის გამოყენებით "Shoes" კატეგორიის პროდუქტებს დაუმატე ახალი სია:
// [
//     ["Reebok", 280, ["Black", "White"]]
// ]


let store = [
    [
        "Electronics",
        [
            ["Laptop", 2500, ["Black", "Silver"]],
            ["Phone", 1500, ["Black", "White"]],
            ["Tablet", 900, ["Gray", "Blue"]]
        ]
    ],

    [
        "Clothes",
        [
            ["T-Shirt", 80, ["Red", "Black", "White"]],
            ["Jeans", 150, ["Blue", "Black"]],
            ["Jacket", 300, ["Black", "Brown"]]
        ]
    ],

    [
        "Shoes",
        [
            ["Nike", 400, ["Black", "White"]],
            ["Adidas", 350, ["White", "Blue"]],
            ["Puma", 250, ["Black", "Red"]]
        ]
    ]
];

function manageStore(store) {

  
    let phone = store[0][1][1];
    console.log(phone[0]);

    let phonePrice = phone[1];
    console.log(phonePrice);

    let phoneSecondColor = phone[2][1];
    console.log(phoneSecondColor);

    store[0][1][2][1] = 1000;


    store[0][1][0][2].push("White");


    store[1][1][0][2][2] = "Green";

    store[1][1][1][2].splice(1, 1);

    store[2][1][0][2].unshift("Red");

    store[2][1][2][2][1] = "Green";


    store[2][1].push(["New Balance", 450, ["Gray", "Black"]]);

    store[1][1].splice(2, 1);

   
    let electronicsProducts = store[0][1].slice();

    let newShoes = [
        ["Reebok", 280, ["Black", "White"]]
    ];

    store[2][1] = store[2][1].concat(newShoes);

    return store;
}

console.log(manageStore(store));