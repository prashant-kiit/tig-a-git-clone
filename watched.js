console.log("Hello Universe and World and Galaxy");

const students = [
  {
    id: 1,
    name: "Ram",
    address: "Delhi",
    hobbies: ["Walk", "Talk"],
    subjects: [
      { name: "science", maxMarks: 60, minMarks: 10 },
      { name: "maths", maxMarks: 60, minMarks: 10 },
    ],
  },
  {
    id: 2,
    name: "Shyam",
    address: "Chennai",
    hobbies: ["Walk", "Run"],
    subjects: [
      { name: "science", maxMarks: 60, minMarks: 10 },
      { name: "hindi", maxMarks: 60, minMarks: 10 },
    ],
  },
  {
    id: 3,
    name: "Shyam",
    address: "Ara",
    hobbies: ["Swim"],
    subjects: [
      { name: "SST", maxMarks: 60, minMarks: 10 },
      { name: "maths", maxMarks: 60, minMarks: 10 },
    ],
  },
];

// Primary index
const primaryIndex = {
  1: 0,
  2: 1,
  3: 2,
};

// Secondary Index
const secondaryIndex1 = {
  Ram: [1],
  Shyam: [2, 3],
};

// Multikey secondary index
const secondaryIndex2 = {
  Walk: [1, 2],
  Talk: [1],
  Run: [2],
  Swim: [3],
};

// Multikey secondary index
const secondaryIndex3 = {
  SST: [3],
  maths: [1, 3],
  science: [1, 2],
  hindi: [2],
};

// Multilevel Secondary Index
const secondaryIndex4 = {
  Ram: [1],
  Shyam: {
    Chennai: [2],
    Ara: [3],
  },
};
