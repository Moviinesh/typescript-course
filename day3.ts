type Person = {
    id: string;
    name: string;
    email: string;
    isActive: boolean;
    isEmployed?: boolean;
};

let user: Person;

user = {
    id: "AC67589",
    name: "George Zimmerman",
    email: "zim@electronicscompany.com",
    isActive: false,
    isEmployed: true
}


/**
 * Create for me animals using the interface above.
 * and the animals are
 * cat
 * goat
 * pig
 * cow
 * zebra
 *
 */

interface Animal {
    teethType: string;
    sound: string;
}

let cat: Animal = {
    teethType: "canine",
    sound: "meow"
};

let goat: Animal = {
    teethType: "herbivore",
    sound: "bleat"
};

let pig: Animal = {
    teethType: "omnivore",
    sound: "oink"
};

let cow: Animal = {
    teethType: "herbivore",
    sound: "moo"
};

let zebra: Animal = {
    teethType: "herbivore",
    sound: "neigh"
};

/**
 * Create 2 more interfaces for 
 * square - extending the Shape interface and adding a property of sideLength
 * rectangle - extending the Shape interface and adding a property of legth and width
 * 
 * create 2 objects 
 * 1 - square1 having a sidelength of 24
 * 2 - rectangle1 having a legth of 5 and a width of 12
 * console.log all your objects.
 */

interface Shape {
    color: string;
}

interface Square extends Shape {
    sideLength: number;
}

interface Rectangle extends Shape {
    width: number;
    length: number;
}

let square1: Square = {
    color: "blue",
    sideLength: 24,
};

let rectangle1: Rectangle = {
    color: "red",
    width: 12,
    length: 5,

}

/**
 * Please log for me the following
 * - department name
 * - Author email
 * - Post content
 */

interface Department {
    id: string,
    name: string,
}

interface Author {
    id: number,
    email: string,
    name?: string,
    department: Department,
}

interface Post {
    id: number,
    title: string,
    content: string,
    author: Author,
    tags?: string[]
}

let MyPost: Post = {
    id: 12345,
    title: "Having Fun with TypeScript",
    content: "TypeScript makes JavaScript development more enjoyable!",
    author: {
        id: 54321,
        email: "ilikets@yahoo.com",
        department: {
            id: "MAR6789",
            name: "Electronics Marketing",
        },
    },
    tags: ["TypeScript", "JavaScript", "Programming", "HavingFun"],

}

console.log("Department Name:", MyPost.author.department.name);
console.log("Author Email:", MyPost.author.email);
console.log("Post Content:", MyPost.content);   