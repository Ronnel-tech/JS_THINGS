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

export function searchEmojiInSentence(sentence) {
  const checkSentence = searchEmoji(sentence)


}