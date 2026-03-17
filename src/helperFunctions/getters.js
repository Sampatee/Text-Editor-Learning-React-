const getVowelsCount = (text) => {
  const vowels = "aeiou";
  let vowelCount = 0;
  for (const char of text) {
    if (vowels.includes(char.toLowerCase())) {
      vowelCount++;
    }
  }
  return vowelCount;
};

const getWordsCount = (text) => {
  return text ? text.split(/\s/).filter((word) => word).length : 0;
};

const getCharsCount = (text) => {
  return text.replace(/\s/g, "").length;
};

const getPreviewClass = (isPreviewVisible) =>
  isPreviewVisible ? "preview-container" : "hidden";

const getPreviewBtntext = (isPreviewVisible) =>
  `${isPreviewVisible ? "Hide" : "Show"} Preview`;

export {
  getVowelsCount,
  getWordsCount,
  getCharsCount,
  getPreviewClass,
  getPreviewBtntext,
};
