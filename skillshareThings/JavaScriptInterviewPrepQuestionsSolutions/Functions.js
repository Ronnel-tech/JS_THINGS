export function functions(msg) {
  if (msg.length > 0) {
    if (msg.includes(" ")) {
      {
        const whitespace = " ";

        return msg.toUpperCase().replaceAll(whitespace, " 🥹 ") + "!";
      }
    }
    return msg.toUpperCase() + "!";
  } else {
    return "no message";
  }
}

export function panic(str) {
  return str.split(" ").join(" 😱 ").toUpperCase() + "!";
}

export function panicFunctionChallenge3(msg) {
  return msg.toUpperCase().replaceAll(" ", " 🥹 ") + "!";
}

export function whisper(msg) {
  if (msg.endsWith("!")) {
    msg = msg.slice(0, -1);
  }
  return `shhh ${msg.toLowerCase()}`;
}

export function AltCaps(msg) {
  return Array.from(msg)
    .map((char, index) => (index % 2 === 0 ? char.toUpperCase() : char))
    .join("");
}

export function Capitalize(msg) {
  return Array.from(msg)
    .map((char, index) => (index === 0 ? char.toUpperCase() : char))
    .join("");
}

export function CapitalizeWord(msg) {
  return msg.split(" ").map(Capitalize).join(" ");
}

export function awardBonus(empId) {
  if (empId % 3 === 0 && empId % 5 === 0) {
    console.log(`${empId} - JACKPOT! 1 Million and a Yacht!!`);
  } else if (empId % 3 === 0) {
    console.log(`${empId} - Vacation! !`);
  } else if (empId % 5 === 0) {
    console.log(`${empId} - $100,000 bonus! `);
  } else {
    console.log(`${empId} - :(`);
  }
}

const emojis = {
  smile: "😊",
  angry: "😠",
  party: "🎉",
  heart: "💜",
  cat: "🐱",
  dog: "🐕",
};

export function checkColon(word) {
  if (word.startsWith(":") && word.endsWith(":")) {
    return word.slice(1, -1);
  } else {
    return word;
  }
}
export function searchEmoji(word) {
  const checkWord = checkColon(word);

  if (!checkWord || !(checkWord in emojis)) {
    return console.log("The word you gave does not have a corresponding emoji");
  }
  return emojis[checkWord];
}

export function isAnagram(str1, str2) {
  // are the strings the same length? if yes return false.
  if (str1.length !== str2.length) return false;

  // split string into an array
  // sort
  // join the array back together as a string
  const newStr1 = str1.split("").sort().join("");

  // repeat with second word
  const newStr2 = str2.split("").sort().join("");

  // are the two words equal? true or false
  return newStr1 === newStr2;
}

export function reverseString(word) {
  return Array.from(word).reverse().join("");
}

export function isPalindrome(word) {
  const reversedWord = Array.from(word).reverse().join("");

  return word === reversedWord;
}

export function removeDuplicatedChars(word) {
  return [...new Set(word)].join("");
}

export function countChars(letter, str) {
  let count = 0;

  for (const char of str) {
    if (char === letter) {
      count++;
    }
  }

  return count;
}

export function removeDupesFromArray(arr) {
  const unique = [];

  for (const val of arr) {
    if (!unique.includes(val)) {
      unique.push(val);
    }
  }

  return unique;
}

export function flatten(arr) {
  return Array.from(arr).flat();
}

export function sumArray(arr) {
  let count = 0;
  arr.forEach((item) => {
    count += item;
  });
  return count;
}

export function findTheWinner(obj) {
  return Math.max(...Object.values(obj));
}

export function transformData(data) {
  return data.map((user) => {
    return {
      fullName: `${user.name.title} ${user.name.first} ${user.name.last}`,
      birthDate: new Date(user.dob.date).toDateString(),
    };
  });
}

export function getFreePodcasts(data) {
  return data
    .filter((podcast) => podcast.paid === false)
    .map((song) => {
      return {
        title: `${song.title}`,
        ratings: `${song.rating}`,
        paid: `${song.paid}`,
      };
    });
}

export function getSaleItems(data) {
  return data
    .filter((getSweet) => getSweet.type === "sweet")
    .map((prod) => {
      return {
        item: `${prod.item}`,
        price: `${prod.price}`,
      };
    });
}

export function total(arr) {
  return arr.reduce((acc, { price }) => acc + price, 0).toFixed(2);
}

export function sortProducts(data) {
  return data.sort((a, b) => {
    return a.price - b.price;
  });
}

export function getUniqueTags(data) {
  return [...new Set(data.flatMap((item) => item.tags))];
}

export function sortByDuration(data, flightLength) {
  return data
    .sort((a, b) =>
      flightLength <= 60 ? a.duration - b.duration : b.duration - a.duration,
    )
    .map((plain) => {
      return {
        title: `${plain.title}`,
        duration: `${plain.duration}`,
      };
    });
}

export function calcAverageLikes(data) {
  return (
    data.reduce((acc, likeCount) => acc + likeCount.likes, 0) / data.length
  ).toFixed(2);
}

export function getHosts(data) {
  return data.reduce((acc, host) => [acc + host.hosts], 0).flat(" ");
}

export function getPodcastHost(data) {
  return data.reduce((allHosts, podcast) => {
    return allHosts.concat(podcast.hosts);
  }, []);
}

export function createDescriptionsFor(data) {
  return data.map((host) => ({
    ...host,
    description: `Hi ${host.hosts}`,
  }));
}

export function sortPhrase(phrase) {
  return phrase.toLowerCase().split("").sort().join("").trim();
}

export function isAnagramInArray(anagram, arr) {
  // use .filter()
  // use sortPhrase() to sort both the input phrase and the current phrase in the array
  // compare the two words to return true or false
  return arr.filter((item) => {
    const word1 = sortPhrase(anagram);
    const word2 = sortPhrase(item);

    return word1 === word2;
  });
}

// ________________________________________________________________________________________________
export function getRandomFruits(arr) {
  // initialize a new arr to hold 9 random fruits
  const randomFruits = [];
  // create a loop 0 - 9
  for (let i = 0; i < 9; i++) {
    // generate a random num
    // use the random number as an index to choose a random fruit from the fruit arr
    // push the random fruit into new arr
    let randNum = Math.floor(Math.random() * arr.length);
    randomFruits.push(arr[randNum]);
  }

  return randomFruits;
}

const food = new URL(
  "https://apis.scrimba.com/emojihub/api/all/category/food-and-drink",
);

export async function makeFruitArray() {
  try {
    const response = await fetch(food);

    if (!response.ok) {
      throw new Error(`Status code: ${response.status}`);
    } else {
      const data = await response.json();

      // console.log(data);
      const result = data.filter(
        (id) => id.category === "food and drink" && id.group === "food fruit",
      );
      return getRandomFruits(result);
    }
  } catch (error) {
    console.log(error.message);
    return [];
  }
}

export function getExpense(arr) {
  const cutOffDate = 2023;

  return arr
    .filter((yearVal) => yearVal.year === cutOffDate && yearVal.amount > 0)
    .reduce((acc, arrAmount) => acc + arrAmount.amount, 0);
}

export const convertMilesToKm = (distance) => {
  return distance.map((value) => Math.round(value * 1.6));
};

export function getStudentAverage(grade) {
  const res = grade.reduce((acc, arr) => acc + arr.grade, 0) / grade.length;

  return `The average grade is ${res.toFixed(2)}`;
}
