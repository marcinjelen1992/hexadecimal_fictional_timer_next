import { useState } from "react";

import "./App.css";

function App() {
  const [minutesForAltValue, setMinutesForAltValue] = useState("");

  function GetMinutesForAlternatives(event) {
    setMinutesForAltValue(event.target.value.toUpperCase());
  }

  const [minutesReal, setMinutesReal] = useState("");

  function GetMinutesReal(event) {
    setMinutesReal(event.target.value.toUpperCase());
  }
  const stringTransformer = (input) => {
    const temp8 = input.replaceAll("8", "s");
    const replaceA = temp8.replaceAll("a", "m");
    const finalA = replaceA.replaceAll("9", "t");
    const temp9 = finalA.replaceAll("b", "n");
    const replaceB = temp9.replaceAll("s", "k");
    const finalB = replaceB.replaceAll("t", "l");
    const tempA = finalB.replaceAll("a", "u");
    const replaceC = tempA.replaceAll("b", "v");
    const finalC = replaceC.replaceAll("k", "a");
    const tempB = finalC.replaceAll("l", "b");
    const replaceD = tempB.replaceAll("c", "o");
    const finalD = replaceD.replaceAll("d", "p");
    const tempC = finalD.replaceAll("m", "c");
    const replaceE = tempC.replaceAll("n", "d");
    const finalE = replaceE.replaceAll("e", "y");
    const tempD = finalE.replaceAll("f", "z");
    const replaceF = tempD.replaceAll("o", "e");
    const finalF = replaceF.replaceAll("p", "f");
    const finalG = finalF.replaceAll("y", "g");
    return finalG.replaceAll("z", "h");
  };

  function minutesToSeconds(input) {
    let multiplier = input * 60;
    if (input === null) {
      return 0;
    }
    if (isNaN(input) || !isFinite(input)) {
      return "Out of bounds or input is not a valid number";
    } else return multiplier;
  }

  function hexInputProcessor(input1) {
    let input1First = input1;
    let input1Second = null;

    if (input1.includes(".")) {
      [input1First, input1Second] = input1.split(".");
    }

    const hexIntA = input1First;
    const inputOneInteger = hexIntA.split(/[ \-_]/);

    const inputOneIntegerAnalyser = inputOneInteger.map((inputOneInt) => {
      if (inputOneInt === "") {
        return 0;
      } else {
        return parseInt(inputOneInt, 16);
      }
    });
    const inputOneIntegerDecimalResult = inputOneIntegerAnalyser.join("");
    const input1HexResult = inputOneIntegerDecimalResult * 1;
    const hexIntB = input1Second;
    let inputTwo = [];
    if (hexIntB) {
      inputTwo = hexIntB.split(/[ \-_]/);
    }

    const input2Analyser = inputTwo.map((inputB) => {
      if (inputB === "") {
        return 0;
      }

      const singleCharMapping = {
        0: 0,
        1: 0.0625,
        2: 0.125,
        3: 0.1875,
        4: 0.25,
        5: 0.3125,
        6: 0.375,
        7: 0.4375,
        8: 0.5,
        9: 0.5625,
        A: 0.625,
        B: 0.6875,
        C: 0.75,
        D: 0.8125,
        E: 0.875,
        F: 0.9375,
      };

      if (inputB.length === 1 && singleCharMapping.hasOwnProperty(inputB)) {
        return singleCharMapping[inputB];
      }

      if (inputB.length === 2) {
        let firstChar = inputB[0];
        let secondChar = inputB[1];

        if (firstChar === "0" && singleCharMapping.hasOwnProperty(secondChar)) {
          return singleCharMapping[secondChar] / 16;
        }

        if (firstChar === "1" && singleCharMapping.hasOwnProperty(secondChar)) {
          return 0.0625 + singleCharMapping[secondChar] / 16;
        }
        if (firstChar === "2" && singleCharMapping.hasOwnProperty(secondChar)) {
          return 0.125 + singleCharMapping[secondChar] / 16;
        }
        if (firstChar === "3" && singleCharMapping.hasOwnProperty(secondChar)) {
          return 0.1875 + singleCharMapping[secondChar] / 16;
        }
        if (firstChar === "4" && singleCharMapping.hasOwnProperty(secondChar)) {
          return 0.25 + singleCharMapping[secondChar] / 16;
        }
        if (firstChar === "5" && singleCharMapping.hasOwnProperty(secondChar)) {
          return 0.3125 + singleCharMapping[secondChar] / 16;
        }
        if (firstChar === "6" && singleCharMapping.hasOwnProperty(secondChar)) {
          return 0.375 + singleCharMapping[secondChar] / 16;
        }
        if (firstChar === "7" && singleCharMapping.hasOwnProperty(secondChar)) {
          return 0.4375 + singleCharMapping[secondChar] / 16;
        }
        if (firstChar === "8" && singleCharMapping.hasOwnProperty(secondChar)) {
          return 0.5 + singleCharMapping[secondChar] / 16;
        }
        if (firstChar === "9" && singleCharMapping.hasOwnProperty(secondChar)) {
          return 0.5625 + singleCharMapping[secondChar] / 16;
        }
        if (firstChar === "A" && singleCharMapping.hasOwnProperty(secondChar)) {
          return 0.625 + singleCharMapping[secondChar] / 16;
        }
        if (firstChar === "B" && singleCharMapping.hasOwnProperty(secondChar)) {
          return 0.6875 + singleCharMapping[secondChar] / 16;
        }
        if (firstChar === "C" && singleCharMapping.hasOwnProperty(secondChar)) {
          return 0.75 + singleCharMapping[secondChar] / 16;
        }
        if (firstChar === "D" && singleCharMapping.hasOwnProperty(secondChar)) {
          return 0.8125 + singleCharMapping[secondChar] / 16;
        }
        if (firstChar === "E" && singleCharMapping.hasOwnProperty(secondChar)) {
          return 0.875 + singleCharMapping[secondChar] / 16;
        }
        if (firstChar === "F" && singleCharMapping.hasOwnProperty(secondChar)) {
          return 0.9375 + singleCharMapping[secondChar] / 16;
        }
      }

      return "NotANumber";
    });
    const input2DecimalResult = input2Analyser.join("");
    const input2HexResult = input2DecimalResult * 1;
    const internalCounter = (input1HexResult + input2HexResult) * 64;

    const numberAtCeiling = input1.includes("-")
      ? Math.floor((input1HexResult + input2HexResult) * -1)
      : Math.ceil(input1HexResult + input2HexResult);
    const multiplyOfSixtyFour = 64 * numberAtCeiling;
    const partAfterTwoDots = input1.includes("-")
      ? (internalCounter - (multiplyOfSixtyFour + 64)) * -1
      : internalCounter - (multiplyOfSixtyFour - 64);

    let switchableMinusSignString = "";
    if (input1.includes("-")) {
      switchableMinusSignString = "-";
    }

    if (isNaN(partAfterTwoDots) || !isFinite(partAfterTwoDots)) {
      return "Out of bounds or input is not a valid number";
    } else return switchableMinusSignString + internalCounter;
  }

  function hexInputProcessorAlt(input) {
    const [intPartRaw, fracPartRaw = ""] = input.split(".");
    const isNegative = input.includes("-");

    const cleanHexParts = (str) => str.split(/[ \-_]/).filter(Boolean);

    // Convert cleaned hex parts into a single integer value
    const integerParts = cleanHexParts(intPartRaw);
    const intValue = parseInt(integerParts.join(""), 16) || 0;

    // Convert cleaned hex parts into fractional decimal value
    const fractionalParts = cleanHexParts(fracPartRaw);
    const fracValue = fractionalParts.reduce((sum, part) => {
      const len = part.length;
      const value = parseInt(part, 16);
      if (isNaN(value)) return sum;
      return sum + value / Math.pow(16, len);
    }, 0);

    const total = (intValue + fracValue) * 64;
    const combinedValue = intValue + fracValue;

    const ceiling = isNegative
      ? Math.floor(-combinedValue)
      : Math.ceil(combinedValue);
    const aligned = ceiling * 64;

    const partAfterTwoDots = isNegative
      ? (total - (aligned + 64)) * -1
      : total - (aligned - 64);

    if (!isFinite(partAfterTwoDots)) {
      return "Out of bounds or input is not a valid number";
    }

    return (isNegative ? "-" : "") + total;
  }

  function allDecOrAllOct(input1, input2, boolean1) {
    const twoDotString = ":";
    let input1CheckMinus = input1;
    if (input1.includes("-")) {
      input1CheckMinus = input1 * -1;
    }
    const numberAtCeiling = Math.ceil(input1CheckMinus / 64);
    const multiplyOfSixtyFour = 64 * numberAtCeiling;
    const partAfterTwoDots = input1CheckMinus - (multiplyOfSixtyFour - 64);

    let correctedFirstOrder = partAfterTwoDots;
    if (partAfterTwoDots === 64) {
      correctedFirstOrder = 0;
    }

    let firstOrderDecTwoCharacterCheck = correctedFirstOrder;
    if (correctedFirstOrder >= 0 && correctedFirstOrder < 10) {
      firstOrderDecTwoCharacterCheck = "0" + correctedFirstOrder;
    }

    let firstOrderOctTwoCharacterCheck = correctedFirstOrder.toString(8);
    if (correctedFirstOrder >= 0 && correctedFirstOrder < 8) {
      firstOrderOctTwoCharacterCheck = "0" + correctedFirstOrder.toString(8);
    }

    const numberAtFloor = Math.floor(input1CheckMinus / 64);
    const internalThirdOrder = numberAtFloor / 64;
    const thirdOrderAtFloor = Math.floor(internalThirdOrder);

    let correctedSecondOrder = numberAtFloor;
    if (internalThirdOrder >= 1) {
      correctedSecondOrder = numberAtFloor - 64 * thirdOrderAtFloor;
    }

    let secondOrderDecTwoCharacterCheck = correctedSecondOrder;
    if (correctedSecondOrder >= 0 && correctedSecondOrder < 10) {
      secondOrderDecTwoCharacterCheck = "0" + correctedSecondOrder;
    }

    let secondOrderOctTwoCharacterCheck = correctedSecondOrder.toString(8);
    if (correctedSecondOrder >= 0 && correctedSecondOrder < 8) {
      secondOrderOctTwoCharacterCheck = "0" + correctedSecondOrder.toString(8);
    }

    const thirdOrderDisplay = thirdOrderAtFloor.toString(8);

    let switchableMinusSignString = "";
    if (input1.includes("-")) {
      switchableMinusSignString = "-";
    }

    if (isNaN(partAfterTwoDots) || !isFinite(partAfterTwoDots)) {
      return "Out of bounds or input is not a valid number";
    }

    const hexStringInputSum = input2.toString(16).toUpperCase();
    if (
      hexStringInputSum.includes("G") ||
      hexStringInputSum.includes("H") ||
      hexStringInputSum.includes("I") ||
      hexStringInputSum.includes("J") ||
      hexStringInputSum.includes("K") ||
      hexStringInputSum.includes("L") ||
      hexStringInputSum.includes("M") ||
      hexStringInputSum.includes("N") ||
      hexStringInputSum.includes("O") ||
      hexStringInputSum.includes("P") ||
      hexStringInputSum.includes("Q") ||
      hexStringInputSum.includes("R") ||
      hexStringInputSum.includes("S") ||
      hexStringInputSum.includes("T") ||
      hexStringInputSum.includes("U") ||
      hexStringInputSum.includes("V") ||
      hexStringInputSum.includes("W") ||
      hexStringInputSum.includes("X") ||
      hexStringInputSum.includes("Y") ||
      hexStringInputSum.includes("Z")
    ) {
      return "Input includes not a number character (G-Z)";
    }
    // input boolean1 === true if you want every value to be displayed in octal
    if (internalThirdOrder >= 1 && boolean1 === true) {
      return (
        switchableMinusSignString +
        thirdOrderDisplay +
        twoDotString +
        secondOrderOctTwoCharacterCheck +
        twoDotString +
        firstOrderOctTwoCharacterCheck
      );
    }
    if (internalThirdOrder >= 1 && boolean1 === false) {
      return (
        switchableMinusSignString +
        thirdOrderAtFloor +
        twoDotString +
        secondOrderDecTwoCharacterCheck +
        twoDotString +
        firstOrderDecTwoCharacterCheck
      );
    }
    if (internalThirdOrder < 1 && boolean1 === true) {
      return (
        switchableMinusSignString +
        secondOrderOctTwoCharacterCheck +
        twoDotString +
        firstOrderOctTwoCharacterCheck
      );
    } else
      return (
        switchableMinusSignString +
        secondOrderDecTwoCharacterCheck +
        twoDotString +
        firstOrderDecTwoCharacterCheck
      );
  }

  function secondsFromInputProcessorInput(input1, input2, boolean1, boolean2) {
    let input1CheckMinus = input1 * 1;
    if (input1.includes("-")) {
      input1CheckMinus = input1 * -1;
    }
    const numberAtCeiling = Math.ceil(input1CheckMinus / 64);
    const multiplyOfSixtyFour = 64 * numberAtCeiling;
    const partAfterTwoDots = input1CheckMinus - (multiplyOfSixtyFour - 64);

    const firstOrderOctTwoCharacterCheck = input1CheckMinus.toString(8);

    const firstOrderHexTwoCharacterCheck = input1CheckMinus.toString(16);

    const firstOrderAlienTwoCharacterCheck = stringTransformer(
      firstOrderHexTwoCharacterCheck
    );

    let switchableMinusSignString = "";
    if (input1.includes("-")) {
      switchableMinusSignString = "-";
    }

    if (isNaN(partAfterTwoDots) || !isFinite(partAfterTwoDots)) {
      return "Out of bounds or input is not a valid number";
    }

    const hexStringInputSum = input2.toString(16).toUpperCase();
    if (
      hexStringInputSum.includes("G") ||
      hexStringInputSum.includes("H") ||
      hexStringInputSum.includes("I") ||
      hexStringInputSum.includes("J") ||
      hexStringInputSum.includes("K") ||
      hexStringInputSum.includes("L") ||
      hexStringInputSum.includes("M") ||
      hexStringInputSum.includes("N") ||
      hexStringInputSum.includes("O") ||
      hexStringInputSum.includes("P") ||
      hexStringInputSum.includes("Q") ||
      hexStringInputSum.includes("R") ||
      hexStringInputSum.includes("S") ||
      hexStringInputSum.includes("T") ||
      hexStringInputSum.includes("U") ||
      hexStringInputSum.includes("V") ||
      hexStringInputSum.includes("W") ||
      hexStringInputSum.includes("X") ||
      hexStringInputSum.includes("Y") ||
      hexStringInputSum.includes("Z")
    ) {
      return "Input includes not a number character (G-Z)";
    }
    if (boolean1 === false && boolean2 === false) {
      return switchableMinusSignString + input1CheckMinus;
    }
    if (boolean1 === false && boolean2 === true) {
      return switchableMinusSignString + firstOrderOctTwoCharacterCheck;
    }
    if (boolean1 === true && boolean2 === true) {
      return switchableMinusSignString + firstOrderHexTwoCharacterCheck;
    }
    if (boolean1 === true && boolean2 === false) {
      return switchableMinusSignString + firstOrderAlienTwoCharacterCheck;
    } else return switchableMinusSignString + firstOrderDecTwoCharacterCheck;
  }

  function hexMinHexRest(input1, input2, boolean1) {
    const twoDotString = ":";
    let input1CheckMinus = input1;
    if (input1.includes("-")) {
      input1CheckMinus = input1 * -1;
    }
    const numberAtCeiling = Math.ceil(input1CheckMinus / 64);
    const multiplyOfSixtyFour = 64 * numberAtCeiling;
    const partAfterTwoDots = input1CheckMinus - (multiplyOfSixtyFour - 64);

    let correctedFirstOrder = partAfterTwoDots;
    if (partAfterTwoDots === 64) {
      correctedFirstOrder = 0;
    }

    let firstOrderTwoCharacterCheck = correctedFirstOrder.toString(16);
    if (correctedFirstOrder >= 0 && correctedFirstOrder < 16) {
      firstOrderTwoCharacterCheck = "0" + correctedFirstOrder.toString(16);
    }

    const numberAtFloor = Math.floor(input1CheckMinus / 64);

    let secondOrderTwoCharacterCheck = numberAtFloor.toString(16);
    if (numberAtFloor >= 0 && numberAtFloor < 16) {
      secondOrderTwoCharacterCheck = "0" + numberAtFloor.toString(16);
    }

    let firstOrderAlienTwoCharacterCheck = stringTransformer(
      firstOrderTwoCharacterCheck
    );
    let secondOrderAlienTwoCharacterCheck = stringTransformer(
      secondOrderTwoCharacterCheck
    );

    let switchableMinusSignString = "";
    if (input1.includes("-")) {
      switchableMinusSignString = "-";
    }

    if (isNaN(partAfterTwoDots) || !isFinite(partAfterTwoDots)) {
      return "Out of bounds or input is not a valid number";
    }

    const hexStringInputSum = input2.toString(16).toUpperCase();
    if (
      hexStringInputSum.includes("G") ||
      hexStringInputSum.includes("H") ||
      hexStringInputSum.includes("I") ||
      hexStringInputSum.includes("J") ||
      hexStringInputSum.includes("K") ||
      hexStringInputSum.includes("L") ||
      hexStringInputSum.includes("M") ||
      hexStringInputSum.includes("N") ||
      hexStringInputSum.includes("O") ||
      hexStringInputSum.includes("P") ||
      hexStringInputSum.includes("Q") ||
      hexStringInputSum.includes("R") ||
      hexStringInputSum.includes("S") ||
      hexStringInputSum.includes("T") ||
      hexStringInputSum.includes("U") ||
      hexStringInputSum.includes("V") ||
      hexStringInputSum.includes("W") ||
      hexStringInputSum.includes("X") ||
      hexStringInputSum.includes("Y") ||
      hexStringInputSum.includes("Z")
    ) {
      return "Input includes not a number character (G-Z)";
    }
    if (boolean1 === true) {
      return (
        switchableMinusSignString +
        secondOrderAlienTwoCharacterCheck +
        twoDotString +
        firstOrderAlienTwoCharacterCheck
      );
    } else
      return (
        switchableMinusSignString +
        secondOrderTwoCharacterCheck +
        twoDotString +
        firstOrderTwoCharacterCheck
      );
  }

  function hexOutputFull(input1, input2) {
    const twoDotString = ":";
    const numberAtCeiling = input1.includes("-")
      ? Math.floor(input1 / 64)
      : Math.ceil(input1 / 64);
    const multiplyOfSixtyFour = 64 * numberAtCeiling;
    const partAfterTwoDots = input1.includes("-")
      ? (input1 - (multiplyOfSixtyFour + 64)) * -1
      : input1 - (multiplyOfSixtyFour - 64);

    let correctedFirstOrder = partAfterTwoDots;
    if (partAfterTwoDots === 64) {
      correctedFirstOrder = 0;
    }

    let firstOrderTwoCharacterCheck = correctedFirstOrder.toString(16);
    if (correctedFirstOrder >= 0 && correctedFirstOrder < 16) {
      firstOrderTwoCharacterCheck = "0" + correctedFirstOrder.toString(16);
    }

    const numberAtFloor = input1.includes("-")
      ? Math.ceil(input1 / 64)
      : Math.floor(input1 / 64);
    const internalThirdOrder = input1.includes("-")
      ? (-1 * numberAtFloor) / 64
      : numberAtFloor / 64;
    const thirdOrderAtFloor = Math.floor(internalThirdOrder);

    const numberAtFloorNotNeg = input1.includes("-")
      ? Math.floor((-1 * input1) / 64)
      : Math.floor(input1 / 64);

    let correctedSecondOrder = numberAtFloorNotNeg;
    if (internalThirdOrder >= 1) {
      correctedSecondOrder = numberAtFloorNotNeg - 64 * thirdOrderAtFloor;
    }

    let secondOrderTwoCharacterCheck = correctedSecondOrder.toString(16);
    if (correctedSecondOrder >= 0 && correctedSecondOrder < 16) {
      secondOrderTwoCharacterCheck = "0" + correctedSecondOrder.toString(16);
    }

    const thirdOrderDisplay = thirdOrderAtFloor.toString(16);

    let switchableMinusSignString = "";
    if (input1.includes("-")) {
      switchableMinusSignString = "-";
    }

    if (isNaN(partAfterTwoDots) || !isFinite(partAfterTwoDots)) {
      return "Out of bounds or input is not a valid number";
    }

    const hexStringInputSum = input2.toString(16).toUpperCase();
    if (
      hexStringInputSum.includes("G") ||
      hexStringInputSum.includes("H") ||
      hexStringInputSum.includes("I") ||
      hexStringInputSum.includes("J") ||
      hexStringInputSum.includes("K") ||
      hexStringInputSum.includes("L") ||
      hexStringInputSum.includes("M") ||
      hexStringInputSum.includes("N") ||
      hexStringInputSum.includes("O") ||
      hexStringInputSum.includes("P") ||
      hexStringInputSum.includes("Q") ||
      hexStringInputSum.includes("R") ||
      hexStringInputSum.includes("S") ||
      hexStringInputSum.includes("T") ||
      hexStringInputSum.includes("U") ||
      hexStringInputSum.includes("V") ||
      hexStringInputSum.includes("W") ||
      hexStringInputSum.includes("X") ||
      hexStringInputSum.includes("Y") ||
      hexStringInputSum.includes("Z")
    ) {
      return "Input includes not a number character (G-Z)";
    }
    if (internalThirdOrder >= 1) {
      return (
        switchableMinusSignString +
        thirdOrderDisplay +
        twoDotString +
        secondOrderTwoCharacterCheck +
        twoDotString +
        firstOrderTwoCharacterCheck
      );
    } else
      return (
        switchableMinusSignString +
        secondOrderTwoCharacterCheck +
        twoDotString +
        firstOrderTwoCharacterCheck
      );
  }

  function septHoursHexRest(input1, input2, boolean1) {
    const twoDotString = ":";
    let input1CheckMinus = input1;
    if (input1.includes("-")) {
      input1CheckMinus = input1 * -1;
    }
    const numberAtCeiling = Math.ceil(input1CheckMinus / 64);
    const multiplyOfSixtyFour = 64 * numberAtCeiling;
    const partAfterTwoDots = input1CheckMinus - (multiplyOfSixtyFour - 64);

    let correctedFirstOrder = partAfterTwoDots;
    if (partAfterTwoDots === 64) {
      correctedFirstOrder = 0;
    }

    let firstOrderTwoCharacterCheck = correctedFirstOrder.toString(16);
    if (correctedFirstOrder >= 0 && correctedFirstOrder < 16) {
      firstOrderTwoCharacterCheck = "0" + correctedFirstOrder.toString(16);
    }

    const numberAtFloor = Math.floor(input1CheckMinus / 64);
    const internalThirdOrder = numberAtFloor / 64;
    const thirdOrderAtFloor = Math.floor(internalThirdOrder);

    let correctedSecondOrder = numberAtFloor;
    if (internalThirdOrder >= 1) {
      correctedSecondOrder = numberAtFloor - 64 * thirdOrderAtFloor;
    }

    let secondOrderTwoCharacterCheck = correctedSecondOrder.toString(16);
    if (correctedSecondOrder >= 0 && correctedSecondOrder < 16) {
      secondOrderTwoCharacterCheck = "0" + correctedSecondOrder.toString(16);
    }

    const thirdOrderDisplay = thirdOrderAtFloor.toString(7);

    const hoursRounding = Math.round((input1CheckMinus / 86016) * 10000000);
    const hoursValue = hoursRounding / 10000000;
    let switchableMinusSignString = "";
    if (input1.includes("-")) {
      switchableMinusSignString = "-";
    }

    if (isNaN(partAfterTwoDots) || !isFinite(partAfterTwoDots)) {
      return "Out of bounds or input is not a valid number";
    }

    const hexStringInputSum = input2.toString(16).toUpperCase();
    if (
      hexStringInputSum.includes("G") ||
      hexStringInputSum.includes("H") ||
      hexStringInputSum.includes("I") ||
      hexStringInputSum.includes("J") ||
      hexStringInputSum.includes("K") ||
      hexStringInputSum.includes("L") ||
      hexStringInputSum.includes("M") ||
      hexStringInputSum.includes("N") ||
      hexStringInputSum.includes("O") ||
      hexStringInputSum.includes("P") ||
      hexStringInputSum.includes("Q") ||
      hexStringInputSum.includes("R") ||
      hexStringInputSum.includes("S") ||
      hexStringInputSum.includes("T") ||
      hexStringInputSum.includes("U") ||
      hexStringInputSum.includes("V") ||
      hexStringInputSum.includes("W") ||
      hexStringInputSum.includes("X") ||
      hexStringInputSum.includes("Y") ||
      hexStringInputSum.includes("Z")
    ) {
      return "Input includes not a number character (G-Z)";
    }
    if (boolean1 === true) {
      return switchableMinusSignString + hoursValue;
    }
    if (internalThirdOrder >= 1) {
      return (
        switchableMinusSignString +
        thirdOrderDisplay +
        twoDotString +
        secondOrderTwoCharacterCheck +
        twoDotString +
        firstOrderTwoCharacterCheck
      );
    } else
      return (
        switchableMinusSignString +
        secondOrderTwoCharacterCheck +
        twoDotString +
        firstOrderTwoCharacterCheck
      );
  }

  function dayAndPartOfDay(
    input1,
    input2,
    boolean1,
    boolean2,
    boolean3,
    boolean4,
    boolean5
  ) {
    const twoDotString = ":";
    let input1CheckMinus = input1 * 1;
    if (input1.toString().includes("-") || input1 < 0) {
      input1CheckMinus = input1 * -1;
    }

    // boolean1 -> diagnostic mode if true
    // boolean2 -> non-hex character (G-Z) detection if true
    // boolean3 -> day segmentation into parts that each encompases 1/2 of total day length
    // boolean4 -> day segmentation into parts that each encompases 1/3 of total day length
    // boolean5 -> character substition of hexadecimal notation that fits the standards of fictional alien civilisation

    const hoursRounding = Math.round((input1CheckMinus / 86016) * 10000000);
    let hoursValue = hoursRounding / 10000000;
    if (
      Number.isInteger(hoursRounding / 10000000) === true &&
      Number.isInteger(input1CheckMinus) === false
    ) {
      hoursValue = (hoursRounding - 2) / 10000000;
    }
    let dayPartDeterminationIntermediate = hoursValue;
    if (Number.isInteger(hoursValue) === false) {
      dayPartDeterminationIntermediate = hoursValue - Math.floor(hoursValue);
    }
    if (Number.isInteger(hoursValue) === true && hoursValue > 1) {
      dayPartDeterminationIntermediate = 1;
    }

    const dayPartDetermination = Math.floor(
      dayPartDeterminationIntermediate * 1000000
    );

    let firstStep = input1CheckMinus;
    if (hoursValue >= 1) {
      firstStep = input1CheckMinus - Math.floor(hoursValue) * 86016;
    }

    let isFirstStepAboveHalf = false;
    if (firstStep >= 43008 && boolean3 === true) {
      isFirstStepAboveHalf = true;
    }

    let secondStep = firstStep;
    if (
      dayPartDetermination >= 500000 &&
      dayPartDetermination < 1000000 &&
      boolean3 === true &&
      firstStep >= 43008
    ) {
      secondStep = firstStep - 43008;
    }
    if (
      dayPartDetermination >= 333333 &&
      dayPartDetermination < 666666 &&
      boolean4 === true
    ) {
      secondStep = firstStep - 28672;
    }
    if (
      dayPartDetermination >= 666666 &&
      dayPartDetermination < 1000000 &&
      boolean4 === true
    ) {
      secondStep = firstStep - 57344;
    }

    const stringTransformerAlien = (input) => {
      const temp8 = input.replaceAll("8", "q");
      const replaceA = temp8.replaceAll("a", "m");
      const finalA = replaceA.replaceAll("9", "l");
      const temp9 = finalA.replaceAll("b", "x");
      const replaceB = temp9.replaceAll("q", "w");
      const finalB = replaceB.replaceAll("l", "i");
      const tempA = finalB.replaceAll("g", "u");
      const replaceC = tempA.replaceAll("b", "v");
      const finalC = replaceC.replaceAll("w", "S");
      const tempB = finalC.replaceAll("i", "O");
      const replaceD = tempB.replaceAll("c", "u");
      const finalD = replaceD.replaceAll("x", "R");
      const tempC = finalD.replaceAll("m", "K");
      const replaceE = tempC.replaceAll("d", "T");
      const finalE = replaceE.replaceAll("e", "A");
      const tempD = finalE.replaceAll("f", "z");
      const replaceF = tempD.replaceAll("u", "N");
      const finalF = replaceF.replaceAll("p", "f");
      const finalG = finalF.replaceAll("y", "T");
      return finalG.replaceAll("z", "H");
    };

    const numberAtCeiling = Math.ceil(secondStep / 64);
    const multiplyOfSixtyFour = 64 * numberAtCeiling;
    const partAfterTwoDots = secondStep - (multiplyOfSixtyFour - 64);

    let correctedFirstOrder = partAfterTwoDots;
    if (partAfterTwoDots === 64) {
      correctedFirstOrder = 0;
    }

    let firstOrderTwoCharacterCheck = correctedFirstOrder.toString(16);
    if (correctedFirstOrder >= 16 && boolean5 === true) {
      firstOrderTwoCharacterCheck = stringTransformerAlien(
        correctedFirstOrder.toString(16)
      );
    }
    if (
      correctedFirstOrder >= 0 &&
      correctedFirstOrder < 16 &&
      boolean5 === true
    ) {
      firstOrderTwoCharacterCheck =
        "0" + stringTransformerAlien(correctedFirstOrder.toString(16));
    }
    if (
      correctedFirstOrder >= 0 &&
      correctedFirstOrder < 16 &&
      boolean5 === false
    ) {
      firstOrderTwoCharacterCheck = "0" + correctedFirstOrder.toString(16);
    }

    const numberAtFloor = Math.floor(secondStep / 64);
    const internalThirdOrder = numberAtFloor / 64;
    const thirdOrderAtFloor = Math.floor(internalThirdOrder);

    //    let secondsRoundingCheck = false;
    //    if (input1CheckMinus !== Math.round(input1CheckMinus)) {
    //      secondsRoundingCheck = true;
    //    }

    //    let minutesRoundingCheck = false;
    //    if (secondStep / 64 === numberAtFloor) {
    //      minutesRoundingCheck = true;
    //    }

    //    let doubleCheck = false;
    //    if (secondsRoundingCheck === true && minutesRoundingCheck === true) {
    //      doubleCheck = true;
    //    }

    let thirdOrderDisplay = thirdOrderAtFloor.toString(16);
    if (secondStep >= 0 && secondStep < 4096 && boolean5 === true) {
      thirdOrderDisplay = "N";
    }
    if (secondStep >= 32768 && secondStep < 36864 && boolean5 === true) {
      thirdOrderDisplay = "S";
    }
    if (secondStep >= 36864 && secondStep < 40960 && boolean5 === true) {
      thirdOrderDisplay = "K";
    }
    if (secondStep >= 40960 && secondStep < 43008 && boolean5 === true) {
      thirdOrderDisplay = "R";
    }

    let correctedSecondOrder = numberAtFloor;
    if (internalThirdOrder >= 1) {
      correctedSecondOrder = numberAtFloor - 64 * thirdOrderAtFloor;
    }

    let secondOrderTwoCharacterCheck = correctedSecondOrder.toString(16);
    if (correctedSecondOrder >= 16 && boolean5 === true) {
      secondOrderTwoCharacterCheck = stringTransformerAlien(
        correctedSecondOrder.toString(16)
      );
    }
    if (
      correctedSecondOrder >= 0 &&
      correctedSecondOrder < 16 &&
      boolean5 === true
    ) {
      secondOrderTwoCharacterCheck =
        "0" + stringTransformerAlien(correctedSecondOrder.toString(16));
    }
    if (
      correctedSecondOrder >= 0 &&
      correctedSecondOrder < 16 &&
      boolean5 === false
    ) {
      secondOrderTwoCharacterCheck = "0" + correctedSecondOrder.toString(16);
    }

    let switchableMinusSignString = "";
    if (input1.toString().includes("-") || input1 < 0) {
      switchableMinusSignString = "-";
    }

    if (isNaN(partAfterTwoDots) || !isFinite(partAfterTwoDots)) {
      return "Out of bounds or input is not a valid number";
    }

    const hexStringInputSum = input2.toString(16).toUpperCase();
    let nonHexCharCheck = false;
    if (
      hexStringInputSum.includes("G") ||
      hexStringInputSum.includes("H") ||
      hexStringInputSum.includes("I") ||
      hexStringInputSum.includes("J") ||
      hexStringInputSum.includes("K") ||
      hexStringInputSum.includes("L") ||
      hexStringInputSum.includes("M") ||
      hexStringInputSum.includes("N") ||
      hexStringInputSum.includes("O") ||
      hexStringInputSum.includes("P") ||
      hexStringInputSum.includes("Q") ||
      hexStringInputSum.includes("R") ||
      hexStringInputSum.includes("S") ||
      hexStringInputSum.includes("T") ||
      hexStringInputSum.includes("U") ||
      hexStringInputSum.includes("V") ||
      hexStringInputSum.includes("W") ||
      hexStringInputSum.includes("X") ||
      hexStringInputSum.includes("Y") ||
      hexStringInputSum.includes("Z")
    ) {
      nonHexCharCheck = true;
    }

    if (boolean2 === true && nonHexCharCheck === true) {
      return "Input includes not a number character (G-Z)";
    }
    if (boolean1 === true) {
      return switchableMinusSignString + dayPartDetermination;
    }
    if (input1CheckMinus < 0) {
      return "Fractional value too low to properly calculate";
    }
    if (
      Math.floor(hoursValue) >= 2 &&
      boolean3 === true &&
      isFirstStepAboveHalf === false
    ) {
      return (
        switchableMinusSignString +
        Math.floor(hoursValue) +
        " days and " +
        thirdOrderDisplay +
        twoDotString +
        secondOrderTwoCharacterCheck +
        twoDotString +
        firstOrderTwoCharacterCheck +
        " AM"
      );
    }
    if (
      Math.floor(hoursValue) >= 2 &&
      boolean3 === true &&
      isFirstStepAboveHalf === true
    ) {
      return (
        switchableMinusSignString +
        Math.floor(hoursValue) +
        " days and " +
        thirdOrderDisplay +
        twoDotString +
        secondOrderTwoCharacterCheck +
        twoDotString +
        firstOrderTwoCharacterCheck +
        " PM"
      );
    }
    if (
      //      !(dayPartDetermination >= 500000 && dayPartDetermination < 1000000) &&
      Math.floor(hoursValue) === 1 &&
      boolean3 === true &&
      isFirstStepAboveHalf === false
    ) {
      return (
        switchableMinusSignString +
        Math.floor(hoursValue) +
        " day and " +
        thirdOrderDisplay +
        twoDotString +
        secondOrderTwoCharacterCheck +
        twoDotString +
        firstOrderTwoCharacterCheck +
        " AM"
      );
    }
    if (
      //      dayPartDetermination >= 500000 &&
      //      dayPartDetermination < 1000000 &&
      Math.floor(hoursValue) === 1 &&
      boolean3 === true &&
      isFirstStepAboveHalf === true
    ) {
      return (
        switchableMinusSignString +
        Math.floor(hoursValue) +
        " day and " +
        thirdOrderDisplay +
        twoDotString +
        secondOrderTwoCharacterCheck +
        twoDotString +
        firstOrderTwoCharacterCheck +
        " PM"
      );
    }
    if (
      //      dayPartDetermination >= 0 &&
      //      dayPartDetermination < 500000 &&
      boolean3 === true &&
      isFirstStepAboveHalf === false
    ) {
      return (
        switchableMinusSignString +
        thirdOrderDisplay +
        twoDotString +
        secondOrderTwoCharacterCheck +
        twoDotString +
        firstOrderTwoCharacterCheck +
        " AM"
      );
    }
    if (
      //      dayPartDetermination >= 500000 &&
      //      dayPartDetermination < 1000000 &&
      boolean3 === true &&
      isFirstStepAboveHalf === true
    ) {
      return (
        switchableMinusSignString +
        thirdOrderDisplay +
        twoDotString +
        secondOrderTwoCharacterCheck +
        twoDotString +
        firstOrderTwoCharacterCheck +
        " PM"
      );
    } else
      return (
        switchableMinusSignString +
        thirdOrderDisplay +
        twoDotString +
        secondOrderTwoCharacterCheck +
        twoDotString +
        firstOrderTwoCharacterCheck
      );
  }

  function dayAndPartOfDay24h(
    input1,
    input2,
    input3,
    boolean1,
    boolean2,
    boolean3,
    boolean4,
    boolean5,
    boolean6
  ) {
    const twoDotString = ":";
    let input1CheckMinus = input1 * 1;
    if (input1.toString().includes("-") || input1 < 0) {
      input1CheckMinus = input1 * -1;
    }

    let divisor =
      boolean1 && typeof input2 === "number" && !isNaN(input2) && input2 > 0
        ? input2
        : 60;

    let dayTotal =
      boolean1 && typeof input3 === "number" && !isNaN(input3) && input3 > 0
        ? input3
        : 86400;
    // boolean1 -> use input2 value as number of seconds composing non-60s alternative minute & number of minutes composing non-60min althour
    // e.g. with input2 being 64 then input1 6.4 min (60 s) equals 6 altmin (64 s), total number of seconds being 384 s
    // boolean1 -> at the same time use different total length in most basic unit (if seconds then terrestial day is equal to 86400 s)
    // boolean2 -> display results in hexadecimal if true
    // boolean3 -> day segmentation into parts that each encompases 1/2 of total day length
    // boolean4 -> day segmentation into parts that each encompases 1/3 of total day length
    // boolean5 -> day number display with 24h basic clock
    // boolean6 -> character substition of hexadecimal notation that fits the standards of fictional alien civilisation

    const hoursRounding = Math.round((input1CheckMinus / dayTotal) * 10000000);
    let hoursValue = hoursRounding / 10000000;
    if (
      Number.isInteger(hoursRounding / 10000000) === true &&
      Number.isInteger(input1CheckMinus) === false
    ) {
      hoursValue = (hoursRounding - 2) / 10000000;
    }
    let dayPartDeterminationIntermediate = hoursValue;
    if (Number.isInteger(hoursValue) === false) {
      dayPartDeterminationIntermediate = hoursValue - Math.floor(hoursValue);
    }
    if (Number.isInteger(hoursValue) === true && hoursValue > 1) {
      dayPartDeterminationIntermediate = 1;
    }

    const dayPartDetermination = Math.floor(
      dayPartDeterminationIntermediate * 1000000
    );

    let firstStep = input1CheckMinus;
    if (
      (hoursValue >= 1 && boolean3 === true) ||
      (hoursValue >= 1 && boolean4 === true) ||
      (hoursValue >= 1 && boolean5 === true)
    ) {
      firstStep = input1CheckMinus - Math.floor(hoursValue) * dayTotal;
    }

    let isFirstStepAboveHalf = false;
    if (firstStep >= dayTotal / 2 && boolean3 === true) {
      isFirstStepAboveHalf = true;
    }

    let secondStep = firstStep;
    if (
      dayPartDetermination >= 500000 &&
      dayPartDetermination < 1000000 &&
      boolean3 === true &&
      firstStep >= dayTotal / 2
    ) {
      secondStep = firstStep - dayTotal / 2;
    }
    if (
      dayPartDetermination >= 333333 &&
      dayPartDetermination < 666666 &&
      boolean3 === false &&
      boolean4 === true
    ) {
      secondStep = firstStep - 28800;
    }
    if (
      dayPartDetermination >= 666666 &&
      dayPartDetermination < 1000000 &&
      boolean3 === false &&
      boolean4 === true
    ) {
      secondStep = firstStep - 57600;
    }

    const stringTransformerAlien = (input) => {
      const temp1 = input.replaceAll("8", "q");
      const tempI = temp1.replaceAll("a", "m");
      const temp2 = tempI.replaceAll("9", "l");
      const tempII = temp2.replaceAll("b", "x");
      const temp3 = tempII.replaceAll("q", "w");
      const tempIII = temp3.replaceAll("l", "i");
      const temp4 = tempIII.replaceAll("g", "u");
      const tempIV = temp4.replaceAll("b", "v");
      const replace8toS = tempIV.replaceAll("w", "S");
      const replace9toT = replace8toS.replaceAll("i", "T");
      const temp5 = replace9toT.replaceAll("c", "u");
      const replaceBtoV = temp5.replaceAll("x", "V");
      const replaceAtoU = replaceBtoV.replaceAll("m", "U");
      const replaceDtoX = replaceAtoU.replaceAll("d", "X");
      const replaceEtoY = replaceDtoX.replaceAll("e", "Y");
      const replaceFtoZ = replaceEtoY.replaceAll("f", "Z");
      return replaceFtoZ.replaceAll("u", "W");
    };

    const numberAtCeiling = Math.ceil(secondStep / divisor);
    const multiplyOfSixty = divisor * numberAtCeiling;
    const partAfterTwoDots = secondStep - (multiplyOfSixty - divisor);

    let correctedFirstOrder = partAfterTwoDots;
    if (partAfterTwoDots === divisor) {
      correctedFirstOrder = 0;
    }

    let firstOrderTwoCharacterCheck = correctedFirstOrder;
    if (correctedFirstOrder >= 16 && boolean2 === true && boolean6 === true) {
      firstOrderTwoCharacterCheck = stringTransformerAlien(
        correctedFirstOrder.toString(16)
      );
    }
    if (
      correctedFirstOrder >= 0 &&
      correctedFirstOrder < 16 &&
      boolean2 === true &&
      boolean6 === true
    ) {
      firstOrderTwoCharacterCheck =
        "0" + stringTransformerAlien(correctedFirstOrder.toString(16));
    }
    if (correctedFirstOrder >= 16 && boolean2 === true && boolean6 === false) {
      firstOrderTwoCharacterCheck = correctedFirstOrder.toString(16);
    }
    if (
      correctedFirstOrder >= 0 &&
      correctedFirstOrder < 16 &&
      boolean2 === true &&
      boolean6 === false
    ) {
      firstOrderTwoCharacterCheck = "0" + correctedFirstOrder.toString(16);
    }
    if (
      correctedFirstOrder >= 0 &&
      correctedFirstOrder < 10 &&
      boolean2 === false
    ) {
      firstOrderTwoCharacterCheck = "0" + correctedFirstOrder;
    }

    let numberAtFloor = Math.floor(secondStep / divisor);
    let internalThirdOrder = numberAtFloor / divisor;
    const thirdOrderAtFloor = Math.floor(internalThirdOrder);

    let thirdOrderLogic = thirdOrderAtFloor;
    if (boolean2 === true && boolean6 === true) {
      thirdOrderLogic = stringTransformerAlien(thirdOrderAtFloor.toString(16));
    }
    if (boolean2 === true && boolean6 === false) {
      thirdOrderLogic = thirdOrderAtFloor.toString(16);
    }

    let thirdOrderDisplay = thirdOrderLogic;
    if (boolean3 === true && boolean6 === false && thirdOrderLogic === 0) {
      thirdOrderDisplay = 12;
    }
    if (boolean3 === true && boolean6 === false && thirdOrderLogic === "0") {
      thirdOrderDisplay = "c";
    }
    if (boolean3 === true && boolean6 === true && thirdOrderLogic === "0") {
      thirdOrderDisplay = "W";
    }

    let correctedSecondOrder = numberAtFloor;
    if (internalThirdOrder >= 1) {
      correctedSecondOrder = numberAtFloor - divisor * thirdOrderAtFloor;
    }

    let secondOrderTwoCharacterCheck = correctedSecondOrder;
    if (correctedSecondOrder >= 16 && boolean2 === true && boolean6 === true) {
      secondOrderTwoCharacterCheck = stringTransformerAlien(
        correctedSecondOrder.toString(16)
      );
    }
    if (
      correctedSecondOrder >= 0 &&
      correctedSecondOrder < 16 &&
      boolean2 === true &&
      boolean6 === true
    ) {
      secondOrderTwoCharacterCheck =
        "0" + stringTransformerAlien(correctedSecondOrder.toString(16));
    }
    if (correctedSecondOrder >= 16 && boolean2 === true && boolean6 === false) {
      secondOrderTwoCharacterCheck = correctedSecondOrder.toString(16);
    }
    if (
      correctedSecondOrder >= 0 &&
      correctedSecondOrder < 16 &&
      boolean2 === true &&
      boolean6 === false
    ) {
      secondOrderTwoCharacterCheck = "0" + correctedSecondOrder.toString(16);
    }
    if (
      correctedSecondOrder >= 0 &&
      correctedSecondOrder < 10 &&
      boolean2 === false
    ) {
      secondOrderTwoCharacterCheck = "0" + correctedSecondOrder;
    }

    let dayDisplay = "";
    if (
      (Math.floor(hoursValue) >= 2 && boolean3 === true) ||
      (Math.floor(hoursValue) >= 2 && boolean4 === true) ||
      (Math.floor(hoursValue) >= 2 && boolean5 === true)
    ) {
      dayDisplay = Math.floor(hoursValue) + " days and ";
    }
    if (
      (Math.floor(hoursValue) === 1 && boolean3 === true) ||
      (Math.floor(hoursValue) === 1 && boolean4 === true) ||
      (Math.floor(hoursValue) === 1 && boolean5 === true)
    ) {
      dayDisplay = Math.floor(hoursValue) + " day and ";
    }

    let switchableMinusSignString = "";
    if (input1.toString().includes("-") || input1 < 0) {
      switchableMinusSignString = "-";
    }

    if (isNaN(partAfterTwoDots) || !isFinite(partAfterTwoDots)) {
      return "Out of bounds or input is not a valid number";
    }

    if (input1CheckMinus < 0) {
      return "Fractional value too low to properly calculate";
    }
    if (boolean3 === true && isFirstStepAboveHalf === false) {
      return (
        switchableMinusSignString +
        dayDisplay +
        thirdOrderDisplay +
        twoDotString +
        secondOrderTwoCharacterCheck +
        twoDotString +
        firstOrderTwoCharacterCheck +
        " AM"
      );
    }
    if (boolean3 === true && isFirstStepAboveHalf === true) {
      return (
        switchableMinusSignString +
        dayDisplay +
        thirdOrderDisplay +
        twoDotString +
        secondOrderTwoCharacterCheck +
        twoDotString +
        firstOrderTwoCharacterCheck +
        " PM"
      );
    } else
      return (
        switchableMinusSignString +
        dayDisplay +
        thirdOrderDisplay +
        twoDotString +
        secondOrderTwoCharacterCheck +
        twoDotString +
        firstOrderTwoCharacterCheck
      );
  }

  return (
    <>
      <div className="rit">
        <div className="secondDiv">
          <h1>Full time display timers</h1>
        </div>
        <div className="section_content">
          <h3>
            Conversion of hexadecimal elongated (64s) minutes to alternative
            timers
          </h3>
          <p>Hexadecimal input:</p>
          <input
            type="text"
            value={minutesForAltValue}
            onChange={GetMinutesForAlternatives}
          />
        </div>
        <div className="results_content">
          <div>
            <p>hexInputProcessor control (=decimal seconds): </p>
            <p>Decimal representation: </p>
            <p>Hexadecimal seconds: </p>
            <p>Hex elongated (64s) minutes & Hex seconds (input mirror): </p>
            <p>Hexadecimal elongated (64min) hours & rest in Hex: </p>
            <p>Septimal elongated (64min) hours & rest in Hex: </p>
            <p>Number of days composed of 21 elongated hours: </p>
            <p>
              Days and full time divided into 2 parts (decimal 86016s total day
              length):{" "}
            </p>
            <p>hexInputProcessorAlt control (smaller fractions support): </p>
            <p>2-part divided display with ProcessorAlt input: </p>
            <p>
              1234567STUVWXYZ hexadecimal (decimal 98304s total day length):{" "}
            </p>
          </div>
          <div
            style={{
              padding: "0 0 0 8px",
            }}
          >
            <p>{hexInputProcessor(minutesForAltValue)}</p>
            <p>
              {allDecOrAllOct(
                hexInputProcessor(minutesForAltValue),
                minutesForAltValue,
                false
              )}
            </p>
            <p>
              {secondsFromInputProcessorInput(
                hexInputProcessor(minutesForAltValue),
                minutesForAltValue,
                true,
                true
              )}
            </p>
            <p>
              {hexMinHexRest(
                hexInputProcessor(minutesForAltValue),
                minutesForAltValue,
                false
              )}
            </p>
            <p>
              {hexOutputFull(
                hexInputProcessor(minutesForAltValue),
                minutesForAltValue
              )}
            </p>
            <p>
              {septHoursHexRest(
                hexInputProcessor(minutesForAltValue),
                minutesForAltValue,
                false
              )}
            </p>
            <p>
              {septHoursHexRest(
                hexInputProcessor(minutesForAltValue),
                minutesForAltValue,
                true
              )}
            </p>
            <p>
              {dayAndPartOfDay(
                hexInputProcessor(minutesForAltValue),
                minutesForAltValue,
                false,
                true,
                true,
                false,
                true
              )}
            </p>
            <p>{hexInputProcessorAlt(minutesForAltValue)}</p>
            <p>
              {dayAndPartOfDay(
                hexInputProcessorAlt(minutesForAltValue),
                minutesForAltValue,
                false,
                true,
                true,
                false,
                true
              )}
            </p>
            <p>
              {dayAndPartOfDay24h(
                hexInputProcessorAlt(minutesForAltValue),
                64,
                98304,
                true,
                true,
                true,
                false,
                false,
                true
              )}
            </p>
          </div>
        </div>
        <div className="section_content">
          <h3>Conversion of decimal standard (60s) minutes to 12h timer</h3>
          <p>Decimal minute input:</p>
          <input type="text" value={minutesReal} onChange={GetMinutesReal} />
        </div>
        <div className="results_content">
          <div>
            <p>Seconds: </p>
            <p>Full time: </p>
          </div>
          <div
            style={{
              padding: "0 0 0 8px",
            }}
          >
            <p>{minutesToSeconds(minutesReal)}</p>
            <p>
              {dayAndPartOfDay24h(
                minutesToSeconds(minutesReal),
                64,
                86400,
                false,
                false,
                true,
                false,
                false,
                false
              )}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
